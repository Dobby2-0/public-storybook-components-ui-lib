import { ReactNode } from '../../../node_modules/react';
import { MenuItemProps as AriaMenuItemProps, MenuProps as AriaMenuProps, MenuTriggerProps as AriaMenuTriggerProps, SeparatorProps as AriaSeparatorProps, PopoverProps, PressEvent } from 'react-aria-components';
interface ClassNameObject {
    base?: string;
    popover?: string;
}
interface MenuBaseProps<T extends object> extends Omit<AriaMenuProps<T>, "items" | "className"> {
    /** The placement of the menu with respect to its trigger element. */
    placement?: PopoverProps["placement"];
    /** The additional offset applied along the main axis between the element and its anchor element. */
    offset?: PopoverProps["offset"];
    /**  */
    className?: string | ClassNameObject;
    /**
     * Custom content shown below the items, separated by a divider. It lives outside the menu collection, so it is not
     * a menu item: no item focus or selection, and interacting with it does not close the menu.
     */
    footer?: ReactNode;
}
interface MenuItemProps extends Omit<AriaMenuItemProps, "onAction" | "onPress"> {
    /** Content shown before the label, e.g. an icon or a checkbox indicator. Replaced by a loader while loading. */
    prefix?: ReactNode;
    /** Shows a loader in place of the prefix and disables the item. Also applied automatically while an async action is pending. */
    isLoading?: boolean;
    /** Handler called when the item is triggered. When a promise is returned the item shows a loading state and the menu stays open until it settles. */
    onAction?: () => void | Promise<void>;
    /** Handler called when the item is pressed. When a promise is returned the item shows a loading state and the menu stays open until it settles. */
    onPress?: (e: PressEvent) => void | Promise<void>;
}
declare const MenuSeparator: ({ className, ...props }: AriaSeparatorProps) => import("react/jsx-runtime").JSX.Element;
interface MenuProps<T extends object> extends Omit<AriaMenuProps<T>, "items" | "className">, Omit<AriaMenuTriggerProps, "children">, MenuBaseProps<T> {
    /** Array of items used to build the hierarchy */
    items: (MenuItem | MenuSeparator)[];
    /** Element to be shown as menu trigger */
    children: ReactNode;
}
export interface MenuItem extends Omit<MenuItemProps, "children"> {
    label?: ReactNode;
    children?: (MenuItem | MenuSeparator)[];
}
interface MenuSeparator extends AriaSeparatorProps {
    separator?: boolean;
}
declare const Menu: <T extends object>({ items, isOpen, onOpenChange, children, ...props }: MenuProps<T>) => import("react/jsx-runtime").JSX.Element;
type MenuContentProps<T extends object> = Omit<MenuProps<T>, "items" | "children">;
declare const createMenuContent: <T extends object>(items: (MenuItem | MenuSeparator)[], props: MenuContentProps<T>) => import("react/jsx-runtime").JSX.Element[];
export { Menu, createMenuContent };
