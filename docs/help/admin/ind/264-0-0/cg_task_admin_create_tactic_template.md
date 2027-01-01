---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b00b5b48cd56a9a22b7c3cd9d00abf16313e7d569d364f5e54950dec08a0572
title: Create a Tactic Template (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_tactic_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_tactic_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01d4a5765152a9c849478a205a50ae6be46188032af15e9e55dc9ac3117b88e7
description: A tactic describes an action or a procedure as a step in the execution of a promotion. Use tactic templates to create tactic types. Display each template with a different user interface to maintain different attributes for different tactic types.
products:
  - Consumer Goods
release: "264"
---
# Create a Tactic Template (Enhanced Model)

A tactic describes an action or a procedure as a step in the execution of a promotion. Use tactic templates to create tactic types. Display each template with a different user interface to maintain different attributes for different tactic types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16315e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16315e64 ">To create tactic templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16315e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, find and select **Tactic Templates**, and then click **New**.
2. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16315e120">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16315e123">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d16315e120 d16315e123 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16315e120 ">Tactic Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16315e123 ">
                  <p>Type of tactic. The options are:</p>
                  <ul>
                    <li>Display</li>
                    <li>DisplayPerAbs</li>
                    <li>PriceReduction</li>
                    <li>PriceReductionPerAbs</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16315e120 ">Tactic Template Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16315e123 ">Name of a tactic template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16315e120 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16315e123 ">Indicates whether a template is active.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16315e120 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16315e123 ">Sales org of the tactic template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16315e120 ">Order Relevant</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16315e123 ">Indicates whether a tactic template can be used in field sales management.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d16315e120 d16315e123 ">Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16315e120 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16315e123 ">Description of a tactic template in the languages configured for the sales
                  org.</td>

              </tr>
            </tbody>
          </table>
3. Save your changes.

- **[Assign a Promotion Template to a Tactic Template (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_promotion_templates_tactic_templates.htm&release=264.0.0&type=5)**  
    You can use only the tactic templates that are assigned to a promotion template to create tactics.