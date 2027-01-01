---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e1980f1bbad61357021f3c29a36f54a6d4803191e94aea55d3d7484687dac7c
title: Create a Customer Community Plus User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_a_customer_community_plus_user_375528.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_a_customer_community_plus_user_375528.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5434276d3b092b09222104c1bd883b4541e0f28025a35163d50f87e5b60e4989
description: Create a contact and enable it as customer community plus user.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create a Customer Community Plus User

Create a contact and enable it as customer community plus user.

1. In the App Launcher, search for and open **Contacts**.
2. Click **New**.
3. In the **Account Name** field, you must select the account you created for your customer community plus in an earlier step.
4. Save the contact.
5. Open the new contact you created, and click the dropdown menu to select **Enable Customer User**.
6. In the **New User** page, select the following:
    
    User License: **Customer Community**
    
    Profile: **Customer Community Plus User**
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    If you’ve cloned an existing customer community plus profile, then in the profile field, select the cloned profile name.
7. Define other required fields, such as email and nickname.
8. Select **Salesforce CRM Content User**.
9. Click **Save**. Click **OK**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
    
    Important
    
    If you receive an error "Portal Account Owner has No Role," assign a profile to the owner of the customer community plus account. Then repeat this procedure.