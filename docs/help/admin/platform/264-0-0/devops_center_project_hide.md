---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f0685ad986c403da95e71dff448be9fdc7f3451eabf9750badf53773548330a
title: Hide a Project
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_project_hide.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_project_hide.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18010a2f7ebbd30e3cb02d53be096aa74fe1009e320ddfc137b80ddf499078d0
description: Hide a DevOps Center project so that it doesn’t show up on the Project page. The project still exists but is removed from the Projects list.
products:
  - Salesforce Platform
release: "264"
---
# Hide a Project

Hide a DevOps Center project so that it doesn’t show up on the Project page. The project still exists but is removed from the Projects list.

1. In DevOps Center, in the org URL, delete `sf_devops/DevOpsCenter.app` and replace it with `lightning/o/sf_devops__Project__c/list`.
    
    ```html
    https://MyDomainName.lightning.force.com/lightning/o/sf_devops__Project__c/list
    ```
2. From the Projects list dropdown, select **All Projects**.
    
    If the Projects list is empty and you don’t see an option to view all projects, create a Projects list view.
    
    1. From the List View Controls dropdown, select **New**.
    2. Enter the list name, such as Project List.
    3. Click **Save**.
3. In the list, click the link for the project you want to hide.
4. In the Project Details page, select **Hidden**, then click **Save**.

If you change your mind, you can unhide the project.