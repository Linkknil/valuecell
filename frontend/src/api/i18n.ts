import { apiClient } from "@/lib/api-client";
import type { ApiResponse } from "@/lib/api-client";

export interface SupportedLanguage {
  code: string;
  name: string;
  is_current: boolean;
}

export interface SupportedLanguagesData {
  languages: SupportedLanguage[];
  current: string;
}

export interface I18nConfigData {
  language: string;
  timezone: string;
}

export interface LanguageRequest {
  language: string;
}

export interface TranslationRequest {
  key: string;
  language?: string;
  variables?: Record<string, string | number>;
}

export interface TranslationData {
  key: string;
  translated_text: string;
  language: string;
  variables: Record<string, string | number>;
}

/**
 * Get supported languages list
 */
export async function getSupportedLanguages(): Promise<
  ApiResponse<SupportedLanguagesData>
> {
  return apiClient.get<ApiResponse<SupportedLanguagesData>>("/i18n/languages");
}

/**
 * Get current i18n configuration
 */
export async function getI18nConfig(): Promise<ApiResponse<I18nConfigData>> {
  return apiClient.get<ApiResponse<I18nConfigData>>("/i18n/config");
}

/**
 * Set language
 */
export async function setLanguage(
  language: string,
): Promise<ApiResponse<I18nConfigData>> {
  return apiClient.put<ApiResponse<I18nConfigData>>("/i18n/language", {
    language,
  } as LanguageRequest);
}

/**
 * Translate a key (can be used for dynamic translations from backend)
 */
export async function translateKey(
  key: string,
  language?: string,
  variables?: Record<string, string | number>,
): Promise<ApiResponse<TranslationData>> {
  return apiClient.post<ApiResponse<TranslationData>>("/i18n/translate", {
    key,
    language,
    variables,
  } as TranslationRequest);
}
