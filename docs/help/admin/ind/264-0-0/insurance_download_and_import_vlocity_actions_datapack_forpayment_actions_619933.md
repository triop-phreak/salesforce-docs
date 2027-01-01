---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b57640ea18e31a64197c64d9d94f34acfbd7ab1e5f64edf8fc862b26529bb68d
title: Download and Import Vlocity Actions DataPack for Payment Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_download_and_import_vlocity_actions_datapack_forpayment_actions_619933.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_download_and_import_vlocity_actions_datapack_forpayment_actions_619933.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38616cb0473de100f492c498f452230143cdaca067bc6caf2ae283d744fd45b6
description: Get a head-start configuring custom payment actions that invoke your own front- and back-end processes when users click specific payment actions. Download and import a DataPack with Vlocity Actions to customize or use as templates.
products:
  - Insurance
release: "264"
---
# Download and Import Vlocity Actions DataPack for Payment Actions

Get a head-start configuring custom payment actions that invoke your own front- and back-end processes when users click specific payment actions. Download and import a DataPack with Vlocity Actions to customize or use as templates.

1. From Setup, enter Static Resources in the Quick Find box, then select **Static Resources**.
2. Find and click **DP\_CUSTOM\_ClaimVlocityAction**.
3. Right-click **View File** and select **Save Link As**.
    
    ![The DP\_CUSTOM\_ClaimVlocityAction static resource.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_staticresource_dpcustomclaimvaction.png)
4. Add .json to the end of the file name suggested, so the full name is vlocity\_ins\_\_DP\_CUSTOM\_ClaimVlocityAction.json. Browse to a folder that's easy to find on your local computer, then click **Save**.
5. From the App Launcher, find and select **OmniStudio DataPacks**.
6. On the **Installed** tab, choose to import from a file.
    
    ![The Import From options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_vlocityactions_importfromfile.png)
7. Next to the File text box, click **Browse** to navigate to a local copy of the resource that you want to upload. Then click **Next**.
    
    ![The Select File window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_vlocityactions_selectfile.png)
8. Make sure all the items are selected, then click **Next**.
    
    ![The Select Items to Import window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_vlocityactions_selectitems.png)
9. Click **Next**, then click **Done**.
    
    ![List of Vlocity Actions to import](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_vlocityactions_reviewitems.png)
10. Click **Activate Now**, then click **Done**.
    
    ![Prompt to activate imported components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_vlocityactions_activatenow.png)
11. From the App Launcher, find and select **Vlocity Actions** and confirm that the list includes **PaymentDetailRequestExGratiaAction** and **PaymentDetailRequestAuthorityAction**.
    
    ![Vlocity Actions Recently Viewed list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claim_vlocityactions.png)