---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 748df2d62286a1d05f2839af9293b18a76b6414f581160c2af78d4f07c9dadef
title: Repricing Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_repricing_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_repricing_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c0ccc354cb3e26ab038040f946d7ad29e0ccb9f2422e5ef933e58ee81ef8c9c
description: Assuming changes in market conditions, you can lower the price of a product starting on a certain date and make this new price available to any orders that are still pending and have not been submitted for fulfillment.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Repricing Example

Assuming changes in market conditions, you can lower the price of a product starting on a certain date and make this new price available to any orders that are still pending and have not been submitted for fulfillment.

![Repricing Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_repricing2.png)

To accomplish this, create a new price list entry and set the end date of the existing price list entry. Once the price list entries are created and updated, run the repricing service to reflect the new pricing on existing orders to ensure customers can take advantage of this new pricing:

1. Navigate to the Vlocity Product Console.
2. Next to Product in the Product Management area, click the search icon.
3. In the **Search Product…** dialog box, press the return or enter key to display the list of products.
4. Click a product, such as 4G LTE Data Plan.
5. Click the **Pricing** facet.
6. Click **New** to create a new price list entry.
7. Enter the following data for the Price List Entry fields:
    
    - Price List: B2C Price List
    - Display Text: $24.9
    - Base Price: Activate
    - Charge Type: Recurring
    - Frequency: Monthly
    - Sub-Type: Standard
    - Type: Price
8. Click **Search** and select **Recurring Monthly Std Price**.
9. Select $24.99 RM for the Pricing Element.
10. For Effective From, select today’s date, and click the **Active** checkbox.
11. Click **Save**. A warning may indicate that you currently have two price list entries that overlap.
12. Navigate to the Orders tab.
13. Change the List Views to **All Orders**.
14. Select the **Adv Pricing Data Plan Order**.
15. In Actions, click **Configure** to invoke the Industries CPQ Cart.
16. Notice the Recurring Charge is $34.99.
17. Navigate to the Setup icon and select Developer Console.
    
    ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_repricing_setup.png)
18. From the Developer Console, click Debug > Open Execute Anonymous Window.
19. The following Apex code will be used to reprice orders. Copy this code and paste it in the Enter Apex Code box from the Developer Console.
    
    ```
    List<Order> a = [SELECT Id FROM Order WHERE Status = 'Draft' AND EffectiveDate > 2018 - 01 - 19];
    Map<String, Object> repricingInput = new Map<String, Object>{'objectList' => a};
    Map<String, Object>; repricingOutput = new Map&<String, Object>();
    Map<String, Object> repricingOptions = new Map<String, Object>();
    vlocity_cmt.VOIInvoker voi = vlocity_cmt.VOIInvoker.getInstance();
    voi.invoke('Repricing', 'repriceLineItems', repricingInput, repricingOutput, repricingOptions);
    ```
    
    Once invoked, the Apex code reprices all orders with an order status of Draft, and with the effective date you selected. For sample Apex code, refer to RepricingInterfaceRepricingInterface.
20. Select the code and click **Execute Highlighted**.
    
    ![Select the code and click Execute Highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_repricing_apex.png)
21. Navigate back to the tab where the 4G LTE Data Plan is in the cart for the Adv Pricing Data Plan Order.
22. Refresh the browser page.
23. Notice the Recurring Charge is now $24.99 from the new price list entry.