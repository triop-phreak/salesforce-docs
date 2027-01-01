---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fde9e79fe5503c799b65a95a85e70bb726af3aca2ff8edba1199fba4a59cb61
title: Track Entitlements by Setting a Billing Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_set_billing_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_set_billing_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e67894db2c8b86ad431c2cd5e631c1593f9590776fc9096567b0009fab74adf7
description: Control how order summary records are counted against entitlements by assigning a billing type to your sales channels.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Track Entitlements by Setting a Billing Type

Control how order summary records are counted against entitlements by assigning a billing type to your sales channels.

Order Management uses entitlements to track how many order summary records your org is entitled to. Your license determines the quantity of entitlements, and the org value determines whether the entitlement is PPO or GMV. Order Management uses the org value to count order summary records against your org's entitlement quantity for that license.

Only an operations manager can update billing types.

1. From Setup, in the Quick Find box, search for and select **Order Management Setup**.
2. Turn on **Billing Type on Order Summary Creation**.
3. In the App Launcher, search for and select **Sales Channels**.
4. Select a sales channel.
5. In the Details tab, set the Order Management Billing Type and click **Save**. Repeat this step for each sales channel.

#### See Also

- [Billing Objects](https://help.salesforce.com/s/articleView?id=commerce.om_billing_objects.htm&release=264.0.0&type=5 "Learn about the Billing objects and fields available for reporting in Order Management.")