import { SpellcheckWorkerClient } from '../../../hooks/use-nspell';
import { Editor, Extension } from '@tiptap/core';
import { EditorState } from '@tiptap/pm/state';
export interface SpellcheckExtensionOptions {
    client: SpellcheckWorkerClient | null;
    enabled: boolean;
}
export interface MisspelledWord {
    from: number;
    to: number;
    word: string;
    suggestions?: string[];
}
interface ActiveSpellcheckSuggestion {
    from: number;
    to: number;
    word: string;
}
/**
 * Hands an editor the spellcheck client it should use from now on.
 *
 * The client is not there yet when the editor is created: it only arrives once the dictionary has loaded. Giving it to
 * the editor this way keeps that editor alive. Creating a new editor for it instead would throw away the focus, the
 * selection and the history of the one the user is typing in.
 */
export declare const setSpellcheckClient: (editor: Editor | null, client: SpellcheckWorkerClient | null) => void;
/** The word/range currently shown in the suggestion menu, if any, kept in
 * sync with live document positions as the user keeps typing. */
export declare const getActiveSpellcheckSuggestion: (state: EditorState) => ActiveSpellcheckSuggestion | null;
export declare const SpellcheckExtension: Extension<SpellcheckExtensionOptions, any>;
export {};
