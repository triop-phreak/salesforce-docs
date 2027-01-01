---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e6d66b729dc90b154923cd6d3649b39f46f51a58dccd367166f27e2eb395c20
title: Fixed Funds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_fixed_funding.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_fixed_funding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36a32593391647f3ed46f84d4c78e45e07bbfed49e6bfcb512b1c24e31762a23
description: Set up fixed funds for a customer, customer-category, or customer-brand combination by creating a fund template and generating funds from it.
products:
  - Consumer Goods
release: "264"
---
# Fixed Funds

Set up fixed funds for a customer, customer-category, or customer-brand combination by creating a fund template and generating funds from it.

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

To set up fixed funds, first create a fund template, and then use the template to create funds.

Create funds manually or import them using Salesforce Data Loader. To save time and reduce the potential for errors, import funds.

- **[Create a Fund Template](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_fund_template.htm&release=264.0.0&type=5)**  
    Fund templates determine whether the funds are anchored to a customer or customer-product combination.
- **[Create a Fund](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_fund.htm&release=264.0.0&type=5)**  
    Use a fund template to create a fund. Depending on whether a template is anchored to customer or customer products, create the associated fund for a customer or a customer-product combination.