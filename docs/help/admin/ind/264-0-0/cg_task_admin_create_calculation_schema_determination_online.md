---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d8442028952bfeb286abe9ff2033e6ddf9eb893372f042fb002c66fb37caa60
title: Create a Calculation Schema Determination (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_calculation_schema_determination_online.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_calculation_schema_determination_online.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb13b0a910e521161e1899e6ec000e756c714e975b740f2b75427bbde9eb0dde
description: Determine the correct calculation schema for an order by using Calculation Schema Determination, which specifies the valid calculation schema for a unique combination of customer price type and order price type. You can have only one calculation schema determination for a unique combination of order price type and customer price type.
products:
  - Consumer Goods
release: "264"
---
# Create a Calculation Schema Determination (Enhanced Model)

Determine the correct calculation schema for an order by using Calculation Schema Determination, which specifies the valid calculation schema for a unique combination of customer price type and order price type. You can have only one calculation schema determination for a unique combination of order price type and customer price type.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55190e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55190e63 ">To create a calculation schema determination:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55190e63 ">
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

1. From App Launcher, find and select **Calculation Schema Determinations**, and then click **New**.
2. Select a sales org.
    
    Ensure to select the same sales org as that in order template.
3. Select a schema.
4. Select the pricing type of the order as **Standard** or **Contract**.
    
    These picklist options are available based on the option selected in the Price Control Settings in the order template. Also, the pricing type in the Pricing Configuration section of an order template must be set to **Standard**.
5. Select the pricing type of the customer.
    
    These picklist options are available based on the option selected in the Complex Pricing Configuration in Customer Extension. You can select one of these values:
    
    - Standard
    - Standard inclusive Sales Tax
    - Sample / Donation
6. Save your changes.