import {fromContext} from '@lwc/state';
import { cartStateManager } from 'c/cartStateManager';
import { LightningElement } from 'lwc';

export default class Cart extends LightningElement {
    cartState = fromContext(cartStateManager);

    itemHolder = this.initializeItemHolder();

    // Product list with price
    productOptions = [
        { label: 'Laptop', value: 'Laptop', price: 50000 },
        { label: 'Mobile', value: 'Mobile', price: 20000 },
        { label: 'Headphones', value: 'Headphones', price: 3000 }
    ];

    initializeItemHolder() {
        return {
            guid: this.generateGUID(),
            product: '',
            quantity: 1
        };
    }

    handleChange(event) {
        const { name } = event.target.dataset;
        const fieldValue = event.detail?.value || event.target.value;

        if (name === 'product') {
            this.itemHolder.product = fieldValue;
        } else if (name === 'quantity') {
            this.itemHolder.quantity = parseInt(fieldValue, 10);
        }
    }

    handleAdd() {
        if (!this.itemHolder.product || !this.itemHolder.quantity) {
            return;
        }

        // Find selected product object
        const product = this.productOptions.find(
            p => p.value === this.itemHolder.product
        );

        const newItem = {
            guid: this.itemHolder.guid,
            product: this.itemHolder.product,
            price: product.price,
            quantity: this.itemHolder.quantity
        };

        this.cartState.value.addItems(newItem);

        // Reset item holder with new guid
        this.itemHolder = {
            guid: this.generateGUID(),
            product: '',
            quantity: 1
        };
        console.log(`Current Cart State: ${JSON.stringify(this.cartState.value)}`);

    }

    generateGUID() {
        return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
}