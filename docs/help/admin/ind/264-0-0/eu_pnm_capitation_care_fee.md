---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 236cd07455f956f25680206396b1c92d3d415a204a9eb96895ee583af67993ed
title: Capitation Care Fee Agreement Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/eu_pnm_capitation_care_fee.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.eu_pnm_capitation_care_fee.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72c707aa84c1f07a8197a5c1e6cbea1480af1ab62531a62cf9fcc36dc5715f2f
description: Use these fields to define payment terms for a contract of agreement type Capitation Care Fee Agreement. This agreement type supports the Capitated Payment type in which providers are paid a fixed amount for each member every month for a fixed set of services. As part of the program, the payer can also decide to withhold some amount and pay it later as a bonus amount based on the performance.
products:
  - Health
release: "264"
---
# Capitation Care Fee Agreement Fields

Use these fields to define payment terms for a contract of agreement type Capitation Care Fee Agreement. This agreement type supports the Capitated Payment type in which providers are paid a fixed amount for each member every month for a fixed set of services. As part of the program, the payer can also decide to withhold some amount and pay it later as a bonus amount based on the performance.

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
| Monthly Fee | The fee, agreed upon by the provider and payer, for each member per month. |
| Monthly Withheld Percentage | The percentage of the monthly fee that's withheld by the payer and shared later with the provider based on performance. |
| Monthly Balance Fee | The balance fee for each member after the monthly withheld fee. |
| Member Age Range Lower Limit | The lower age limit of the enrolled member for the capitation care fee agreement. |
| Member Age Range Upper Limit | The upper age limit of the enrolled member for the capitation care fee agreement. |