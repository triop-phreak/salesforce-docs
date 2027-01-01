---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c306438bf241917a551c3a5c6d69571e5d47df82eb75f4f83d83501ca000a44
title: Configure Store Associate Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_configure_store_associate.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_configure_store_associate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc0c88941bc32dba44b436f7f2cd6e7d19868fd1f3488b40c7e1d3c9ecf41acb
description: Set up your store associates and assign them the necessary permission set to access the store fulfillment app.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Configure Store Associate Users

Set up your store associates and assign them the necessary permission set to access the store fulfillment app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. Log in to Salesforce as a System Administrator.
2. Add a store associate.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click **New User**.
    3. Enter the associate’s general information.
    4. For User License, select **Identity**.
    5. For Profile, select **Identity User**.
    6. Click **Save**.
3. Assign the Store Associate Permission set to a store associate.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Select the store associate’s account.
    3. Under Permission Set Assignments, click **Edit Assignments**.
    4. Select **Order Management Store Associate** and click **Add**.
    5. Click **Save**.

#### See Also

- [Store Fulfillment App Setup](https://help.salesforce.com/s/articleView?id=commerce.om_store_fulfillment_application.htm&release=264.0.0&type=5 "The Store Fulfillment app provides guided workflows that walk store associates through the process of picking and packing each order. Store associates can indicate how much of each item they can fulfill and how much they can pack. They can also track the items that they can’t fulfill and the reasons for rejection. Access to the site is controlled using the Identity User license. After the Identity User license is configured, create accounts for your store associates and assign the license to them.")