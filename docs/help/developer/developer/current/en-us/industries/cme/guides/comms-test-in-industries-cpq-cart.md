---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47fd976c0988e9126f2971bd2f4667c1affd22529f7da5285931fbbf75ebd5f5
title: Test in Industries CPQ Cart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-test-in-industries-cpq-cart.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-test-in-industries-cpq-cart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63dfe7c217d4ee03e48acd743b4a40122b2249f82a8b091ab0c69efc49445e3a
products:
  - Industry Solutions
---
# Test in Industries CPQ Cart

Felix is ready to test the CpqAppHandlerHook in Industries CPQ Cart.

1.  Navigate to the **Orders** tab and click **New**.

2.  On the New Order, enter the following:

    | First Box        | Second Box              |
    | ---------------- | ----------------------- |
    | Order Name       | Adv Pricing Hooks Order |
    | Account Name     | **Acme**                |
    | Order Start Date | **[Today’s date]**      |
    | Price List       | **B2B Price List**      |

3.  Click **Save**.

4.  From the Actions toolbar, click **Configure Order** to invoke the Industries Cart.

5.  Add a product to the cart.

6.  In the **One Time Charge** column, click on the **charge** and select the **Price Details** ![](https://developer.salesforce.com/docs/media/image48.png) icon.

7.  Notice that the price returned is from the BillingZipCodeAttributePricingProcedure based on the data entered in the matrix.

    ![](https://developer.salesforce.com/docs/media/image103.png)

8.  Click **Close**.

9.  Navigate to the **Accounts** tab and **open link in new tab**.

10. Change the **List Views** to **All Accounts**.

11. Click **Acme**.

12. Click on the **Details** tab.

13. Note the Billing Address zip code.

14. **Close** the **Accounts** tab.

15. Notice the new Billing Zip Code column in the cart and the billing zip code returned for Acme.

    ![](https://developer.salesforce.com/docs/media/image104.png)

    **important:** The custom field value can’t be null. If null, it will not be read and will not display.

If testing didn't work as expected, see [CpqAppHandlerHook Troubleshooting Guide](https://developer.salesforce.com/docs/industries/cme/guide/comms-cpqapphandlerhook-troubleshooting-guide.md).
