---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96cfa700cb22971d8a0d5db7bdbf20a4f830ef6333cf7ebb3f37b15eef732f26
title: Install IDX
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_install_idx.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_install_idx.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 302b7ace49112135d3467c0078b5637d2dfb4c7212dff7316144134ef1922501
description: To deploy the Industries CPQ in LWC, you must first install and configure IDX Workbench for a new repository.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Install IDX

To deploy the Industries CPQ in LWC, you must first install and configure IDX Workbench for a new repository.

1. Download and install the current version of [IDX Workbench](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index.html), following the steps in
2. Create an empty folder (such as IDX workbench) on your computer.
3. In your project folder (such as IDX workbench), create a folder called vlocity.
    
    The folder must be named vlocity, or the Fetch Datapacks doesn't work in [Migrate the Datapacks into Salesforce Org](https://help.salesforce.com/s/articleView?id=ind.comms_migrate_the_datapacks_into_salesforce_org_2.htm&release=264.0.0&type=5 "For the third step to deploy the Industries CPQ in LWC, migrate the Industries CPQ files. This procedure converts the resources to FlexCards and uploads them to your Salesforce org.").
4. Under Repository, click New Repository and select the folder you created.
5. In IDX, click the configure icon ![The pencil icon to edit or configure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/productconsole_editbutton.jpg) to configure the IDX workspace.
    
    ![The pencil icon to edit or configure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_idx_configure_workspace.png)
6. In the Configure Workspace dialog, click **New Repository** from the **Repository** list.
    
    ![New repository](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_idx_new_repository.png)
7. In the New Repository dialog, click **Choose** and select the folder you created.
    
    **Name** is automatically set to the folder name, but you can modify it.
    
    ![Select Choose](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_idx_new_repository_dialog.png)
8. Click **Save**.
    
    The repository for your IDX workspace is set to the new folder.
9. Close the Configure Workspace dialog, or click **Cancel**. Select this new repository and set a new target and project in [Migrate the Datapacks into Salesforce Org](https://help.salesforce.com/s/articleView?id=ind.comms_migrate_the_datapacks_into_salesforce_org_2.htm&release=264.0.0&type=5 "For the third step to deploy the Industries CPQ in LWC, migrate the Industries CPQ files. This procedure converts the resources to FlexCards and uploads them to your Salesforce org.").