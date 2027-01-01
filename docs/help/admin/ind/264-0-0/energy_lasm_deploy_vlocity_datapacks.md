---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 264824524f62131e18a9e9073134c317887e9da484b4b5c2bf37f8b45ed2487a
title: Deploy Vlocity Datapacks for Large Account Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_lasm_deploy_vlocity_datapacks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_lasm_deploy_vlocity_datapacks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a777c8f5df13aa10c8f7b2368e84bf609e6ecfebaeb8f8231a7ab44f743468a8
description: After you download the Large Account Sales Management Vlocity datapacks, migrate them to your Salesforce org.
products:
  - Energy and Utilities
release: "264"
---
# Deploy Vlocity Datapacks for Large Account Sales Management

After you download the Large Account Sales Management Vlocity datapacks, migrate them to your Salesforce org.

Before You Begin

Deploy EPC datapacks and set up Industries Configure Price Quote (CPQ) before you deploy Vlocity or Salesforce datapacks.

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