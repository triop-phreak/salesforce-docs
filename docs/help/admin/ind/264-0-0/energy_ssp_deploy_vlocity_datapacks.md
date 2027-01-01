---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 517aac8293a95e271ac618de7921aff8c0a0f91cf1044e9fe36050c2308d1245
title: Deploy Vlocity Datapacks for Utility Self Serve Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_ssp_deploy_vlocity_datapacks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_ssp_deploy_vlocity_datapacks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bf6df1987a79175285ea2839fdf63b091f2dbea896673d1a4183433cf9d22f7
description: After you download the Utility Self Serve Portal Vlocity datapacks, migrate them to your Salesforce org.
products:
  - Energy and Utilities
release: "264"
---
# Deploy Vlocity Datapacks for Utility Self Serve Portal

After you download the Utility Self Serve Portal Vlocity datapacks, migrate them to your Salesforce org.

Before you begin:

Be sure that you have configured your IDX Workbench environment. See [IDX Workbench Configuration for Deployment](https://help.salesforce.com/s/articleView?id=xcloud.os_idx_workbench_configuration_for_deployment.htm&type=5&language=en_US).

1. Create folders and extract the Vlocity datapack.
    1. Create a folder on your system named IDX Workbench.
    2. Inside the IDX Workbench folder, create a folder named vlocity and a folder named .vlocity.
    3. Extract the static resources datapack file in the **vlocity** folder.
    4. From the extracted content in the **vlocity** folder, move the .yaml project file to the **.vlocity** folder.
2. Open IDX Workbench.
3. Select components to migrate.
    1. In the Configure Workspace window, from the Source list, select your repository.
    2. From the Target list, select the target org where you want to deploy the components.
    3. From the Project list, select the project for your app.
    4. Click **Save**, then click **Save** again on the Configure Workspace window.
        
        The components to be migrated are loaded on the left panel.
4. To migrate the components, click **Actions** | **Migrate**.
    
    If the migration fails to move some components, select the ones that failed, then click **Migrate** again.