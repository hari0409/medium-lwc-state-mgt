import { cartStateManager } from 'c/cartStateManager';
import { LightningElement } from 'lwc';

export default class ShoppingParent extends LightningElement {
    cartState = cartStateManager();
}