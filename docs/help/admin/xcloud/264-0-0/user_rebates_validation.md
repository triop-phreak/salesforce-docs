---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bcec241c6565a4e13d47fa4e679d3ec9f1e2f033232792491fec2c0f96a9153
title: Rebate Configuration Checks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_rebates_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41504b808a0a8802120f1e79785b349674b460c867f7afa505ac099f5725fd5c
description: A configuration check reviews whether a rebate program is set up correctly. A check on a Program Rebate Type record identifies common issues, including missing benefits, date mismatches, payout period gaps, mapping issues, and invalid eligibility fields. The check runs before program execution to catch setup errors early and ensure accurate calculations and payouts.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Rebate Configuration Checks

A configuration check reviews whether a rebate program is set up correctly. A check on a Program Rebate Type record identifies common issues, including missing benefits, date mismatches, payout period gaps, mapping issues, and invalid eligibility fields. The check runs before program execution to catch setup errors early and ensure accurate calculations and payouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

To start the process, click **Check Rebate Configuration** in the top-right dropdown of the Program Rebate Type record.

Rebate Setup Checks    
| CHECK | WHAT IT DOES | EXAMPLE SCENARIO | FIX GUIDANCE |
| --- | --- | --- | --- |
| No matching benefit found | Checks that a Program Rebate Type Benefit exists with effective dates covering the relevant period. | No benefit record exists, or no benefit covers the transaction or payout period. | Benefits are optional and payouts can still be generated without them. Add or update a benefit if you want it to apply. If provided, effective dates should ideally cover the relevant period. |
| Benefit period and payout period mismatch | Checks that each payout period is fully within the effective dates of the assigned benefit. | A benefit fully covers one payout period but only partially covers another. | Validation flags the partially-covered payout period. Only the fully covered portion of the payout will apply. Adjust benefit dates to cover additional periods. Update the benefit dates so they fall within the rebate program’s overall date range. |
| Benefit dates outside program period | Checks that benefit dates fall within the overall Rebate Program start and end dates. | A benefit has dates earlier or later than the program’s dates. | Update the benefit dates so they fall within the rebate program’s overall date range. |
| Missing aggregate fields in writeback node (DPE) | Checks that aggregate fields used in benefit mappings are included in the writeback node. | A mapped aggregate field doesn’t exist in the writeback node of the DPE. This scenario often occurs when custom fields are added to the aggregate object but aren’t included in the DPE writeback node. | Add any missing aggregate fields to the writeback node so all fields mapped in the benefit are available for processing. |
| Missing eligibility criteria fields in DPE | Checks that eligibility criteria fields selected on the Program Rebate Type are included in all nodes of the DPE. | An eligibility field is missing in the DPE configuration. The check is specifically applied to the path from the transaction journal datasource node up to the custom node, not across the entire DPE. | Add missing eligibility fields to the data path in your DPE, ensuring they're present in all nodes from the transaction journal datasource up to the custom node. |
| DPE and Rebate Type Mismatch | Verifies that the active DPE matches the logic of the active Program Rebate Type. | The DPE linked to the active Rebate Type is different from the intended calculation logic, preventing aggregate creation. | Ensure the **Calculation Definition** field on the **Program Rebate Type** record points to the correct, activated DPE definition. |