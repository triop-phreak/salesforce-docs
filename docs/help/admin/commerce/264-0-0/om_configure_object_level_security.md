---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28b5ef95a66f67d423736398638f28b0588ca911a04565938c653530880f8ad3
title: Configure Object and Field-Level Security for the Store Fulfillment Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_configure_object_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_configure_object_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad398bc4a15eca0ed7e4b7a3da4aecc391115ba2802e5d536c898a29bb824605
description: After your site is set up and ready to use, give store associates and other users access to the fields used by the application.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Configure Object and Field-Level Security for the Store Fulfillment Application

After your site is set up and ready to use, give store associates and other users access to the fields used by the application.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. Log in to Salesforce as a System Administrator.
2. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
3. Select **Shipment Item**.
4. Set permissions for the Fulfillment Order Product field.
    1. In the left panel, select **Fields & Relationships**.
    2. Select **Fulfillment Order Product**.
    3. Click **Set Field-Level Security**, set all options to visible, and click **Save**.
5. Repeat step 4 for the Order Product Summary field.
6. Return to Object Manager and select **Shipment**.
7. Repeat step 4 for the Fulfillment Order, Status, and Ship to Address fields.
8. Return to Object Manager and select **Fulfillment Order**.
9. Repeat step 4 for the Fulfilled Location field.

#### See Also

- [Store Fulfillment App Setup](https://help.salesforce.com/s/articleView?id=commerce.om_store_fulfillment_application.htm&release=264.0.0&type=5 "The Store Fulfillment app provides guided workflows that walk store associates through the process of picking and packing each order. Store associates can indicate how much of each item they can fulfill and how much they can pack. They can also track the items that they can’t fulfill and the reasons for rejection. Access to the site is controlled using the Identity User license. After the Identity User license is configured, create accounts for your store associates and assign the license to them.")