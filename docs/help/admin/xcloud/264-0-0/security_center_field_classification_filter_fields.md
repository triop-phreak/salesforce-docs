---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c995868509c01889c14bed8f643fdb605abc6d161735c9b5f85cbab9323b1c0
title: Filter the Fields List by Classification Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_field_classification_filter_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_field_classification_filter_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e94d82560766d15b4c3e6104236dbb7f3892b9625e744d3b8ce73cb3488f8fe
description: Filtering the Field Classification tool's Fields list by classification attributes lets you narrow the list of fields you're working with and analyze your field security posture more efficiently. Filter by object and field attributes, and adjust field fill rate calculations.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Filter the Fields List by Classification Attributes

Filtering the Field Classification tool's Fields list by classification attributes lets you narrow the list of fields you're working with and analyze your field security posture more efficiently. Filter by object and field attributes, and adjust field fill rate calculations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To view Security Center Tools tab: | View Security Center Pages |
| To view and manage classification: | Manage Security Center |

1. From the Fields list, click the filter icon to open the Advanced Filters panel. Click the pin to pin the filters panel to the page and watch the results of filter adjustments as you make them.
2. Filter the Fields list by object attributes or field attributes as needed.
    
    ![Security Center Field Classification feature with Fields list filtered. Uses Compliance Category and Filled Record Percentage filters.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_field_class_filters_detail.png)
3. If you need to, modify how the fill rate is calculated. Specify whether to include fields with object-level limitations, such as restrictions on object or field access that might affect the fill rate calculation.