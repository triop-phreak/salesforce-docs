---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b86bd9a26deafc969f120857f180841715a9fb8edd82dae2c72a02192144334d
title: Import TMFOpenAPI Static Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/import_datapacks.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/import_datapacks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f17e4d31b743a6d7cc806fac6e057c9c4b8d79b146cb813cf2f4d3d2d2ee7bfd
products:
  - Communications
---
# Import TMFOpenAPI Static Resources

If you are using Salesforce API version 58.0 and later, Industry API are available as static resources. Import the Industry API components to your Salesforce org using the IDX Workbench. Perform these steps:

## Install IDX Workbench

You must first install and configure IDX Workbench to create a new repository. See [Install IDX Workbench](https://help.salesforce.com/s/articleView?id=ind.comms_install_idx_workbench_2.htm&type=5).

## Copy Datapacks to Migrate

1. From Setup, in the Quick Find box, enter Static Resources, and then select **Static Resources**.
2. Select **TMFOpenAPIs** and click **View file**. The static resource is downloaded to your local machine.
3. Extract the downloaded zip file.

**important:** These APIs need static resources.

- TMF 620 v4
- TMF 621 v4
- TMF 622 v4
- TMG 629 v4
- TMF 648 v4
- TMF 637 v4

## Migrate Datapacks to Salesforce Org

1. Under Repository, click **New Repository**.
2. In the New Repository dialog, click **Choose** and select a corresponding folder you created.
3. **Name** is automatically set to the folder name, but you can modify it.
4. Click **Save**.
5. Under **Source**, select the repository name.
6. From the **Target** list, select the Salesforce org where you want to push the datapacks.
7. From the **Project** list, click **New Project**.
8. Enter a project name, and select **Vlocity Types: All** and **Salesforce Types: All**.
9. Click **Fetch Datapacks**.
10. Select all the datapacks and move them to the Selected Datapacks list.
11. Click **Save**.
12. Click **Save** again.
13. Select all the components and click **Migrate**.
