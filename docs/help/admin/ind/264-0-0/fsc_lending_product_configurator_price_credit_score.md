---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37d7b6cc893791c82cabcc0aaea8e5a7c1a036e5e31770481fd9990a395b1db5
title: Generate Pricing Based on Credit Score
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_product_configurator_price_credit_score.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_product_configurator_price_credit_score.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8275c23643d9077ea0e38acba38408e26ebe7083114d5a480163e3928614714f
description: Use the Product Configurator to show applicants customized credit score, product attributes, and generate pricing based on applicant needs.
products:
  - Financial Services
release: "264"
---
# Generate Pricing Based on Credit Score

Use the Product Configurator to show applicants customized credit score, product attributes, and generate pricing based on applicant needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Set Up Pricing Based on Credit Score](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_product_configurator_price_credit_score_setup.htm&release=264.0.0&type=5)**  
    Create a credit score attribute definition and assign it to a personal loan product classification.
- **[Turn On Price Impacting and Hidden for Credit Score Attribute](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_product_configurator_price_credit_score_price_impacting.htm&release=264.0.0&type=5)**  
    Set a credit score attribute definition to dictate the price of a product and hide the attribute from the applicants at run time. Hide the credit score attribute so that the applicant can't input a credit score value. Retrieve the applicant's credit score from the party credit profile object on the DigitalLendingProductConfigurator Omniscript.