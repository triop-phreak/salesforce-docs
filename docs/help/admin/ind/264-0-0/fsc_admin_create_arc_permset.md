---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e35d3109c625cef37a4ef0cd060854303796402e41a5fc3a7fe7d2432ea289b9
title: Create an Actionable Relationship Center Permission Set in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_arc_permset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_arc_permset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1b18d22445a9401c23fdfbc708c458ca475f24723ccef1ea8a7bdc2bf1811a7
description: Allow users to create and view ARC Graphs.
products:
  - Financial Services
release: "264"
---
# Create an Actionable Relationship Center Permission Set in Financial Services Cloud

Allow users to create and view ARC Graphs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note A user’s level of access to objects and records in your Salesforce org represents their level of access to cards and actions on a graph. For example, if a user has read access to Opportunities object, they can only view opportunity records on a graph, regardless of the actions on the node.

1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**.
2. Click **Clone** next to the Financial Services Cloud Extension permission set.
3. Enter label, such as FSC with ARC.
4. Clear the API name field and then press Tab to continue to the next field, so that the API name auto-populates.
5. Optionally, edit the Description field.
6. Save your changes.
7. In the Permission Sets list, click the name of the newly created permission set.
8. Click the **System Permissions** link.
9. Click **Edit**.
10. Select the **Access Actionable Relationship Center** permission set.
11. Save your changes.