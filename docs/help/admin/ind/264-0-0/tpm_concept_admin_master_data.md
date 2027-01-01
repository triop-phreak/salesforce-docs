---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f307541c13568182d2521e00535c96b4eb3c9bf60afddb9c7e33890e61dcef5c
title: Master Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_admin_master_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_master_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 180ef5b86a2ddc3b16b2982b1bd2ba2553fe7626798e61dcb6c118138aacb16f
description: Master Data includes data related to accounts, products, assortments, and users. Use Master Data to collect, aggregate, and distribute data consistently across business processes, such as promotions, tactics, funds, and claims.
products:
  - Consumer Goods
release: "264"
---
# Master Data

Master Data includes data related to accounts, products, assortments, and users. Use Master Data to collect, aggregate, and distribute data consistently across business processes, such as promotions, tactics, funds, and claims.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Objects in Master Data store information about:

- Accounts, account hierarchy (trade org hierarchy), account relationships, and account receivables.
- Product hierarchies, product managers, units of measure, product parts, and listing modules.
- Templates to create accounts, products, tactics, funds, and claims.
- Account users, user roles, and user substitution.
- Multimarket business segmentation using sales orgs—Master Data is unique for each sales org.
- Segmentation of manufacturer’s business based on org units and org unit hierarchy.

You can segment Master Data by geography, product division, or account team by using sales orgs. Use the Consumer Goods Cloud (CG Cloud) sales orgs to manage multiple markets in one Salesforce org. For example, your company operates in multiple European countries. You have multiple retail channels, slightly different products, and substantially different go-to-market strategy and business processes for each country. Use the sales orgs in two ways: either create a Salesforce Org and CG Cloud Sales Org for every country, or create one Salesforce Org for Europe and separate CG Cloud Sales Orgs for each country.