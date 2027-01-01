---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0de68c581b9d0a0ad334b9c017fe42499f486fb377291eab29933b91858043e1
title: Considerations for Using Workspace in Sales Cloud Everywhere
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sf_chrome_extension_workspace_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sf_chrome_extension_workspace_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e539f0f610ba5b9add88c05de52eb389fd705940e8a2327b4aa914f081405a84
description: See what considerations to know when working in Workspace, part of the Salesforce Chrome extension.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Using Workspace in Sales Cloud Everywhere

See what considerations to know when working in Workspace, part of the Salesforce Chrome extension.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud</td></tr></tbody></table>

These entities are supported:

- Account
- Contact
- Lead
- Opportunity
- Case
- Contract
- Quote

All custom entities are supported.

Supported field types include:

- String
- Phone
- Email
- Url
- Boolean
- Currency
- Int
- Double
- Percent
- Date
- DateTime
- Reference
- Picklist
- MultiPicklist
- TextArea

Up to 2,000 records can be displayed. The default sort column and sort order, and the choice to show records that you own or also records you have access to, affects which records are retrieved from the database.

Filtering, sorting, and querying in Workspace is done on the returned records only.

When you delete the last Workspace, the default Workspaces reappear.

Changes are saved when you navigate away from the field.

There’s no horizontal scrolling.

There’s no text wrapping.

A user can have up to 10 individual workspaces, including the four default workspaces. The default workspaces can be edited and deleted.

Person account data isn’t available.

In a workspace, the polymorphic field OwnerId supports user identity records only.