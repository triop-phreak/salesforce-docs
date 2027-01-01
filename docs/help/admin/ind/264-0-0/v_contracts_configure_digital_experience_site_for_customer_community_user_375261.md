---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2585c371c58ebddc1066d14cd10e2b9fa801983405de2c32f4e5fa1905655297
title: Configure Digital Experience Site for Customer Community User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_configure_digital_experience_site_for_customer_community_user_375261.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_configure_digital_experience_site_for_customer_community_user_375261.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbdda2514d768fa274fbb00a873c98ec8bece51ceb78fba761a16cf902179172
description: Activate the customer community digital experience site and associate the site to a customer community profile and assign relevant permission sets.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Configure Digital Experience Site for Customer Community User

Activate the customer community digital experience site and associate the site to a customer community profile and assign relevant permission sets.

1. From Setup, in the Quick Find box, enter **Digital Experiences**.
2. Click **All Sites**.
3. Find the customer community that you created, and then click **Workspaces** I **Administration**.
4. In **Settings**, click **Activate**. Click **OK**.
5. In **Preferences**, select the **Show All Settings in Workspaces** check box, and click **Save**.
6. In **Members**, select your own custom profile or a permission set, and click **Save**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
    
    Important
    
    If you’ve cloned an existing customer community profile, then choose the cloned profile name. For more information on permission sets, see [Set Up Customer Community User for Salesforce Industries](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_customer_community_user_for_salesforce_industries_375080.htm&release=264.0.0&type=5 "Perform these tasks to set up the customer community (digital experience) user in Salesforce Industries for document generation. For server-side document generation to work, the execution mode for Integration Procedure must be set to Synchronous. Otherwise, document generation will fail for digital experience users.").