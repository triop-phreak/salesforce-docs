---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e82e4b8cbebd0cfb6a3ed881d4f221b1b1dceef511f0bbb21b3db22857070a3f
title: Open a Work Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_work_item_open.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_open.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acfa51f25a8ca46ae293c8e6aeafae97ec9a12aa6f430fae7c2d721fc7e226d2
description: When you open a project for the first time, it's likely to contain several work items that your release manager created when configuring DevOps Center. You and other team members can create additional work items as the project progresses.
products:
  - Salesforce Platform
release: "264"
---
# Open a Work Item

When you open a project for the first time, it's likely to contain several work items that your release manager created when configuring DevOps Center. You and other team members can create additional work items as the project progresses.

1. From the Projects page, click the name of the project you’re working on.
    
    The project opens to its All Work Items page. Look for any work items assigned to you.
    
    ![All Work Items list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/work-item-all.png)
2. Click the work item ID to open it.
    
    - If you’re currently logged in to the source control system, DevOps Center opens the work item.
    - If you’re not currently logged in to the source control system, log in and authorize access to DevOps Center.
    
    If the authorization is successful, you’re returned to the work item. DevOps Center can make changes on your behalf in the source control repository.
3. Select how you’re going to work.
    - [Work in a Connected Dev Environment](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_connected_environment.htm&release=264.0.0&type=5 "When you choose to work in a connected development environment, you perform much of your development and configuration tasks directly in a Developer or Developer Pro sandbox with source tracking enabled. We also support scratch orgs, which have source tracking enabled by default.")
    - [Work Outside of DevOps Center (Managed Package)](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_work_unconnected.htm&release=264.0.0&type=5 "After a work item is created, you can choose to do your development work entirely outside DevOps Center (without connecting to a development environment). After changes are merged in the source control system, the promotion is completed in DevOps Center or by using Salesforce CLI.")