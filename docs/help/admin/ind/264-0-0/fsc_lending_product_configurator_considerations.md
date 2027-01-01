---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42a0726398f5189e774ff4aab432028d8db064b45d6bfcabef36ba787dbe1534
title: Considerations and Limitations for Product Configurator in Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_product_configurator_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_product_configurator_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5aba35a2e6970222525109058b5ef3619e8ef74582d432c0986f6b88c2d33374
description: There are certain points to consider when you set up Product Configurator for Digital Lending for Financial Services Cloud.
products:
  - Financial Services
release: "264"
---
# Considerations and Limitations for Product Configurator in Digital Origination for Lending

There are certain points to consider when you set up Product Configurator for Digital Lending for Financial Services Cloud.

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

Supported attribute types when using Product Configurator and Pricing Procedure:

- Number: creditscore
- Picklist: loan term. Attribute picklist type, Text.
- Currency: Downpayment
- When picklist type isn't text, use custom object field Text and matrix input attributeValue. For example, term field in RateAdjustmentByLoanTerm\_\_c.