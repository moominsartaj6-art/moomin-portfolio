'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating a professional 'About Me' paragraph.
 *
 * - generateAboutMeDescription - A function that triggers the AI-powered 'About Me' generation process.
 * - GenerateAboutMeDescriptionInput - The input type for the generateAboutMeDescription function.
 * - GenerateAboutMeDescriptionOutput - The return type for the generateAboutMeDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAboutMeDescriptionInputSchema = z.object({
  name: z.string().describe("The full name of the individual (e.g., 'Moomin Sartaj')."),
  role: z.string().describe("The professional role or title (e.g., 'Software Developer', 'Full-stack Engineer')."),
  specialties: z.array(z.string()).describe('A list of professional specialties (e.g., "app development", "web development").').optional(),
  technologies: z.array(z.string()).describe('A list of modern technologies and frameworks (e.g., "NextJS", "Firebase", "Genkit").').optional(),
  yearsOfExperience: z.number().describe('Number of years of professional experience.').optional(),
  goals: z.string().describe('A brief statement about professional goals or aspirations.').optional(),
});
export type GenerateAboutMeDescriptionInput = z.infer<typeof GenerateAboutMeDescriptionInputSchema>;

const GenerateAboutMeDescriptionOutputSchema = z.object({
  aboutMeParagraph: z.string().describe('A polished and professional "About Me" paragraph.'),
});
export type GenerateAboutMeDescriptionOutput = z.infer<typeof GenerateAboutMeDescriptionOutputSchema>;

export async function generateAboutMeDescription(input: GenerateAboutMeDescriptionInput): Promise<GenerateAboutMeDescriptionOutput> {
  return generateAboutMeDescriptionFlow(input);
}

const generateAboutMePrompt = ai.definePrompt({
  name: 'generateAboutMePrompt',
  input: {schema: GenerateAboutMeDescriptionInputSchema},
  output: {schema: GenerateAboutMeDescriptionOutputSchema},
  prompt: `You are a professional content writer specializing in crafting compelling and polished "About Me" descriptions for tech professionals. Your goal is to write a concise, engaging, and professional "About Me" paragraph for {{{name}}}.

Focus on their expertise in app, web, and software development. Highlight their proficiency with modern technologies. The description should be suitable for a portfolio website.

Here's the information about {{{name}}}:
- Name: {{{name}}}
- Role: {{{role}}}
{{#if specialties}}
- Specialties: {{#each specialties}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/if}}
{{#if technologies}}
- Technologies: {{#each technologies}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/if}}
{{#if yearsOfExperience}}
- Years of Experience: {{{yearsOfExperience}}} years
{{/if}}
{{#if goals}}
- Goals: {{{goals}}}
{{/if}}

Write the "About Me" paragraph now, ensuring it sounds professional and highlights their skills effectively.`,
});

const generateAboutMeDescriptionFlow = ai.defineFlow(
  {
    name: 'generateAboutMeDescriptionFlow',
    inputSchema: GenerateAboutMeDescriptionInputSchema,
    outputSchema: GenerateAboutMeDescriptionOutputSchema,
  },
  async input => {
    const {output} = await generateAboutMePrompt(input);
    return output!;
  }
);
