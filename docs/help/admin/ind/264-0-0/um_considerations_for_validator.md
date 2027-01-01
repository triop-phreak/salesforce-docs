---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f36a9f670694a36e3e548802a8e3a18dae5c38dcadb44f1dcf0ebb27b8ab5a55
title: Usage Product Validator Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_considerations_for_validator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_considerations_for_validator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f95914231271586c5889934e9715812db7455803b649502c04f068211cb20e3
description: The validator checks only the records that are effective and active. Before you use this feature, understand the validation rules, warning thresholds, and the different types of logic that the validator applies.
products:
  - Revenue Cloud
release: "264"
---
# Usage Product Validator Considerations

The validator checks only the records that are effective and active. Before you use this feature, understand the validation rules, warning thresholds, and the different types of logic that the validator applies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

- The effectivity validation between the product usage resource and the rate card entry begins from the start date of the product usage resource.
- If the time difference between these pairs of records is greater than 12 hours, the validator shows a warning.
    - Two consecutive product usage resource records for the same usage resource.
    - Two consecutive rate card entry records associated with a single product usage resource.
    - Start date of the product usage resource and the start date of the first associated rate card entry.
    - End date of the product usage resource and the end date of the last associated rate card entry. The validator checks for this gap only if the product usage resource has a defined end date.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If the usage model type of your product is changed after all the associated objects are created, manually check and update the associated objects before running the validator. If the associated objects aren’t verified, the validator can produce incorrect results.