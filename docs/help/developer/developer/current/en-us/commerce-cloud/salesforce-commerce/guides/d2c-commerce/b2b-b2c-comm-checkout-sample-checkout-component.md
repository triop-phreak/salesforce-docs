---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d554af12bf26b6c8fdb9c0d18db02a1ef36c8ba4049e554704abcc4e6036b16
title: Sample Custom Checkout Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-checkout-sample-checkout-component.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-checkout-sample-checkout-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4492edb5a5a7e0397bc762277e0ec7ce43a3e187d0613b96135987fa3978c512
products:
  - B2B Commerce
---
# Sample Custom Checkout Component

The Terms and Conditions sample component shows how to create a custom checkout component for a B2B or B2C store created with an LWR template. You can add a Terms and Conditions component to any section of your Checkout page, but we recommend placing it after the Payment component.

The Terms and Conditions component presents a checkbox to the customer. If the customer accepts the terms and conditions by selecting the box, they can continue the checkout process. Otherwise, the component blocks the checkout process. The checkbox text links to a page that describes your store’s terms and conditions, which you provide.

This example shows a Terms and Conditions component (1) placed in its own Terms and Conditions section after the Payment section.

![Terms and Conditions Checkbox](https://developer.salesforce.com/media/d2c-commerce/terms_and_conditions.png)

You need four files to implement the Terms and Conditions component.

The first file is the LWC template: `terms.html`

```xml

<template>
    <div>
        <input
            type="checkbox"
            id="termsandconditions"
            name="terms"
            checked={checked}
            onchange={handleChange}
        ></input>
        <label class="slds-p-left_x-small" for="termsandconditions">
            <lightning-formatted-rich-text
                value={disclaimerLink}
            ></lightning-formatted-rich-text>
        </label>
    </div>
    <label if:true={showError} class="slds-text-color_error">
        {error}
    </label>
</template>

```

The second file is the JavaScript component: `terms.js`:

```javascript
import { LightningElement, api } from "lwc";

import { useCheckoutComponent } from "commerce/checkoutApi";

const CheckoutStage = {
  CHECK_VALIDITY_UPDATE: "CHECK_VALIDITY_UPDATE",
  REPORT_VALIDITY_SAVE: "REPORT_VALIDITY_SAVE",
  BEFORE_PAYMENT: "BEFORE_PAYMENT",
  PAYMENT: "PAYMENT",
  BEFORE_PLACE_ORDER: "BEFORE_PLACE_ORDER",
  PLACE_ORDER: "PLACE_ORDER",
};

/**
 * Terms and Conditions has a link to the terms and conditions for the
 * checkout user to read and a checkbox to accept the terms. Place order
 * should be blocked by this component when placed in the payment step
 * before or after the payment component.
 *
 * One page layout: this component may be placed anywhere.
 *
 * Accordion layout: this component may be placed in its own section
 * before the payment section or directly in the payment section
 * before or after the payment component.
 */
export default class CheckoutTerms extends useCheckoutComponent(LightningElement) {
  _checkedByDefault = false;
  checked = false;
  showError = false;

  // The message to show to the shopper
  @api
  disclaimer = "I accept the [[Terms and Conditions]]";

  // The link to the page containing the terms and conditions
  @api
  link = "/s/terms-and-conditions";

  // The error message instructing the user to accept the terms
  @api
  error = "Please click the checkbox to accept the terms and conditions";

  /**
   * The terms may be checked by default from the builder property panel.
   */
  @api
  get checkedByDefault() {
    return this._checkedByDefault;
  }

  set checkedByDefault(value) {
    this._checkedByDefault = value;
    this.checked = value;
  }

  /**
   * Embed a link directing in the disclaimer string.
   */
  get disclaimerLink() {
    if (
      this.disclaimer.indexOf("[[") > 0 &&
      this.disclaimer.indexOf("[[") << this.disclaimer.indexOf("]]")
    ) {
      return this.disclaimer
        .replace(
          "[[",
          `<a href="${this.link}"
                            target="termsandconditions">`,
        )
        .replace("]]", "</a>");
    }

    return `<a href="${this.link}"
        target="termsandconditions">${this.disclaimer}</a>`;
  }

  /**
   * update form when our container asks us to
   */
  stageAction(checkoutStage /*CheckoutStage*/) {
    switch (checkoutStage) {
      case CheckoutStage.CHECK_VALIDITY_UPDATE:
        return Promise.resolve(this.checkValidity());
      case CheckoutStage.REPORT_VALIDITY_SAVE:
        return Promise.resolve(this.reportValidity());
      default:
        return Promise.resolve(true);
    }
  }

  /**
   * Return true when terms checkoutbox is checked
   */
  checkValidity() {
    return !this.checked;
  }

  /**
   * Return true when terms checkbox is checked
   */
  reportValidity() {
    this.showError = !this.checked;

    if (this.showError) {
      this.dispatchUpdateErrorAsync({
        groupId: "TermsAndConditions",
        type: "/commerce/errors/checkout-failure",
        exception: "Terms and Conditions must be accepted first by clicking the checkbox",
      });
    }

    return this.checked;
  }

  /**
   * Check and uncheck the checkbox. Show error unless checked.
   * @param {*} event
   */
  handleChange(event) {
    this.checked = event.target.checked || false;
    this.showError = !this.checked;
  }
}
```

The third file is the component’s metadata: `terms.js-meta.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>56.0</apiVersion>
  <isExposed>true</isExposed>
  <masterLabel>Terms and Conditions</masterLabel>
  <targets>
    <target>lightningCommunity__Page</target>
    <target>lightningCommunity__Default</target>
  </targets>
  <targetConfigs>
    <targetConfig targets="lightningCommunity__Default">
      <property
        label="Checked by Default"
        name="checkedByDefault"
        type="Boolean"
        default="false"/>
      <property
        label="Disclaimer"
        name="disclaimer"
        type="String"
        default="By clicking, you are confirming that your have read, understand and agree to the [[Terms and Conditions]]"/>
      <property
        label="Link URL"
        name="link"
        type="String"
        default="/s/terms-and-conditions"/>
      <property
        label="Error Message"
        name="error"
        type="String"
        default="Please click the checkbox to accept the terms and conditions"/>
    </targetConfig>
 </targetConfigs>
</LightningComponentBundle>
```

And the fourth file is a checkout icon: `terms.svg`:

```nolang

<svg viewBox="0 0 52 52"
    width="52"
    height="52"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:bx="https://boxy-svg.com">
    <rect width="100%" height="100%" fill="#225f8c"/>
    <path d="M 34.996 27.173
             C 41.499 27.169 45.571 33.914 42.324 39.316
             C 39.077 44.718 30.947 44.724 27.689 39.328
             C 26.944 38.093 26.552 36.692 26.553 35.265
             C 26.562 30.8 30.336 27.181 34.996 27.173
             Z
             M 21.34 34.522
             C 23.637 34.522 25.072 36.904 23.923 38.81
             C 22.776 40.716 19.906 40.716 18.757 38.81
             C 18.496 38.375 18.357 37.883 18.357 37.381
             C 18.357 35.802 19.693 34.522 21.34 34.522
             Z
             M 38.075 31.976 L 33.556 36.83 L 31.513 34.85
             C 31.283 34.634 30.914 34.634 30.685 34.85
             L 29.857 35.615
             C 29.634 35.798 29.61 36.12 29.804 36.33
             L 29.857 36.387
             L 32.706 39.074
             C 32.931 39.292 33.236 39.416 33.556 39.418
             C 33.875 39.427 34.183 39.302 34.399 39.074
             L 39.76 33.449
             C 39.926 33.239 39.926 32.946 39.76 32.734
             L 38.925 31.984 C 38.695 31.768 38.327 31.768 38.098 31.984
             L 38.075 31.976
             Z
             M 12.272 9.054
             C 13.046 9.072 13.72 9.561 13.95 10.269
             L 14.412 11.812
             L 40.73 11.812 C 41.345 11.797 41.859 12.26 41.879 12.849
             C 41.886 12.964 41.871 13.077 41.834 13.185
             L 38.717 23.657
             C 38.663 23.89 38.525 24.098 38.329 24.243
             C 37.245 23.944 36.122 23.791 34.996 23.785
             C 33.602 23.794 32.221 24.036 30.916 24.5
             L 20.595 24.5
             C 19.689 24.492 18.947 25.19 18.939 26.058
             C 18.938 26.241 18.97 26.423 19.036 26.595
             L 19.036 26.651
             C 19.247 27.34 19.906 27.811 20.654 27.81
             L 25.949 27.81
             C 25.071 28.789 24.373 29.903 23.883 31.105
             L 18.089 31.105
             C 17.307 31.11 16.62 30.612 16.411 29.889 L 11.004 12.356
             L 9.386 12.356
             C 8.412 12.341 7.635 11.574 7.648 10.641
             L 7.648 10.597
             C 7.762 9.706 8.56 9.04 9.497 9.054
             L 12.272 9.054 Z"
             style="paint-order: fill; fill: rgb(255, 255, 255);" bx:origin="0.507 0.496"/>
</svg><svg viewBox="0 0 52 52" width="52" height="52" xmlns="http://www.w3.org/2000/svg" xmlns:bx="https://boxy-svg.com">
    <rect width="100%" height="100%" fill="#225f8c"/>
    <path d="M 34.996 27.173 C 41.499 27.169 45.571 33.914 42.324 39.316 C 39.077 44.718 30.947 44.724 27.689 39.328 C 26.944 38.093 26.552 36.692 26.553 35.265 C 26.562 30.8 30.336 27.181 34.996 27.173 Z M 21.34 34.522 C 23.637 34.522 25.072 36.904 23.923 38.81 C 22.776 40.716 19.906 40.716 18.757 38.81 C 18.496 38.375 18.357 37.883 18.357 37.381 C 18.357 35.802 19.693 34.522 21.34 34.522 Z M 38.075 31.976 L 33.556 36.83 L 31.513 34.85 C 31.283 34.634 30.914 34.634 30.685 34.85 L 29.857 35.615 C 29.634 35.798 29.61 36.12 29.804 36.33 L 29.857 36.387 L 32.706 39.074 C 32.931 39.292 33.236 39.416 33.556 39.418 C 33.875 39.427 34.183 39.302 34.399 39.074 L 39.76 33.449 C 39.926 33.239 39.926 32.946 39.76 32.734 L 38.925 31.984 C 38.695 31.768 38.327 31.768 38.098 31.984 L 38.075 31.976 Z M 12.272 9.054 C 13.046 9.072 13.72 9.561 13.95 10.269 L 14.412 11.812 L 40.73 11.812 C 41.345 11.797 41.859 12.26 41.879 12.849 C 41.886 12.964 41.871 13.077 41.834 13.185 L 38.717 23.657 C 38.663 23.89 38.525 24.098 38.329 24.243 C 37.245 23.944 36.122 23.791 34.996 23.785 C 33.602 23.794 32.221 24.036 30.916 24.5 L 20.595 24.5 C 19.689 24.492 18.947 25.19 18.939 26.058 C 18.938 26.241 18.97 26.423 19.036 26.595 L 19.036 26.651 C 19.247 27.34 19.906 27.811 20.654 27.81 L 25.949 27.81 C 25.071 28.789 24.373 29.903 23.883 31.105 L 18.089 31.105 C 17.307 31.11 16.62 30.612 16.411 29.889 L 11.004 12.356 L 9.386 12.356 C 8.412 12.341 7.635 11.574 7.648 10.641 L 7.648 10.597 C 7.762 9.706 8.56 9.04 9.497 9.054 L 12.272 9.054 Z" style="paint-order: fill; fill: rgb(255, 255, 255);" bx:origin="0.507 0.496"/>
</svg>
```
