---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0456610b41b83badec40a859c06d14840b072b6635a9eebd470b2480c30bd69
title: "List Views in Quip: Supported Objects and Lists"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_list_view_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_list_view_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f36e7c9a858bd861110061cc00839ce8412167fd9fb08299e12f7b6d1ab5d3c
description: To add live list views to your documents, check which objects, values, and fields are supported for your Salesforce org.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# List Views in Quip: Supported Objects and Lists

To add live list views to your documents, check which objects, values, and fields are supported for your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr></tbody></table>

## Object Types

The Salesforce List live app uses the Salesforce User Interface API to determine which objects are supported. Objects that are not supported in the UI API are grayed out in the Salesforce List live app.

## Picklist Values

To see the filtered set of picklist values for a list view, the viewing user must be logged in to the same Salesforce org as the list. Users logged in to a different org than the list view see an unfiltered set of picklist values.

## List Fields

List view fields are based on the layout of the list view owner. Users with different layouts in Salesforce than the list view owner see the fields that the list view owner has access to. If [Mirrored Salesforce Permissions](https://help.salesforce.com/s/articleView?id=xcloud.quip_mirrored_perms_considerations.htm&release=264.0.0&type=5 "When enabling Mirrored Salesforce Permissions in Quip, keep these considerations in mind.") are enabled, users see only the data that they have access to in Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_note.png)

Note Owner refers to the user who the list view is based on.

- The owner of a list view added manually to a document is the user who added it.
- The owner of a list view added by copying a template is the user who copied it.
- The owner of a list view added using Process or Flow Builder is the first user to open the document.