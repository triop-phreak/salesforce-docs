---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 931d665d5451a3db850046762414173b8f7efb7ed336d6390f56d7dc9b3f46d3
title: Use Case Example Catalogs and Products for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_catalogs_products_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d030ea32c1327e3b4d25da1db2053a6a9b35712bd96a2c5f3ba96415e60c5b09
description: To understand how products and catalogs are created and managed for Digital Origination for Lending, review the scenario of a customer applying for a personal loan, and then learn how to set it up.
products:
  - Financial Services
release: "264"
---
# Use Case Example Catalogs and Products for Digital Origination for Lending

To understand how products and catalogs are created and managed for Digital Origination for Lending, review the scenario of a customer applying for a personal loan, and then learn how to set it up.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

A lending institution offers several loan types, including auto loan, house loan, and personal loan. A borrower wants to find and apply for a personal loan with a repayment term of 36 months. The institution needs its product offerings organized so borrowers can quickly locate the right product and select the terms that fit their needs.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_example.png)

Example

The institution stores its lending products in a product catalog for Digital Lending. Within that catalog, products are organized into categories and subcategories so borrowers can browse from broad product types down to specific offerings like the personal loan. The personal loan product has attributes assigned to it, such as a picklist attribute that shows the loan term of 12 Months, 24 Months, and 36 Months. A borrower selects the 36-month term.

Because the institution plans to offer additional personal loan products in the future, it also defines a personal loan product classification. The classification contains a collection of attributes that describe the general properties of the personal loan product, so new products can be defined quickly and consistently.

## Next Steps

To build this example, complete the tasks under Create Catalogs and Products for Digital Origination for Lending in the Table of Contents.