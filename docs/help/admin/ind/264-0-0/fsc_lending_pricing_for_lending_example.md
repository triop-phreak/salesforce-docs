---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eacdbb91e094ca9559c674e4a13ad9516af0731cd2c20fab05dc01d0afc42e8b
title: Use Case Example Pricing for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_pricing_for_lending_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_for_lending_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59b4334eb833c3fdb3df901c780059e191bf00578fe08e5d1efadc344969f355
description: Learn how to generate loan offers for borrowers and apply price discounts to products. This includes reviewing a customer scenario for a personal loan application and understanding the setup process.
products:
  - Financial Services
release: "264"
---
# Use Case Example Pricing for Digital Origination for Lending

Learn how to generate loan offers for borrowers and apply price discounts to products. This includes reviewing a customer scenario for a personal loan application and understanding the setup process.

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

A lending institution wants to present borrowers with personalized loan offers where the interest rate reflects their creditworthiness. Rather than quoting a single fixed rate, the institution adjusts the base rate of the personal loan product up or down based on the applicant’s credit score. For example, when the applicant’s credit score is between 701 and 800, the list rate is adjusted by 10%. This gives borrowers a transparent, real-time offer while protecting the institution from underpricing risk.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_example.png)

Example

The institution stores a base interest rate for the personal loan product in a product list rate record. A Rate Adjustment By Credit Score custom object defines how the list rate changes across credit score tiers — for instance, when the applicant’s credit score is between 701 and 800, the list rate of the personal loan product is adjusted by 10%.

A product list rate decision table determines the list rate percentage based on the product ID, and a credit score based adjustment decision table determines the tier type and tier value based on the product ID. Both decision tables are added to the NGPDefaultRecipe pricing recipe so the pricing procedure can calculate the final adjusted rate.

A credit score attribute definition is assigned to the personal loan product classification. The credit score attribute can be hidden so that an applicant can’t input a credit score value. Instead, the applicant’s credit score is retrieved from the party credit profile object on the DigitalLendingProductConfigurator Omniscript.

## Next Steps

To build this example, complete the tasks under Pricing for Digital Lending in the Table of Contents.