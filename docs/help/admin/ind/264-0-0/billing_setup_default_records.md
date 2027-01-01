---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90da7797ed264628d74f8c9cdd456bb2d85400657d94e1da80667b492b147231
title: Select Default Billing Treatment, Tax Treatment, and Legal Entity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_setup_default_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_setup_default_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b15d2c7172e298a29d661022a29d91977ae02d5028938de2c3becacc3e99c06
description: If there's no billing policy specified for order products, the default billing treatment defines how those order products are billed. The default tax treatment is used with all order products unless overriden on specific order products or tax policies. The default legal entity is used with quotes and orders to calculate taxes unless overriden for specific quotes and orders.
products:
  - Revenue Cloud
release: "264"
---
# Select Default Billing Treatment, Tax Treatment, and Legal Entity

If there's no billing policy specified for order products, the default billing treatment defines how those order products are billed. The default tax treatment is used with all order products unless overriden on specific order products or tax policies. The default legal entity is used with quotes and orders to calculate taxes unless overriden for specific quotes and orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158440e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158440e73 ">To select default records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158440e73 ">Billing Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you select the default records that'll be used for your Salesforce org, make sure that you complete these prerequisite steps:

- Before you select a default billing treatment and a default legal entity, your billing operations user must create the [required billing records](https://help.salesforce.com/s/articleView?id=ind.billing_policies_and_treatments_create.htm&release=264.0.0&type=5 "Define billing policies, treatments, and treatment items to generate invoices that suit your sales models.") and the [required Legal Entity records](https://help.salesforce.com/s/articleView?id=ind.billing_create_legal_entities.htm&release=264.0.0&type=5 "Create legal entities to manage the billing and tax information for order products.").
- Before you select a default tax treatment, your tax admin must create the [required tax records](https://help.salesforce.com/s/articleView?id=ind.billing_tax_configuration_engine.htm&release=264.0.0&type=5 "When you set up tax calculation, match each product’s tax needs to a partner or custom tax engine, the Revenue Standard Tax Engine, or imported tax lines. You can use more than one tax engine when products have different tax needs.").

1. From Setup, find and select **Billing Settings**.
2. Go to the Billing Defaults section, and select the default billing treatment, tax treatment, and legal entity.

Your changes are saved as soon as you select the default records.