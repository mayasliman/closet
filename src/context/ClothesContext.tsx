import { createContext, ReactNode, useEffect, useState } from 'react';

import { supabase } from '../lib/supabase';
import { Clothing } from '../types';

interface ClothesContextType {
  clothes: Clothing[];
  loading: boolean;
  error: string;
  refreshClothes: () => void;
  addNewClothing: (
    clothing: Omit<Clothing, 'id'>,
    imageUri: string | null
  ) => Promise<string | null>;
  deleteExistingClothing: (id: string) => Promise<string | null>;
}

export const ClothesContext = createContext<ClothesContextType>({
  clothes: [],
  loading: true,
  error: '',
  refreshClothes: () => {},
  addNewClothing: async () => null,
  deleteExistingClothing: async () => null,
});

interface ClothesProviderProps {
  children: ReactNode;
}

export const ClothesProvider = ({ children }: ClothesProviderProps) => {
  const [clothes, setClothes] = useState<Clothing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [trigger, setTrigger] = useState(0);

  useEffect(() => {
    let cancel = false;

    const loadData = async () => {
      setLoading(true);
      setError('');

      try {
        const { data, error } = await supabase
          .from('clothes')
          .select('*')
          .order('created_at', { ascending: false });

        if (cancel) return;

        if (error) {
          setError(error.message);
        } else {
          setClothes(data);
        }
      } catch {
        if (!cancel) {
          setError('The clothing items could not be loaded.');
        }
      } finally {
        if (!cancel) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      cancel = true;
    };
  }, [trigger]);

  const refreshClothes = () => {
    setTrigger((current) => current + 1);
  };

  const addNewClothing = async (
    clothing: Omit<Clothing, 'id'>,
    imageUri: string | null
  ): Promise<string | null> => {
    try {
      let imageUrl: string | null = null;

      if (imageUri) {
        const response = await fetch(imageUri);
        const fileData = await response.arrayBuffer();
        const fileName = `${Date.now()}.jpg`;

        const { error: uploadError } = await supabase.storage
          .from('clothes')
          .upload(fileName, fileData, {
            contentType: 'image/jpeg',
          });

        if (uploadError) {
          return uploadError.message;
        }

        imageUrl = supabase.storage
          .from('clothes')
          .getPublicUrl(fileName).data.publicUrl;
      }

      const { data, error } = await supabase
        .from('clothes')
        .insert({ ...clothing, image_url: imageUrl })
        .select()
        .single();

      if (error) {
        return error.message;
      }

      setClothes((current) => [data, ...current]);

      return null;
    } catch {
      return 'The clothing item could not be added.';
    }
  };

  const deleteExistingClothing = async (
    id: string
  ): Promise<string | null> => {
    try {
      const { error } = await supabase
        .from('clothes')
        .delete()
        .eq('id', id);

      if (error) {
        return error.message;
      }

      const imageUrl = clothes.find((item) => item.id === id)?.image_url;
      const fileName = imageUrl?.split('/').pop();

      if (fileName) {
        const { error: storageError } = await supabase.storage
          .from('clothes')
          .remove([fileName]);

        if (storageError) {
          console.error(storageError);
        }
      }

      setClothes((current) =>
        current.filter((item) => item.id !== id)
      );

      return null;
    } catch {
      return 'The clothing item could not be deleted.';
    }
  };

  return (
    <ClothesContext.Provider
      value={{
        clothes,
        loading,
        error,
        refreshClothes,
        addNewClothing,
        deleteExistingClothing,
      }}
    >
      {children}
    </ClothesContext.Provider>
  );
};