---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1224571862db239d0f6757d50c753f88e2ca2d9fb0e30ba0aa0522592a1bb28f
title: Deploy Your Migrated Components to the Production Environment (Vlocity Industries Managed Packages and Custom Data Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_migrate_phase3_step3_deploy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_phase3_step3_deploy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f39c812986fd2d47337168c07995dfd226127fa822a99ad7e793582b3be7ab9
description: "Manually complete these steps to switch to the standard runtime and deploy your migrated components to the production environment using your standard deployment process:"
products:
  - Omnistudio
release: "264"
---
# Deploy Your Migrated Components to the Production Environment (Vlocity Industries Managed Packages and Custom Data Model)

Manually complete these steps to switch to the standard runtime and deploy your migrated components to the production environment using your standard deployment process:

1. Set the Omnistudio designers to use the standard data model instead of the custom data model by executing an Apex class:
    1. Log in to your migration sandbox.
    2. Click **Setup** and select **Developer Console**.
    3. Run this command, replacing `<namespace>` with your org namespace: `<namespace>.OmniStudioPostInstallClass.useStandardDataModel();`
        
        Example: `vlocity_ins.OmniStudioPostInstallClass.useStandardDataModel();`
2. Switch to Omnistudio standard runtime and standard designer:
    1. In Setup, find and select **Omnistudio Settings**.
    2. Turn off the **Managed Package Runtime** setting. After you disable the managed package runtime setting, do not re-enable it.
    3. Turn off the **Managed Package Designer** setting.
3. Deploy custom Lightning web components (LWCs): Redeploy your Flexcards and Omniscripts with a standard runtime wrapper in Omnistudio standard runtime.
    1. In Setup, find and select **Omnistudio Settings**.
    2. Turn on the **Deploy Custom Lightning Web Components in Standard Runtime** setting.
4. Deploy the migrated components to your production environment: Deploy the changes you made and tested in the testing sandbox (phase 2) to your production environment. See [Deploy Migrated Omnistudio Components to Another Environment](https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_get_done_push_migrated_objects_to_production.htm&language=en_US&type=5).