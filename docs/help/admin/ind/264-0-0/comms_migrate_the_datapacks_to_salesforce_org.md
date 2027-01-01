---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd961680655d051bdd14be7d06b9557dc4c998c69a17505a5f177f278ba42514
title: Migrate the DataPacks to Salesforce Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_migrate_the_datapacks_to_salesforce_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_migrate_the_datapacks_to_salesforce_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48c481901252c0e05f42e97517f41b848eaf645e19f23ded0aef15739f6282e3
description: Migrate the Industries CPQ DataPacks by using IDX Workbench.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Migrate the DataPacks to Salesforce Org

Migrate the Industries CPQ DataPacks by using IDX Workbench.

1. To edit or to configure the IDX workspace, click the configure icon in IDX
2. On the Configure Workspace window, in Repository, select **New Repository.**
3. Click **Choose** and select the IDX Workspace (Repository) folder.
    
    The Name field is automatically set to the folder name but you can modify it.
4. Save your changes
5. Select your repository folder as the source.
6. Under Target, click **New Environment** and log in to your Salesforce org.
7. Under Project, click **New Project**.
8. Enter a project name, and select **Vlocity Types: All** and **Salesforce Types: All**.
    
    To select all DataPacks, click **Select all items**.
9. Click **Fetch DataPacks**.
10. Click **Select All** and move to the Selected DataPacks section.
11. Save your changes. Fetching DataPacks can take a few minutes.
12. Select **All changed items** and click **Migrate with Dependencies**.