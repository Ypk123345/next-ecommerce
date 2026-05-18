'use server';
/**
 * @fileOverview A Genkit flow for generating product descriptions based on provided features.
 *
 * - generateProductDescription - A function that handles the product description generation process.
 * - AiProductDescriptionGenerationInput - The input type for the generateProductDescription function.
 * - AiProductDescriptionGenerationOutput - The return type for the generateProductDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiProductDescriptionGenerationInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  keyFeatures: z
    .array(z.string())
    .describe('A list of key features of the product.'),
});
export type AiProductDescriptionGenerationInput = z.infer<
  typeof AiProductDescriptionGenerationInputSchema
>;

const AiProductDescriptionGenerationOutputSchema = z.object({
  description: z.string().describe('The generated compelling product description.'),
});
export type AiProductDescriptionGenerationOutput = z.infer<
  typeof AiProductDescriptionGenerationOutputSchema
>;

export async function generateProductDescription(
  input: AiProductDescriptionGenerationInput
): Promise<AiProductDescriptionGenerationOutput> {
  return aiProductDescriptionGenerationFlow(input);
}

const generateProductDescriptionPrompt = ai.definePrompt({
  name: 'generateProductDescriptionPrompt',
  input: {schema: AiProductDescriptionGenerationInputSchema},
  output: {schema: AiProductDescriptionGenerationOutputSchema},
  prompt: `You are a professional marketing copywriter. Your task is to write a compelling and creative product description for an e-commerce website.

Product Name: {{{productName}}}

Key Features:
{{#each keyFeatures}}- {{{this}}}
{{/each}}

Based on the above information, generate a captivating product description that highlights its benefits and appeals to potential customers. Focus on creativity and persuasiveness.`,
});

const aiProductDescriptionGenerationFlow = ai.defineFlow(
  {
    name: 'aiProductDescriptionGenerationFlow',
    inputSchema: AiProductDescriptionGenerationInputSchema,
    outputSchema: AiProductDescriptionGenerationOutputSchema,
  },
  async input => {
    const {output} = await generateProductDescriptionPrompt(input);
    return output!;
  }
);
