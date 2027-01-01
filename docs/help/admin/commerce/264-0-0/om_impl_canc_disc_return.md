---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40d8c5d41a3fd00858c02c364e87d52bd922312d798c26b58ec61739f689282e
title: Configure Service Flow Reasons
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_impl_canc_disc_return.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_impl_canc_disc_return.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e16ef078ec9f5d37887cd47f89b5b99f67a6793eed0f44113de46614d2a7930e
description: When a customer service representative (CSR) services an order, they often have to select from a list of reasons, such as Wrong Item or Customer Changed Mind. Order Management provides some default reason values, but you can add more. Up to 2000 reasons can show on each flow’s return picklist.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Configure Service Flow Reasons

When a customer service representative (CSR) services an order, they often have to select from a list of reasons, such as Wrong Item or Customer Changed Mind. Order Management provides some default reason values, but you can add more. Up to 2000 reasons can show on each flow’s return picklist.

There are three cases where a reason is required. A return reason is required for the service flows: cancel, return, RMA, even exchange, exchange RMA, and discount. If a fee is added to any service flow, a fee reason is required. If an attempted RMA or exchange RMA is rejected, a rejection reason is required.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/om_order_management/images/om_setup_icon_no_border.png) at the top of the page, and then select **Setup**.
2. In the Quick Find box, find and select **Object Manager**.
3. Set up reasons for the Cancel Item, Return Item, Discount Item, and Even Exchange flows.
    1. Select the **Order Product Summary Change** object.
    2. Click **Fields & Relationships** and select **Reason**.
    3. Click **New**, create your reason, and click **Save**.
    4. To select a default reason, click **Edit** for a reason, select **Default**, and save.
4. Set up reasons for the RMA and Exchange with RMA flows.
    1. In a new tab, go to Object Manager and select **Return Order Line Item**.
    2. Click **Fields & Relationships** and select **Reason for Return**.
    3. Verify that all the entries in the Reason For Return Picklist Values section are also in the Reason picklist in the Order Product Summary Change object.
    4. To select a default reason, click **Edit** for a reason, select **Default**, and save.
5. Set up reasons for rejection for the RMA and Exchange RMA flows.
    1. Go to **Fields & Relationships** for the Return Order Line Item object.
    2. In the Reason for Rejection Picklist Values section. add your reasons for why the return can’t be accepted, such asItem Is Perishable.
    3. To select a default reason, click **Edit** for a reason, select **Default**, and save.

After you configure your reasons, [map them](https://help.salesforce.com/s/articleView?id=commerce.om_map_reason_codes.htm&release=264.0.0&type=5 "Reduce the time and effort it takes to service orders by only showing reasons relevant to the current service flow. For example, when a Customer Service Representative (CSR) processes a return, they only see the return-related reasons in the reason picklist. Up to 2000 reasons can show on each flow’s reason picklist.") to your service flows.

#### See Also

- [Implement Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_impl_intro.htm&release=264.0.0&type=5 "Order Management can run with all Commerce products. After configuration, there are some additional steps B2C Commerce orgs must take to link their stores with Order Management.")