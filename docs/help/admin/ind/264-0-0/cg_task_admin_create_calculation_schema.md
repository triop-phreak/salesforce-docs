---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6313b30be6828bfce4231341ab87bef91325d855137a867e5f0ec217e4d3ff1a
title: Create a Calculation Schema (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_calculation_schema.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_calculation_schema.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 876b37f5a7871fa14f63dadf7d2070198ebf89046709c8a3469b296cdf462871
description: A Calculation Schema defines how the price of an order and the order items are calculated. The calculation schema contains a sequence of condition steps (the calculation step is linked with a condition template) and defines the calculation steps to be performed in a particular sequence.
products:
  - Consumer Goods
release: "264"
---
# Create a Calculation Schema (Enhanced Model)

A Calculation Schema defines how the price of an order and the order items are calculated. The calculation schema contains a sequence of condition steps (the calculation step is linked with a condition template) and defines the calculation steps to be performed in a particular sequence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10899e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10899e63 ">To create a calculation schema:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10899e63 ">
              <p>(CGCloud Business Admin</p>
              <p>OR</p>
              <p>CGCloud Retail Business Admin)</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Penny Perfect
                Pricing</p>
            </td>

          </tr>
        </tbody>
      </table>

To have the same result in the Enterprise Resource Planning (ERP) system and the Salesforce, set the calculation schema in the Salesforce as the ERP system. If you change the calculation in the ERP system, you also have to change it in Salesforce. The order template and the account details contain the Customer Price Type flag that points to the calculation schema.

1. From App Launcher, find and select **Calculation Schemas**, and then click **New**.
2. Enter a schema name.
3. Enter a sort value.
4. Activate the calculation schema.
5. Select a sales org.
6. Enter a description.
7. Save your changes.

- **[Add a Calculation Schema Step (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_calculation_schema_step.htm&release=264.0.0&type=5)**  
    Use calculation steps to determine the behavior for a calculation schema.