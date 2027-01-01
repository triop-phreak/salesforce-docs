---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07108598cb793ac24b92cb3df6c09f68d8ffa6c1f9235719221ebfc24b39c84b
title: Classify Object Fields by Security Level, Compliance, and Other Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_field_classification_classify_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_field_classification_classify_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74f636977e4f268ebde050bf65d3c0e6ba6266e67188445d209af76cec2034e9
description: Select objects whose fields you want to classify according to predefined attributes, such as sensitivity level, compliance category, and field usage. Classify fields individually or in bulk.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Classify Object Fields by Security Level, Compliance, and Other Attributes

Select objects whose fields you want to classify according to predefined attributes, such as sensitivity level, compliance category, and field usage. Classify fields individually or in bulk.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To view Security Center Tools tab: | View Security Center Pages |
| To view and manage classification: | Manage Security Center |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note We run a scheduled, one-time job to populate the lists of objects and their fields. It can take up to 24 hours after the job is run for objects and fields to appear.

1. Make sure your sensitivity and compliance picklist values are configured for your org. Go to Setup and enter Data Classification Settings in the Search field.
2. On the Fields list, select the objects whose fields you want to classify.
3. Select the fields you want to classify. If you select multiple fields, you must classify them all the same way.
4. Click **Update Selected Fields** and select sensitivity level, compliance category, data owner, and field usage as needed.
5. Click **Review Changes**, then confirm your classifications or edit them.
    
    Changes appear on the Fields list. If you classify a large number of fields, the job may take a while. Fields being classified aren't available for further classification until the job is complete.