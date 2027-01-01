---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b3c115128b9354b5c7271d771afb8afb3dce3b850879e03343be77668698b58
title: Create a Partner Community User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_a_partner_community_user_374051.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_a_partner_community_user_374051.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fee14c54aace5bff169299796a654305d1a2eedeb320d86771a1acc7c1735e38
description: Create a contact and enable it as partner.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create a Partner Community User

Create a contact and enable it as partner.

1. In the App Launcher, search for and open **Contacts**.
2. Click **New**.
3. In the **Account Name** field, you must select the account you created for your partner in an earlier step.
4. Save the contact.
5. Open the new contact you created, and click the dropdown menu to select **Enable Partner User**.
6. In the **New User** page, select the following:
    
    User License: **Partner Community**
    
    Profile: **Partner Community User**
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    If you’ve cloned an existing partner profile, then in the profile field, select the cloned profile name.
7. Define other required fields, such as email and nickname.
8. Select **Salesforce CRM Content User**.
9. Click **Save**. Click **OK**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
    
    Important
    
    If you receive an error "Portal Account Owner has No Role," assign a profile to the owner of the partner account. Then repeat this procedure.