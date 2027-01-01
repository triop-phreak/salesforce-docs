---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d92c1561555ae22db2340b92d33e9c4746b96f6bf2c3e8bb334638cda6be98d3
title: Set Up the Partner Community for Contract Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_the_partner_community_for_contract_lifecycle_management_374390.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_the_partner_community_for_contract_lifecycle_management_374390.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e48a21a5ba66795337cbd9bcf444823959cdc4fcf09f3586b41a5865c56b6875
description: In Setup, make the Contract Action Bar available to partner community users.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up the Partner Community for Contract Lifecycle Management

In Setup, make the Contract Action Bar available to partner community users.

1. From Setup, in the Quick Find box, enter **Digital Experiences**.
2. Click **All Sites**.
3. Find the partner community that you created, and click **Workspaces** beside the Name.
4. Click **Administration**.
5. In **Settings**, click **Activate**. Click **OK**.
6. In **Preferences**, select the **Show All Settings in Workspaces** check box, and click **Save**.
7. In **Members**, select your own custom profile or a permission set, and click **Save**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
    
    Important
    
    You must create a permission set for your partner user; however, you can use either custom profiles or permissions sets for members of the community you create.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)
    
    Important
    
    If you want to use custom profiles for your community users, Vlocity recommends that you clone the user profile linked to your user license and customize that profile.
8. In **Tabs**, move **Contracts** to the **Selected** column, and click **Save**.
9. Return to the **Digital Experiences All Sites** page.
10. Next to your partner community, click **Builder**.
11. In the Components window, in the Search box, enter **Visualforce**.
12. Select **Visualforce Page** and drag it over to your workspace.
13. In the **Visualforce Page Name** field, select **ContractActionBar**.
14. Close the window.
15. Repeat Steps 10–11.
16. In the **Visualforce Page Name** field, select **ContractDocumentNewDisplay**.
17. Close the window.