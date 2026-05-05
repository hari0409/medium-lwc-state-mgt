import { LightningElement } from 'lwc';
import { cartStateSingleton } from 'c/cartStateManager/cartStateManager';

export default class CartPrice extends LightningElement {
    cartState = cartStateSingleton
}