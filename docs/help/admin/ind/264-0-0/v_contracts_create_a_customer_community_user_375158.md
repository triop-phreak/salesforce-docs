---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7edc1ed63fad6952ca0117f19dffb4556b3a3d19ab543240ec06ebcae6dea6ae
title: Create a Customer Community User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_create_a_customer_community_user_375158.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_a_customer_community_user_375158.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64278db1fd3868197d286dfaea4e75b50df4cc9d657cd529793adf6cdb61ca6a
description: Create a contact and enable it as customer community user.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create a Customer Community User

Create a contact and enable it as customer community user.

1. In the App Launcher, search for and open **Contacts**.
2. Click **New**.
3. In the **Account Name** field, you must select the account you created for your customer community in an earlier step.
4. Save the contact.
5. Open the new contact you created, and click the dropdown menu to select **Enable Customer User**.
6. In the **New User** page, select the following:
    
    User License: **Customer Community**
    
    Profile: **Customer Community User**
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    If you’ve cloned an existing customer community profile, then in the profile field, select the cloned profile name.
7. Define other required fields, such as email and nickname.
8. Click **Save**. Click **OK**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
    
    Important
    
    If you receive an error "Portal Account Owner has No Role," assign a profile to the owner of the customer community account. Then repeat this procedure.