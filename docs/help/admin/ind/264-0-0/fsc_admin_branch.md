---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d9191cb6d40dc3e1ffeb80c678bc4ce4a40f4ac5486f8328beb8433884703dc
title: Branch Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_branch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_branch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d089fa479f258820ef21cd4e81280722d0d947b86a3639a44e217286f660f5f
description: Track branch performance and productivity with Branch Management.
products:
  - Financial Services
release: "264"
---
# Branch Management

Track branch performance and productivity with Branch Management.

The Branch Management data model, console app, and Record Association Builder enable branch managers and admins to track the work output of branches, employees, and customer segments. Branch Management works with existing Financial Services Cloud features, and prepares an organization for relationship marketing at the branch level.

The Branch Management data model lets you define your branch structure and employee and partner assignments so you can track activities and performance by branch.

![Simplified data model diagram for Branch Management](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/branch_management/fsc_branch_data_model1.png)

Branch Unit is the central object in the branch management data model. Branch unit records store basic information such as the branch’s name, its parent branch, and its branch manager. Capture more branch information by relating objects like Location and Operating Hours.

The Banker object represents a user or contact who can fill a banker role for one or more branches. Banker is a Branch Unit Business Member type that’s predefined for the banking industry.

Use the Branch Unit Related Record to track data about the records that are created at your branch. For example, identify the branch and user that created the record and the association criteria that triggered the record creation.

Attribute customers and other records to specific branches using the Branch Unit Customer and Branch Unit Related Record objects.

Branch managers can align branch hierarchies with service territories and account hierarchies as needed. Optionally link branches and associated records to the key Service Cloud objects (Service Territory, Service Territory Member, and Service Resource) that power Lightning Scheduler and Salesforce Field Service.

![Simplified data model diagram for Branch Management](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/branch_management/fsc_branch_data_model2.png)

## Explore and Learn

Watch this video to understand how Branch Management works for Financial Services Cloud.

If you aren’t able to watch the view in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/play_btn.png)Branch Management in Financial Services](https://salesforce.vidyard.com/watch/nS2V4v4ncnToFL9p45mR8b).

- **[Configure Branch Management in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_branch_configure.htm&release=264.0.0&type=5)**  
    Configure your org to get the most from Branch Management features.
- **[Work with Branch Management](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_branch_work_with.htm&release=264.0.0&type=5)**  
    The Branch Console app provides quick access to branch management tools. Branch managers or admin users define branch units and hierarchies, and enable bankers and other business members for assignment to specific branches. Bankers and other users select the branch they’re currently assigned to so that leads and accounts are associated with the correct branch.
- **[Considerations and Limitations for Branch Management](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_branch_considerations.htm&release=264.0.0&type=5)**  
    Here are some things to keep in mind as you implement Branch Management features.