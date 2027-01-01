---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3db5a84d60425c8486a8c7194896be388ac321db19e6eaf22854701edbc7c77
title: Set Up Contract-Based Pricing in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_set_up_contract_based_pricing_in_enterprise_salesmanagement_56872.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_contract_based_pricing_in_enterprise_salesmanagement_56872.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a0b636c718481abb1a5a63838e1123e5e08e505e66251cebf4607ebed38116f
description: In Enterprise Sales Management, contract-based pricing refers to using a frame agreement to determine the price applicable to a product.
products:
  - Communications
release: "264"
---
# Set Up Contract-Based Pricing in Enterprise Sales Management (Managed Package)

In Enterprise Sales Management, contract-based pricing refers to using a frame agreement to determine the price applicable to a product.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

In your org, you'll find that a contract has already been created for the Acme account. Modify this contract and mark it as a frame agreement to apply the contract terms to any enterprise quotes or enterprise orders that you create for the Acme account.

To set up contract-based pricing using the sample contract created for the Acme account:

1. Go to the App Launcher and enter Contracts.
2. Click **Contracts**.
3. On the Contracts page, ensure that the filter is set to **All Contracts** or **All Activated Contracts**.
4. Click the contract for Acme to view its details.
5. In the actions menu, click **Edit**.
6. Update the contract start date and end date to encompass the current date. To update the contract end date, you can extend the contract term.
7. Set the contract status to **Activated**.
8. Select **Is Frame Contract**.
9. Click **Save**.
10. On the Related subtab, in the Contract Line Items section, click **New** to add at least one contract line item for a product that is used in Enterprise Sales Management. When you create the contract line item, ensure that:
    1. The effective start date and the effective end date of the contract line item encompass the current date and are within the contract start and end dates.
    2. Appropriate values are entered for the **One Time Charge** and **Recurring Charge** for the product in the contract line item. These are the values that are displayed on the enterprise quote summary page or enterprise order summary page.
11. Click **Save**.
12. Verify that the prices used in an enterprise quote or enterprise order are as per the frame agreements.
    1. Create or reopen an enterprise quote or enterprise order for the Acme account.
    2. Add a product for which the price is determined by a frame agreement. See [Add Products in an Enterprise Quote](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_products_in_an_enterprise_quote_56613.htm&release=264.0.0&type=5 "In an enterprise quote or enterprise order, you can add products and assign them to locations or subscribers. Using groups allows you to assign the same product to multiple group members and makes creating and managing the quote or order simpler. However, you can also assign products to individual locations or subscribers, which gives you the flexibility to customize the products for each individual location or subscriber.").

The Select Products page displays the base price, but when you select a product, the Configure Cart page and the Summary page display the price determined by the frame agreement.