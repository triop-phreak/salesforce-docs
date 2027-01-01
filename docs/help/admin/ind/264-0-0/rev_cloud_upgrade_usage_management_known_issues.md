---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ab12e9db15f576c5f8cb45702cdf42b83c98f867cb745efb71bcb70df62de90
title: Usage Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_usage_management_known_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_usage_management_known_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e6489e25af59e5138046bb732c95a3b09453972ba4dccda1cf297a8b0b1d74b
description: If you set up Usage Management in Winter '27, understand these limitations and workaround, where applicable, to ensure a successful implementation.
products:
  - Revenue Cloud
release: "264"
---
# Usage Management

If you set up Usage Management in Winter '27, understand these limitations and workaround, where applicable, to ensure a successful implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

## Retrieve Net Unit Rates for Ratable Summary Batch Job Failure

After your Salesforce org upgrades to Winter '27, a known issue affects the Retrieve Net Unit Rates for Ratable Summary batch job. The batch job can fail with an error stating that context tags couldn't be updated with the expression set's output.

This issue occurs because the system doesn't build the attribute lookup it needs when processing multiple records together. As a result, the batch job fails even though the same operation succeeds when run for a single record.

To work around this issue, clear the context runtime cache by calling the following API with the context ID for the rating context definition:

`/services/data/v68.0/connect/context-artifacts/evict?contextDefinitionIdOrName={contextDefinitionId}`

This workaround has shown mixed results and doesn't reliably resolve the issue in all cases.