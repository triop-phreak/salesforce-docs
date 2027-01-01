---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1ef7af59da31b3d10abfb5679136814966936eede7c27d0bdb921adae6daa44
title: Calculate Fill Rates for Salesforce Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_field_classification_fill_rates.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_field_classification_fill_rates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4679215fcdca8378d7c0d6b88b0faff3a14ea71a6abd743163eb91984deeed59
description: Field fill rates help identify which fields are filled on object records and how actively and consistently they're filled. Use fill rates to prioritize high-use fields to classify and identify fields that aren't used.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Calculate Fill Rates for Salesforce Fields

Field fill rates help identify which fields are filled on object records and how actively and consistently they're filled. Use fill rates to prioritize high-use fields to classify and identify fields that aren't used.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To view Security Center Tools tab: | View Security Center Pages |
| To view and manage classification: | Manage Security Center |

1. On the Fields list, select the objects and fields whose fill rates you want to calculate.
2. Click **Calculate Fill Rates**. A message confirms that the calculation is running in the background. Refresh the page after a few minutes to see results in the Fill Rate column. An objects without any records will show "No Records" for the fill rate value for all fields on that object.