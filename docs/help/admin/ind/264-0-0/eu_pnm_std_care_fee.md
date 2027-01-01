---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e774c14d4733464388874b5f2f4128de99aa7bd15c0f00ef5eeb3e3191522966
title: Standard Care Fee Agreement Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/eu_pnm_std_care_fee.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.eu_pnm_std_care_fee.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b99f7b899af7bb6a8b20a7c67dc1cf143576a9504b11314088af5c743153ba5
description: Use these fields to define payment terms for a contract of agreement type Standard Care Fee Agreement. This agreement type supports the Fee for Service payment type in which healthcare providers are paid a negotiated amount for each service they perform. For example, patient visits. Fees are based on the comprehensive fee schedule definition set up by CMS (Centers for Medicare and Medicaid Services).
products:
  - Health
release: "264"
---
# Standard Care Fee Agreement Fields

Use these fields to define payment terms for a contract of agreement type Standard Care Fee Agreement. This agreement type supports the Fee for Service payment type in which healthcare providers are paid a negotiated amount for each service they perform. For example, patient visits. Fees are based on the comprehensive fee schedule definition set up by CMS (Centers for Medicare and Medicaid Services).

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
| Procedure Code Description | A description of the procedure code. |
| Non-Facility Price | The fees when the procedure is performed in a non-facility location, such as the physician's office. This amount is determined by the fee schedule definition that’s associated with this payment agreement record. |
| Facility Price | The fees when the procedure is performed in a facility location, such as a hospital or Ambulatory Surgical Center (ASC). This amount is determined by the fee schedule definition that’s associated with this payment agreement record. |