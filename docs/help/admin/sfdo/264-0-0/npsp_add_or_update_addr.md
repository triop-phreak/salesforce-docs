---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fea6d3d9a43e538c4aef26256edd9da7b8759f4afbcae0d3a27953064b5a7c7
title: Add or Update an Address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_add_or_update_addr.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_or_update_addr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d24b8990256e37598b27885d39169b2a4ed0a10d5a28fd86e884bcb6c9ac95c5
description: Add or update an address for Contacts, Households, or Organizations in NPSP.
products:
  - Nonprofit
release: "264"
---
# Add or Update an Address

Add or update an address for Contacts, Households, or Organizations in NPSP.

- **[Add or Update a Constituent Address](https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_or_update_addr.htm&release=264.0.0&type=5)**  
    When you add or update a constituent address, NPSP automatically syncs address information for all Contacts in the Household Account. That way you never have to worry that you're using two different addresses for people in the same household.
- **[Add or Update an Organization Account Address](https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_or_update_addr.htm&release=264.0.0&type=5)**  
    Organization Accounts represent businesses. When you add or edit an Organization Account's address, the change applies to the Organization Account only and not to any related Contact records.

## Add or Update a Constituent Address

When you add or update a constituent address, NPSP automatically syncs address information for all Contacts in the Household Account. That way you never have to worry that you're using two different addresses for people in the same household.

To add or update an address for a constituent and their related household members:

1. Find the Contact record you want to edit.
2. Click **Edit**.
3. Enter the Mailing Address information.
4. Save the Contact.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note To enter an address for a Contact that’s different from what’s used for the rest of the household, select **Address Override** on the Contact.

You can also change the address for a constituent and their related household members by editing the Household Account and updating the Billing Address fields. The Billing Address is the primary address for a Household Account.

## Add or Update an Organization Account Address

Organization Accounts represent businesses. When you add or edit an Organization Account's address, the change applies to the Organization Account only and not to any related Contact records.

To update an Organization Account address:

1. Find the Organization Account record you want to edit.
2. Click **Edit**.
3. Enter Billing Address information. Optionally, enter Shipping Address information.
4. Save the Account.