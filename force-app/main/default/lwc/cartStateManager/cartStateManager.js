import { defineState } from '@lwc/state';

export const cartStateManager = defineState(({ atom, computed, setAtom }, initialCartItems = []) => {
    const cartItems = atom(initialCartItems);

    const cartItemsCount = computed([cartItems], (cartItems) => {
        return cartItems.length;
    })

    const cartTotalValue = computed([cartItems], (items) => {
        console.log(`Compute being called: ${cartItems.value} and direct atom: ${cartItems}`);
        return items.reduce((price, item) => price += item.price * item.quantity, 0);
    })

    const addItems = (item) => {
        setAtom(cartItems, [...cartItems.value, item]);
    }

    return {
        cartItems,
        cartItemsCount,
        cartTotalValue,
        addItems
    };
})

// Exporting a singleton
export const cartStateSingleton = cartStateManager();