import { ElectronAPI } from '@electron-toolkit/preload'

/**
 * This is for VSCode to autocomplete getIcons without type errors.
 * Will be filled with more functions as they are added.
 */
export interface AlloyAPI {
  getIcons: () => Promise<Record<string, string>>;
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: AlloyAPI
  }
}
