import { cartStateManager } from 'c/cartStateManager';
import { LightningElement } from 'lwc';
import {fromContext} from '@lwc/state';

export default class CartPrice extends LightningElement {
    cartState = fromContext(cartStateManager);
}