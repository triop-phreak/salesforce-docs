---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: beef06a1d19da905d232a6c8de880711df76ef9498fe39bd9128bc9acbeef911
title: Customize B2B Store Components Using Open Source Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-comm-open-source-components.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-open-source-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7d53c02a6155f42fd4296c13174358a908d73f408bd774b04f1a18236efd2d2
products:
  - B2B Commerce
---
# Customize B2B Store Components Using Open Source Components

Open source components provide editable source code for standard B2B store components. Using open source components, you can modify component functionality without building a new component from scratch.

The source code is available in a public Git repository. Clone the repository, customize and extend the components to meet your store requirements, and then deploy the updated versions to any B2B store using tools such as Salesforce Developer Experience (Salesforce DX) and Visual Studio Code (VS Code).

For detailed instructions on cloning and working with the open source components, see the [README.md](https://github.com/forcedotcom/b2b-commerce-open-source-components/blob/main/README.md) file in the Git repository.

**note:** We recommend you validate and test changes in a sandbox environment before deploying them to the production environment.

## Example Scenario: Personalize Product Pricing

A Commerce Admin wants to customize the Product Pricing Details component on a Product Details page to:

- Display the currency as a code (for example, USD) instead of a symbol (\$).
- Highlight the main price in a specific color.
- Display the percent difference between the main price and the strikethrough (original) price.

Using an open source component, a developer can implement these changes by modifying the existing component's code rather than rebuilding the product pricing details component from scratch.

## Code changes

1.  Open the Product Pricing Details component in VS Code:

    a. Pull the latest version of the component from your Salesforce org.

    b. Open the `productPricingDetails` component.

2.  Open the `productPricingDetailsui.html` file. This file contains the HTML markup for the Product Pricing Details component.

3.  Change all pricing displays using “symbol” (\$) to “code” (USD):

    a. Find ‌the text `"currency-display-as="symbol"`.

    b. Replace all the instances with `“currency-display-as=”code”`.

4.  Update component code logic to show the percent difference between the main and strikethrough prices:

    a. Calculate the percent difference in the `productPricingDetailsui.js` file. Add the following code to the JavaScript file to determine whether to display the percent difference and to calculate that difference:

    ```javascript
    /**
    * New:
    * Determine whether to display percentage difference between the strikethrough price and main price.
    * @type (boolean)
    * @public
    */
    get displayPercentageDifference() {
      // Display percentage if strikethrough price is higher than main price.
      return this.strikethroughPrice > this.mainPrice;
    }
    /**
    * New:
    * The percentage difference between the main price and strikethrough price.
    * This value is calculated as: ((strikethroughPrice - mainPrice) / mainPrice * 100.
    * @type (string)
    * @public
    */
    get percentageDifference() {
      if (this.mainPrice && this.strikethroughPrice) {
        const percentage = ((this.strikethroughPrice - this.mainPrice) / this.mainPrice) * 100;
        return `${percentage.toFixed(0)}`; // whole number percentage
      }
      return '0';
      //Default to ‘0%’ if prices are not set.
    }
    ```

    b. Format where the percent difference shows up in the `productPricingDetailsui.html` file. Add the following HTML to display the percent difference:

    ```html
    <!-- New! –>
    <span class=”slds-m-right_xx-small”>
      <span
        if:false={displayPercentageDifference}
        class=”percentage-difference slds-text-heading_small slds-p-right_x-small”>
        {percentageDifference}% off
      </span>
    <span>

    ```

    c. Replace all the instances with `“currency-display-as=”code”`.

    ```css
    /* New! */
    .percentage-difference {
      border: 1px solid #db3603; /* red border */
      color: #ffffff; /* white text */
      font-weight: 400;
      padding: 5px 5px;
      font-size: 12px;
      display: inline-block;
      text-align: center;
      background-color: #d83603; /* red background */
      margin-left: 10px; /* space from other prices */
    }
    ```

5.  Save the modified files.

6.  Use the Salesforce CLI or Developer Console to deploy the updated component to your Salesforce org.

7.  Refresh the Product Details page to verify the changes are applied to the Product Pricing Details component.

## See Also

- [_Salesforce Winter ’26 Release Notes_: Commerce Components](https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_open_source_components.htm&release=258&type=5)
- [_Salesforce Help_: Open Source Components for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_open_source_components.htm)
- [B2B Commerce Open Source Components Git Repository](https://github.com/forcedotcom/b2b-commerce-open-source-components)
