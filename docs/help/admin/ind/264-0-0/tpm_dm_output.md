---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f10018da7fae3d2c8692f3eba7b8ff091c971fc52d7f6ba3dd18c79a1fa473f8
title: Output Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_dm_output.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_dm_output.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 293700e0dbd118a799dd91b1c0d745e2157b73e4eadb49b8e3aa5c4b7b833e23
description: The outputs of the accrual engine use these data lake object (DLO) and fields of this layer to show the calculated accrual values.
products:
  - Consumer Goods
release: "264"
---
# Output Layer

The outputs of the accrual engine use these data lake object (DLO) and fields of this layer to show the calculated accrual values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade Promotion
              Management, Data Cloud, and CRM Analytics are enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

## DLO: accrualoutput\_\_dll

The primary output object from the accruals engine containing the calculated accrual values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">ID</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Id__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Unique ID for the accrual output record.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">457605e0-526a-460f-acbb-a230039f5824</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">accrualoutputmeta</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">accrualoutputmeta__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Reference to the accrualoutputmeta ID for the output.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">457605e0-526a-460f-acbb-a230039f5824</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">accrualrule</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">accrualrule__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Reference to the accrualrule that generated the output.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">9ec5bc22-7041-4b9a-9428-25d1e07f195a</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">accrualinput</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">accrualinput__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Reference to the accrualinput that generated the output. Format:
              input_id/YYYY/M/D.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">7ee5bbcb-546b-42f9-9d72-50d10c51d283/2025/9/5</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Account</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Account__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Account ID for the output.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">001Ws00004LVgxhIAD</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Product__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Product ID for this output.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">01tTC000000EViHYAW</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Source1</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Source1__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Source1 ID for this output.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">a2YNW0000004Dwm2AE</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Source2</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Source2__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Source2 ID for this output.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">a38TC0000001WlpYAE</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Anchor1</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Anchor1__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Generic anchor for the output.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Anchor2</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Anchor2__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Generic anchor for the output.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Anchor3</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Anchor3__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Generic anchor for the output.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">-</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reason</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Reason__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Reason for generating the output. Possible values:</p><a name="tpm_dm_output__ul_y5h_3kk_h3c"><!-- --></a>
              <ul id="tpm_dm_output__ul_y5h_3kk_h3c">
                <li>Accrual: Accrual record that’s generated for the first time.</li>

                <li>ChangedInput: Accrual record generated after a change in an accrual
                  input.</li>

                <li>ChangedRuleValue: Accrual record generated after a change in rule value.</li>

                <li>ChangedRuleTimeRange: Accrual record generated after a change in the time
                  range of the rule.</li>

                <li>ChangedRuleValueAndTimeRange: Accrual record generated after a change in both
                  rule value and rule time range.</li>

                <li>RuleCancellation: Accrual record generated after rule deletion.</li>

                <li>TierChange: Accrual record generated after a change in tier.</li>

                <li>TierValueChange: Accrual record generated after a change in tier value.</li>

                <li>TierRangeChange: Accrual record generated after a change in tier
                  boundaries.</li>

                <li>TierValueAndRangeChange: Accrual record generated after both a change in tier
                  value and boundaries.</li>

              </ul>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ChangedRuleValueAndTimeRange</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Status</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Status__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The status of the rule. The value updates retroactively when rule status
              changes.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Committed</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Value</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Value__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Number</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The accrued amount for the output.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">40</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Active</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Active__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Boolean</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the output is currently active or has been
              superseded.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">true</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">CreatedDateTime</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">CreatedDateTime__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">DateTime</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Timestamp when this output record was created.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">2025-09-05T08:00:00.000Z</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">EffectiveDate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">EffectiveDate__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Date</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The date the accrual output is effective.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">2025-09-05</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">InputDate</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">InputDate__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Date</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The date on which the inputs that are provided and the output is
              generated.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">2025-09-05</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">InputFinancialPeriod</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">InputFinancialPeriod__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The ID of the financial period of the input.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">2025_09</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">InputFinancialYear</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">InputFinancialYear__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The ID of the financial year for the inputs.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">2025</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">FinancialPeriod</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">FinancialPeriod__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The ID of the financial period for the output.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">2025_09</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">FinancialYear</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">FinancialYear__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The ID of the financial year for the output.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">2025</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">UsageTag</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">UsageTag__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Use case identifier. Records with different UsageTag don't interact with each
              other.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">TPMAccrual_0001</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">SfdcOrganizationId</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">SfdcOrganizationId__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Organization ID.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">00DTC000004e31h</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Code</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Code__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Code of the accrualoutputmeta that the output references.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ACCR</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">accrualtier</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">accrualtier__c</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Text</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Reference to the accrualtier.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">1ded1695-4eec-464c-a667-236fbcd569fe</td>

          </tr>
        </tbody>
      </table>