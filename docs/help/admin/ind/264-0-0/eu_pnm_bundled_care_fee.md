---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1d12222139d39efcfc787f827e2e7588f646cb732a9421226949121d367f9fe
title: Bundled Care Fee Agreement Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/eu_pnm_bundled_care_fee.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.eu_pnm_bundled_care_fee.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccd0e04a67c074b580bd4304279adcf7bbaa5ac5f40d6b5b6092efcc790b32dc
description: Use these fields to define payment terms for a contract of agreement type Bundled Care Fee Agreement. This agreement type supports the Bundled Payment type in which providers are paid for each procedure bundle they perform. Bundles are a group of procedures that are offered together by the provider. Bundled payment is tier-based and can have different prices depending on the services and care offered.
products:
  - Health
release: "264"
---
# Bundled Care Fee Agreement Fields

Use these fields to define payment terms for a contract of agreement type Bundled Care Fee Agreement. This agreement type supports the Bundled Payment type in which providers are paid for each procedure bundle they perform. Bundles are a group of procedures that are offered together by the provider. Bundled payment is tier-based and can have different prices depending on the services and care offered.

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
| Procedure Bundle Code | The code of the bundle that includes a set of procedures. |
| Procedure Bundle Description | The description of the procedure bundle. |
| Basic Tier Price | The basic tier price for the procedure bundle. |
| Premium Tier Price | The premium tier price for the procedure bundle. |
| Mid Tier Price | The mid tier price for the procedure bundle. |
| Procedure Bundle Item List | The list of procedures covered in the bundle. |