---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b75d3b82e479c6c1c542d0f10e26f7f5242dba4c47f5b09532ec5e22bd8e0ba
title: Add a New Column to Industries CPQ Cart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-add-a-new-column-to-industries-cpq-cart.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-add-a-new-column-to-industries-cpq-cart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecbbb9c10242c635a240a4e8555c1bb7743db0dfd26a6548eb0b5c4b4b3fde40
products:
  - Industry Solutions
---
# Add a New Column to Industries CPQ Cart

In this task, Felix needs to modify the default CPQ product cart so that the new field – Billing Zip Code – displays as a column in Industries CPQ Cart.

1.  Using the **Lightning App Launcher** in the upper left, click the **Vlocity Cards** app.

2.  In the **Find in page** field, enter `cpq-product`.

3.  Expand **cpq-product-cart** and select **Version 3**.

    ![](https://developer.salesforce.com/docs/media/image93.png)

4.  In the **LAYOUT** pane, scroll down to the **DATA SOURCE** section. Notice the selection is **Dual**. This means that the API query will be performed using Apex when running on a desktop, while a REST call will be performed while running on a mobile.

5.  Notice the **Remote Class**, **Remote Method** and **fields** under the Desktop ApexRemote Config section. The CPQ API CpqAppHandler.getCartItems returns all products currently in the Cart. The fields parameter controls which fields are returned in the API for each product.

6.  Scroll back to the top of the **LAYOUT** pane and click **Clone**.

    ![](https://developer.salesforce.com/docs/media/image94.png)

7.  In the **Clone Layout** window, change the **Layout Author** to your name. Do NOT change the Layout Name or Layout Type.

8.  Click **Clone**.

9.  After cloning the card layout, it should contain an active card called **cpq-product-cart-item**.

10. Open the active **cpq-product-cart-item** card. You can ignore any inactive versions of this card that may also display.

11. Click the **Activate** button to deactivate it.

12. Click the **Clone Card** icon.

    ![](https://developer.salesforce.com/docs/media/image95.png)

13. In the **Clone Card** window, type `cpq-product-cart-item` as the **Card Name**.

14. **Type** your name for the Card Author.

15. Click **Clone**.

    ![](https://developer.salesforce.com/docs/media/image96.png)

16. On the **LAYOUT** pane, navigate to the **fields** parameter from the Input Map. This is a comma-separated list of product fields that will be queried as part of the API call to getCartItems(). We need to append this list of fields to include the Billing Zip Code custom field.

17. In the box next to **fields**, scroll to the end of the list to enter the following:,Billing_Zip_Code\_\_c. You must precede the custom field name with a comma.

    ![](https://developer.salesforce.com/docs/media/image97.png)

18. On the **LAYOUT** pane, navigate to the **Mobile Hybrid ApexRest Config Endpoint** field, expand the field, and type the following:,Billing_Zip_Code\_\_c. Remember, you must precede the custom field name with a comma.

    ![](https://developer.salesforce.com/docs/media/image98.png)

19. Remember, the **DATA SOURCE** field is **Dual**. If you want the new column to be added to mobile versions of the CPQ cart you need to add the field to the Endpoint under Mobile Hybrid ApexRest Config.

20. Make sure you have the correct **cpq-product-cart-item** card selected. It will be the one with your name as the Author.

21. If you have enabled Loyalty Pricing, select **CustomView_CPQAdvancedPricingLoyalty** in the **STATES** pane. Otherwise, select CustomView_CPQAdvancedPricing.

22. In the blank **Fields** box, select **\<\<Custom Field>>** and click **Add**.

23. Delete \<\<Custom Field>> and replace it with the following:

    | Name                               | Label                              |
    | ---------------------------------- | ---------------------------------- |
    | `['Billing_Zip_Code__c']['value']` | `['Billing_Zip_Code__c']['label']` |

    **important:** The Name and Label field input must be entered exactly as displayed using straight quotes and no space between brackets.

24. Click the **Activate** button on the **CARDS** and **LAYOUT** pane.

    ![](https://developer.salesforce.com/docs/media/image100.png)

See [Add the Billing Zip Code as a Custom Field in Industries CPQ Cart](https://developer.salesforce.com/docs/industries/cme/guide/comms-add-the-billing-zip-code-as-a-custom-field-in-industries-cpq-cart.md).
