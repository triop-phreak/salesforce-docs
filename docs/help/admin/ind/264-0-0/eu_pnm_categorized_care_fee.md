---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 576997fd5e329042b0e2f60dc13e42f117d71209f1e4793ffb61deba9da779f9
title: Categorized Care Fee Agreement Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/eu_pnm_categorized_care_fee.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.eu_pnm_categorized_care_fee.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f83beb66f5783dbbcdd1b129d4ff69e4b9646524306327c06e9c69b704741acc
description: Use these fields to define payment terms for a contract of agreement type Categorized Care Fee Agreement. This agreement type supports the Category-Based payment type in which healthcare providers are paid based on a defined negotiation for each procedure category that they work on. For example, vaccines.
products:
  - Health
release: "264"
---
# Categorized Care Fee Agreement Fields

Use these fields to define payment terms for a contract of agreement type Categorized Care Fee Agreement. This agreement type supports the Category-Based payment type in which healthcare providers are paid based on a defined negotiation for each procedure category that they work on. For example, vaccines.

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
| Procedure Category | The category of procedures covered in the Categorized Care Fee Agreement, such as Immunization. |
| Description | The description of the procedure category. |
| Line of Business | The line of business for which the agreed upon fee is applicable. |
| Pricing Information | The agreed upon fee for the procedure category. |