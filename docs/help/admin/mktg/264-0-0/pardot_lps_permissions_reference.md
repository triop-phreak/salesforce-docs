---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2310eaaeafae40074c16b6681053de56c50e61f8df532be46a78f7ad8fcf656
title: Enhanced Landing Page Experience Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_lps_permissions_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_lps_permissions_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10835eec1416b9ed4d1c1e4fd8d7517a146863be407e9189ddfb87a8a60002eb
description: Various permissions are necessary to set up, create, and publish landing pages in the enhanced landing page experience.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Enhanced Landing Page Experience Permissions

Various permissions are necessary to set up, create, and publish landing pages in the enhanced landing page experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span> with Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Permission Sets and User Roles

The ability to view the Landing Page object is included in the Account Engagement User, Sales Cloud User, Service Cloud User, and CRM User permission sets.

An admin can create the Create Account Engagement Content permission set on the Content Setup page of Marketing Setup. The permission set includes access to the drag-and-drop builders for email and landing pages and to Salesforce CMS via the Digital Experiences app. Users can also manage email content records and activate email content for use in Engagement Studio.

To publish or unpublish a landing page, users must also have a Marketing user role in Account Engagement, or the individual permissions indicated in the table.

## Individual Permissions

    
| Permission Name | Location | Type | Description | Configuration |
| --- | --- | --- | --- | --- |
| Access Drag and Drop Content Builder | Salesforce Setup | System Permissions | Provides access to the enhanced email and landing page builders in Account Engagement Lightning App | On |
| Create CMS Workspaces and Channels | Salesforce Setup | System Permissions | Allows non-admin users to create channels and workspaces in Salesforce CMS | Optional |
| Salesforce CMS (standard\_\_SalesforceCMS) | Salesforce Setup | App Assignments | Provides access to Salesforce CMS | On |
| CMS Channels | Salesforce Setup | Object Settings | Makes the CMS Channels tab available for selection in Account Engagement Lightning App | Available, Visible |
| CMS Workspaces | Salesforce Setup | Object Settings | Makes the CMS Workspaces tab available for selection in Account Engagement Lightning App | Available, Visible |
| Landing Pages | Account Engagement Settings, User Roles | Marketing tab | Provides access to Account Engagement landing page records | View, Create, Delete |
| Campaigns | Account Engagement Settings, User Roles | Marketing tab | Provides access to Account Engagement campaigns | View |
| Forms | Account Engagement Settings, User Roles | Marketing tab | Provides access to Account Engagement forms | View |

#### See Also

- [Limit Access with Folder Permissions](https://help.salesforce.com/s/articleView?id=mktg.pardot_content_folder_set_permission.htm&release=264.0.0&type=5 "To protect your content in folders, assign access to specific user groups with permissions. Before you apply folder permissions, make sure that you’ve created user groups and organized your content in folders.")