---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8de556ef4207b8adaeaf558b9edde281870c93afa560763f8a9f0b135cee136e
title: Create a Tax Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_tax_engine_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_tax_engine_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78f094dbc19f3cf42687b8f2c9c6fd120d9c5b73d2bf1189c28053c4c3c20ff4
description: Create a tax engine record that Billing uses to calculate tax. Set the type to Revenue Standard Tax Engine. When you extend the Revenue Standard Tax Engine, associate a custom metadata type and a decision table.
products:
  - Revenue Cloud
release: "264"
---
# Create a Tax Engine

Create a tax engine record that Billing uses to calculate tax. Set the type to Revenue Standard Tax Engine. When you extend the Revenue Standard Tax Engine, associate a custom metadata type and a decision table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54918e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54918e72 ">To create tax engines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54918e72 ">Tax Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The Standard User profile includes the View Developer Name system permission. Users need this permission to use the Revenue Standard Tax Engine. When you clone the Standard User profile, keep View Developer Name on the cloned profile, or add it to a permission set assigned to the user.

1. From the App Launcher, find and select **Tax Engines**.
2. Click **New**.
3. Enter a name for the tax engine.
4. Select the type as **Revenue Standard Tax Engine**.
    
    If the Type field is empty, Revenue Cloud Tax Extension is considered as the value.
5. When you extend the Revenue Standard Tax Engine, complete these fields.
    1. Enter the API name of the custom metadata type in **Custom Metadata Type API Name**. See [Configure Custom Metadata Types](https://help.salesforce.com/s/articleView?id=ind.billing_extend_revenue_standard_tax_engine.htm&release=264.0.0&type=5 "Apply tax rates based on custom attributes, such as product category, customer attributes, or exemption criteria, without writing Apex code. Use a custom metadata type to map billing transaction fields to a cloned Revenue Standard Tax Entries decision table, and persist matched values on invoice and credit memo tax lines.").
        
        Custom Metadata Type API Name is the API name of the custom metadata type that maps billing transaction fields to Revenue Standard Tax Entries decision table inputs and outputs. The tax engine references this custom metadata type to identify which field mappings to apply when it evaluates the decision table.
    2. Select the cloned decision table in **Decision Table**. See [Clone the Decision Table](https://help.salesforce.com/s/articleView?id=ind.billing_extend_revenue_standard_tax_engine.htm&release=264.0.0&type=5 "Apply tax rates based on custom attributes, such as product category, customer attributes, or exemption criteria, without writing Apex code. Use a custom metadata type to map billing transaction fields to a cloned Revenue Standard Tax Entries decision table, and persist matched values on invoice and credit memo tax lines.").
        
        The Revenue Standard Tax Engine matches tax rates with this decision table. If this field is blank, the engine uses the Revenue Standard Tax Entries decision table. To match custom tax rate fields, select your cloned table and make sure that table is active. The decision table must be active.
6. Select the status as **Active**.
    
    You can use only active tax engines to calculate taxes.
7. To capture taxes at the header level, select **Capture Taxes At Header**.
    
    The Capture Taxes At Header checkbox appears only when **Credit, Payment, and Refund Application Level** is **Header Level**. See [Capture Taxes at Header Level](https://help.salesforce.com/s/articleView?id=ind.billing_setup_header_tax_enable.htm&release=264.0.0&type=5 "Use a single consolidated tax amount at the invoice header level for invoices and credit memos.").
8. Save your changes. Here’s how the tax engine appears after you associate the custom metadata type and decision table.
    
    ![Revenue Standard Tax Engine with a custom metadata type and decision table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_standard_tax_engine.png)