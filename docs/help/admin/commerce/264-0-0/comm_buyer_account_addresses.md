---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bac44b7ae91e91842c913c9613eb32cbc498e029fd881745027da7702405f1ed
title: Add Billing and Shipping Addresses for Buyer Accounts for a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_buyer_account_addresses.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_account_addresses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3139c1de9c0bed1f06ea7456c8bd45d251622d4a9cfd735de18bee9a3aa2319
description: Set the default billing and shipping addresses for buyer accounts.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Add Billing and Shipping Addresses for Buyer Accounts for a B2B Store

Set the default billing and shipping addresses for buyer accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Go to your buyer account, and click the **Related** tab.
2. Next to Contact Point Addresses, click **New**.
    
    You can create up to 2,000 contact point address records. Additional records are dropped.
3. Select the **Address Type**, either **Billing** or **Shipping**.
4. If you want this address to be the default address, select **Is Default Address**.
5. Enter the address.
    
    For stores based on LWR (Lightning Web Runtime), only ISO codes are allowed for the Country and State or Province. We recommend that the Salesforce Admin enable state and country picklists so that only allowed values are available to select. See [Enable and Disable State and Country/Territory Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklist_enable.htm&type=5&language=en_US).
6. Save your changes.

#### See Also

- [Configure a Business Account as a Buyer for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_accounts.htm&release=264.0.0&type=5 "Create a business account and then enable it as a buyer account. Add contacts to the buyer account and enable the contacts as customer users.")
- [Add Accounts to a Buyer Group for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_add_buyer_accounts_to_buyer_group.htm&release=264.0.0&type=5 "To give multiple accounts access to the same store, price books, and entitlements, create a buyer group and add the accounts.")
- [Associate a Buyer Group with a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_groups.htm&release=264.0.0&type=5 "Product prices and the products that buyers can access depend on the price books and the entitlement policies assigned to the buyer group. When you create a store, a default buyer group is assigned to the store.")