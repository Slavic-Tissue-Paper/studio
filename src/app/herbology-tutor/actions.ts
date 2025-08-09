'use server';

import { herbologyTips, type HerbologyTipsInput } from '@/ai/flows/herbology-tips';
import { z } from 'zod';

const FormSchema = z.object({
  plantInput: z.string().min(10, {
    message: "Please describe your plant or problem in at least 10 characters.",
  }),
});

export type FormState = {
  message: string;
  herbologyLesson?: string;
  error?: boolean;
  fieldErrors?: {
    plantInput?: string[];
  }
}

export async function getHerbologyTips(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = FormSchema.safeParse({
    plantInput: formData.get('plantInput'),
  });

  if (!validatedFields.success) {
    return {
      message: "There was an error with your submission.",
      error: true,
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    }
  }

  const inputData: HerbologyTipsInput = {
    plantInput: validatedFields.data.plantInput,
  };

  try {
    const result = await herbologyTips(inputData);
    return {
      message: 'Professor Sprout has shared her wisdom!',
      herbologyLesson: result.herbologyLesson,
    };
  } catch (e) {
    console.error(e);
    return {
      message: 'Sorry, Professor Sprout seems to be busy. Please try again later.',
      error: true,
    };
  }
}
