---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae0bcff59dcc1bedf8218e8a4c117c974b759c78d5467597ebc44dcd84539146
title: Add Any Metadata Component Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_work_item_add_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_add_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a078e70953b7cc7d817f861911ae101e267e58338922fa4532c9729beb39cc39
description: A key benefit of DevOps Center is that we track changes for you. However, for those times when you require flexibility to include more metadata than what was pulled automatically, you can select and commit additional metadata source files, not just the ones that DevOps Center determines have changed.
products:
  - Salesforce Platform
release: "264"
---
# Add Any Metadata Component Manually

A key benefit of DevOps Center is that we track changes for you. However, for those times when you require flexibility to include more metadata than what was pulled automatically, you can select and commit additional metadata source files, not just the ones that DevOps Center determines have changed.

Some use cases include:

- Source tracking fails to identify that a file has changed.
- Your development environment is shared, and another teammate has already committed a file that you want to also include in your work item commit. If the component hasn’t changed since the other teammate committed it, it doesn’t appear in your changes list automatically.
- You want to commit files that were changed before source tracking was enabled in the development environment.

If you manually add a component that’s already in the Changes list, the Operation type continues to reflect the original Operation type (CHANGE or ADD).

1. On the Work Item Changes tab, click **Add Components Manually**.
2. Select a component type from the list.
3. (Optional) Narrow the results by entering alphanumeric characters in the file name field, or selecting who last modified the component from the menu.
4. Select which components to add.
    
    ![Add Component dialog with two files selected to add manually.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/work-item-add-components.png)
5. Click **Add**.
    
    After it’s added, the component appears in the Changes list with an Operation type of MANUAL.