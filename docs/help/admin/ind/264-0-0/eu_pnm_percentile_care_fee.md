---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ffde2d2271c7653c5de1aeef451859ec31a614d5ab4af104672a1bbe6bc7d41
title: Percentile Care Fee Agreement Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/eu_pnm_percentile_care_fee.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.eu_pnm_percentile_care_fee.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a89234d07bfa799c7cc3710f59c854021b2fa9ce73ab218c783e8938947eced9
description: Use these fields to define payment terms for a contract of agreement type Percentile Care Fee Agreement. This agreement type supports the Percentile-Based payment type in which providers are paid based on the percentile range for that member. Each percentile range has a fee that is determined by factors such as the member's age.
products:
  - Health
release: "264"
---
# Percentile Care Fee Agreement Fields

Use these fields to define payment terms for a contract of agreement type Percentile Care Fee Agreement. This agreement type supports the Percentile-Based payment type in which providers are paid based on the percentile range for that member. Each percentile range has a fee that is determined by factors such as the member's age.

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
| Procedure Code | The industry standard code for the procedure, such as CPT or HCPCS. |
| Procedure Code Description | The description of the procedure code. |
| First Bracket Price | The price for the procedure if the member falls into the first percentile bracket based on the payer's determining factor. |
| Second Bracket Price | The price for the procedure if the member falls into the second percentile bracket based on the payer's determining factor. |
| Third Bracket Price | The price for the procedure if the member falls into the third percentile bracket based on the payer's determining factor. |
| Fourth Bracket Price | The price for the procedure if the member falls into the fourth percentile bracket based on the payer's determining factor. |
| Fifth Bracket Price | The price for the procedure if the member falls into the fifth percentile bracket based on the payer's determining factor. |
| Bracket Information | The description of the percentile bracket information. |
| Standard Price | The standard price for the procedure defined by the governing body. |
| Relative Value Unit | The relative value unit for the procedure. |