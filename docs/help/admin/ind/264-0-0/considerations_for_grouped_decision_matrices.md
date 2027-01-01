---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1d625afe435f3204cad9ad30aa79ccd99b1e91b4d88a2c037f5bed83e38656b
title: Considerations for Grouped Decision Matrix Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/considerations_for_grouped_decision_matrices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.considerations_for_grouped_decision_matrices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9e14cf1cd9af89caafcdbfc93052fd79fa8d7dd90180fd5d816029544feb820
description: For effective creation and management of grouped decision matrix versions, ensure that versions meet the specified criteria.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations for Grouped Decision Matrix Versions

For effective creation and management of grouped decision matrix versions, ensure that versions meet the specified criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

- Ensure that the name of a decision matrix and a decision matrix version starts with a letter and doesn't exceed 75 characters, including spaces. Don't start names with numbers and special characters.
- Ensure that input and output column headers of grouped matrix versions are the same. If a group requires additional columns, create separate matrices.
- Ensure that numeric or alphabetic ranges of inputs are the same.
- Only two levels of keys are required.
- The group key and sub group key aren't ranges. The group key value and sub group key value are usually text inputs, such as jurisdiction codes or product codes.