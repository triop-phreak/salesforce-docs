---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1326528182e296c207be9a79a169ded9d98eb2eab487d3502c2cd13651a772d8
title: Preventive Care Agreement Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/eu_pnm_preventive_care_fee.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.eu_pnm_preventive_care_fee.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f2b876ce8f988425e1c729a989f1a42d54e20f0db5055cc4a5dcda4c4205a2e
description: Use these fields to define payment terms for a contract of agreement type Preventive Care Agreement. This agreement type supports the Preventive Care payment type in which providers are paid a bonus amount when they reach an agreed upon target. Targets can include achievements such as reducing admission or readmission rates to a certain percentage.
products:
  - Health
release: "264"
---
# Preventive Care Agreement Fields

Use these fields to define payment terms for a contract of agreement type Preventive Care Agreement. This agreement type supports the Preventive Care payment type in which providers are paid a bonus amount when they reach an agreed upon target. Targets can include achievements such as reducing admission or readmission rates to a certain percentage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

| Field | Description |
| --- | --- |
| Contract Payment Agreement | The related contract payment agreement record. |
| Bonus Measure Type | The measure type used to define the bonus payout. For example, Preventive Readmission Rate or Preventive Admission Rate. |
| Bonus Measure Description | The description of the bonus measure type. |
| Current Measure Percent | The current percentage of the specified measure. |
| Target Measure Percent | The expected percentage of the specified measure. |
| Bonus Payout | The bonus paid on reaching the target measure percentage. |
| Additional Information | Additional information on the bonus payout and target expectation. |