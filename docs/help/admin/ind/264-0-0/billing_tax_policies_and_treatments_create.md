---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ea5e642865880f8cbd42e0f367051221d331db407263c30de341da83602a640
title: Create Tax Policies and Treatments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_tax_policies_and_treatments_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_tax_policies_and_treatments_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9e6510624dd659de719cd5935de8894a02f10d49dfbf769cc1d4b4c952bf677
description: Create tax policies and their treatments to define the tax calculation for your invoices.
products:
  - Revenue Cloud
release: "264"
---
# Create Tax Policies and Treatments

Create tax policies and their treatments to define the tax calculation for your invoices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d214578e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d214578e72 ">To create tax policies and tax treatments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d214578e72 ">Tax Admin permission set</td>

          </tr>
        </tbody>
      </table>

## Create Tax Policies

Tax policies are related to order products, which pass the policy on to the resulting billing schedules. Each tax policy requires at least one tax treatment.

1. From the App Launcher, find and select **Tax Policies**.
2. Click **New**.
3. Enter a name for the tax policy.
4. Select the status as **Draft**.
5. Select the treatment selection.
    
    - To use the default tax treatment of the tax policy, select **Default**. If you don't specify a default tax treatment for the tax policy, the default tax treatment selected for your Salesforce org is used.
    - To use the tax treatment of the related order product, select **Manual**.
    - To use the tax treatment of the related order product's legal entity, select **Legal Entity**.
    
    This table explains the usage of tax treatment.
    
      
    | Treatment Selection | Scenario | Behavior |
    | --- | --- | --- |
    | Manual | No tax treatment selected for the related order product | Uses the default tax treatment of the tax policy |
    | Manual | No default tax treatment selected for the tax policy | Uses the default tax treatment selected for your Salesforce org |
    | Manual | No default tax treatment selected for your Salesforce org | The tax calculation fails |
    | Legal Entity | No legal entity specified for the related order product or order | Uses the tax treatment of the default legal entity selected for your Salesforce org |
    | Legal Entity | No default legal entity selected for your Salesforce org | Uses the tax treatment related to the tax policy that has the same legal entity as that of the related order product |
    | Legal Entity | No matching legal entity | Uses the default tax treatment of the tax policy |
    | Legal Entity | No default tax treatment selected for the tax policy | Uses the default tax treatment of the tax policy |
    | Legal Entity | No default tax treatment selected for your Salesforce org | The tax calculation fails |
6. If necessary, enter a description.
7. If the treatment selection is Default, specify a default tax treatment.
8. Save your changes.

After you create a tax policy, create and activate the related tax treatments.

## Create Tax Treatments

Define the criteria for calculating taxes for invoices.

1. From the App Launcher, find and select **Tax Treatments**.
2. Click **New**.
3. Enter a name for the tax treatment.
4. If you select **Is Taxable**, select the tax engine for the tax treatment.
    
    When tax is calculated for an order product, this tax engine of the product’s tax treatment is used.
5. If necessary, enter the code of the product that the tax treatment applies to.
6. Select the tax policy that you want to relate to the tax treatment.
7. If necessary, enter a description.
8. Enter the reference code that's used to calculate tax as the tax code.
    
    The tax code of the tax engine is populated as the invoice line tax’s tax code.
9. To calculate taxes based on your product codes, select **Use Tax Treatment Items**.
    
    When you select this option but don't have any tax treatment items for the tax treatment, Billing uses the tax code on the tax treatment. If you didn't define a tax code, Billing sends a null value to the tax engine.
10. If you selected Use Tax Treatment Items, set the status of the tax treatment to **Draft**, associate the required tax treatment items, and then set the status of the tax treatment to **Active**. If you didn't select the Use Tax Treatment Items option, select **Active** as the status.
11. To calculate tax for order products that are related to the tax policy, select **Is Taxable**.
12. If the treatment selection of the parent tax policy is Legal Entity, select the legal entity that you want to relate to the tax treatment.
13. Save your changes.

After you create an active tax treatment, change the status of the parent tax policy to Active. Only active tax policies can be used for tax calculation. Then, select the tax treatments for order products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Make sure that the tax treatments or the orders products have a legal entity, or that a default legal entity is selected for the Salesforce org.

## Create Tax Treatment Items

Use tax treatment items to define how individual products are taxed within a tax treatment. Resolve tax codes based on both the legal entity and the product, providing more granular and accurate tax calculations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note To calculate taxes based on a product code, select **Use Tax Treatment Items** on the tax treatment and associate the required tax treatment item. Billing resolves the applicable tax treatment item by using the product code on the transaction.

1. From the App Launcher, find and select **Tax Treatment Items**.
2. Click **New**.
3. Enter a name for the tax treatment item.
4. Select a tax treatment for the tax treatment item.
5. Enter the product code for the product associated with this tax treatment item.
6. Enter the tax code applicable for the selected product and for the legal entity.
7. Select the product that you're creating the tax treatment items for.
8. Save your changes.