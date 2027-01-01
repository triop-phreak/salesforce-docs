---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12b5118d9f67ccb23aafeffcee4cd4fbf1547292c9d75853072bc43b8b9d1b62
title: Deploy New and Changed Components in Summer '26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_migrate_upgrade_summer_26_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_upgrade_summer_26_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a86c3a5559b7e8c17a0c5ac29651a5e92b48e546c784436e39b8f1035ab48e02
description: Compare changes between your target org and the Summer '26 components, then deploy the changes by using IDX Workbench.
products:
  - Media
release: "264"
---
# Deploy New and Changed Components in Summer '26

Compare changes between your target org and the Summer '26 components, then deploy the changes by using IDX Workbench.

To avoid losing important customizations that you made in Advertising Sales Management, identify and select only your intended changes.

1. Launch the IDX Workbench application, and add the IDX\_Workbench folder from your local system as a new repository.
2. Select the new repository as the source.
    
    If you're using an org that's set up with static resources, then you can set that org as the source, and migrate components from the source org to your target org.
3. Set up the org that you want to upgrade to the latest version as the target org.
4. After you select the repository in IDX Workbench, go to the repository path.
5. To show hidden files, on your Mac, press **Command + Shift + .**.
6. Move the YAML file that you downloaded earlier to the hidden .vlocity folder in the repository.
7. Go back to IDX Workbench, and click **Cancel**.
8. Click **Edit** and in Configure Workspace, select the repository.
9. In Project, select the YAML file that shows up in the list, and save your changes.
10. In the left pane of IDX Workbench, select the repository.
11. In Project, select the YAML file that shows up in the list, and save your changes.
12. In the left pane of IDX Workbench, from the filter, select **Hide Dependencies**, and then from Actions, click **Migrate**.
13. Salesforce recommends that you [enable explicit pricing](https://help.salesforce.com/s/articleView?id=ind.media_asm_about_explicit_pricing.htm&language=en_US), for optimized performance.
    
    Skip this step if you've enabled explicit pricing in an earlier release.