---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 083c143f5066f07b778cb4750d087e60dc0029c55db3d1814ce791f457153278
title: Create a Pricing Component that Displays Discount Percentage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-create-discount-percentage-lwc.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-create-discount-percentage-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 340af67e0e6f4456c9290646a732f1f4083f51e5281eeacf805e1bdb28a0868c
products:
  - B2B Commerce
---
# Create a Pricing Component that Displays Discount Percentage

Enhance store pricing by displaying the percentage discount alongside a negotiated price. Create the app by adapting a `productPricing` component from the Commerce LWR library.

| Required Editions                                                       |
| ----------------------------------------------------------------------- |
| Available in: **Enterprise**, **Unlimited**, and **Developer** Editions |
| Available in: B2B Commerce                                              |

![Screenshot showing discount percentage alongside reduced price.](https://developer.salesforce.com/media/d2c-commerce/show_discount_percentage.png)

**note:** Before you begin this task set up your Commerce DX environment and clone the Commerce LWR repo. See xref to Get Reference Components from the LWR Library. In Visual Studio (VS) Code editor, cloning by default places each library component in `force-app/main/default/lwc`.

Customizing the `productPricing` component to display the discount percentage alongside the negotiated price requires changes to the reference lightning web component project files.

- In the javascript file, you add the discount calculation logic.
- In the javascript-metadata file you optionally specify targets to deploy the custom component and optionally enable component property editing in Experience Builder.
- In the HTML template you specify where to display the discount percentage.

1.  Open your VS Code editor.

2.  In the `lwc/productPricing` folder, double-click `productPricing.js`.

    The file is open in the Visual Studio Code editor.

3.  To insert the discount percentage calculation logic, add the code in the snippet and highlighted in the screenshot.

    ```javascript

    ** * Gets the discount percentage.
         * * Calculated as
         * ((originalPrice - negotiatedPrice) / originalPrice) * 100 * @returns {number|null}
         * Returns null if discount percentage cannot be calculated
         * * @readonly
         * * @private
         * */ get discountPercentage() { if (this.originalPrice && this.negotiatedPrice)
            { const original = parseFloat(this.originalPrice); const negotiated = parseFloat(this.negotiatedPrice);
            if (original !== 0) { return Math.round(((original - negotiated) / original) * 100); } } return null;
            }
            /** * Gets whether the discount percentage is available * @type {boolean} * @readonly * @private */
            get isDiscountAvailable() { return this.discountPercentage !== null;
        }
        /**
    ```

    ![images/productPricing_js_disc_calc.png](https://developer.salesforce.com/media/d2c-commerce/productPricing_js_disc_calc.png)

4.  Save the file.

5.  In the `productPricing` folder, double-click `productPricing.js-meta.xml`.

    The file is open in the Visual Studio Code editor.

6.  **note:** If you deploy the `force-app/main/default/lwc` with this custom LWC, skip this step; the `lwc/builderProductPricing.js-meta.xml` file includes the Experience Builder target declarations.

    To make your LWC deployable in Experience Builder, set `isExposed` to `true`, and define `{lightningCommunity__Page}`, `{lightningCommunity__Page_Layout}`, or `{lightningCommunity__Theme_Layout}` in `targets`.

    The snippet specifies a pricing js.meta.xml for a component in Experience Builder and also enables component property editing.

    ![Screenshot of prodcutPricing js.meta file.](https://developer.salesforce.com/media/d2c-commerce/productPricing.js-meta.png)

7.  Save the file.

8.  In the Visual Studio Code explorer, double-click `productPricing.html`.

    The `productPricing.html` template is open in the Visual Studio Code editor.

9.  To display the discount percentage element alongside a negotiated price, add the `<span>` highlighted in the snippet.

    ![Screenshot showing discount percentage html snippet.](https://developer.salesforce.com/media/d2c-commerce/productPricing-html-disc_percentage.png)

10. Save the file.

11. From the component project directory in Visual Studio Code, right-click the enhanced productPricing under `force-app/main/lwc`, and select **SFDX: Deploy Source to Org**.

    View the status of your deployment on the Output tab of the integrated terminal, where SFDX displays a notice that includes an exit code, such as “SFDX: Deploy Source to Org ... ended with exit code 0.” Exit code 0 means that the command ran successfully.

12. In the VS Code editor, open the Command Palette by pressing Ctrl+Shift+P (Windows) or Cmd+Shift+P (macOS).

13. Enter `SFDX`.

14. Select **SFDX: Open Default Org**.

    Your store opens in a separate browser.

15. In the left Navigation panel, click **Components**.

    The custom component displays under **Components** | **Custom Components**.

16. From the Custom area of the Lightning Components list, drag your Lightning web component to the page canvas.

17. To edit component properties, select the component on the page canvas, and enter changes in the component property editor.
