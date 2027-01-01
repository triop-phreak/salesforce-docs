---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6fb998208f32cb1e51cf9c4edb3f282617ff4a1175ae9b8bf52df3271e716ea
title: Create a Commission Statement and Related Line Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_commission_statement_and_line_items_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_commission_statement_and_line_items_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99d94cb261e8259efdac9ff532822c151b040536c2a4c65c8c78a7cba20ffdd9
description: Create a commission statement that summarizes the total commission earned by a producer or salesperson over a specific period, such as a month or a quarter. The statement provides a detailed breakdown of the commission amounts and the sources from which they are derived. Ensure transparency and accountability, by helping producers understand how their commission is calculated and from which sales or policies it’s generated.
products:
  - Insurance
release: "264"
---
# Create a Commission Statement and Related Line Items

Create a commission statement that summarizes the total commission earned by a producer or salesperson over a specific period, such as a month or a quarter. The statement provides a detailed breakdown of the commission amounts and the sources from which they are derived. Ensure transparency and accountability, by helping producers understand how their commission is calculated and from which sales or policies it’s generated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d317057e76">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d317057e76 ">To assign producer split arrangement to an account:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d317057e76 ">Insurance Commissions Management, Basic CSV Data Import User, and Insurance Brokerage
                User</td>

            </tr>
          </tbody>
        </table>

## Create a Commission Statement

Create a commission statement that represents a commission summary associated with a party or commission statement line item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d317057e167">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d317057e167 ">To create a commission statement:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d317057e167 ">Insurance Commissions Management, Basic CSV Data Import User, and Insurance Brokerage
                  User</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Commission Statements**.
2. Click **New**.
3. In the New Commission Statement window, enter these details.
    
     
    | field name | description |
    | --- | --- |
    | Name | The name of the commission statement summary record. |
    | Account | The account that's associated with the commission statement. |
    | Statement Date | The date when the commission statement was generated for an account. |
    | Status | Specifies the status of the commission statement summary. |
    | Payment Amount | The amount paid by the payor account. |
    | Payment Method | Specifies the payment method used to pay the commission. |
    | Payment Reference Identifier | The identifier of the external transaction associated with the commission payment. |
    | Accounting Date | The accounting date of the commission statement. |
4. Save your changes
    
    A message confirms that the commission statement is created.

## Create a Commission Statement Line Item

Create a commission statement line item that represents commission information associated with a service or an item. You can either upload a CSV file or manually create the line items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d317057e394">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d317057e394 ">To create a commission statement line item:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d317057e394 ">Insurance Commissions Management, Basic CSV Data Import User, and Insurance Brokerage
                  User</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, go to **Commission Statements**, and open a commission statement record for which you want to create line items.
2. From the commission statement record page, click the **Related** tab.
3. In the Commission Statement Line Items section, click **CSV Import**.
4. In the Import window, click **Upload Files**.
5. After the file is imported, click **Done**.
6. Preview the uploaded CSV file and then click **Next**.
    
    The Salesforce object is autopopulated.
7. Select Insert for the Import Type field, and click **Next**.
8. Enable **View Unmapped Columns** and verify that the fields are automapped.
    
    When the uploaded CSV file contains standard fields, the CSV file is automapped. If you upload a nonstandard CSV file, you must manually map the fields in the source data to the fields in the Salesforce Object column.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)
    
    Tip To avoid manual mapping of fields for statements that the carrier uploads for processing next time, select Save mapping configuration, enter a name for the file, and click Save & Download. When you upload a nonstandard CSV file again, in the Map Column step, select Use a saved mapping configuration and upload the previously saved file with the right mappings.
9. Click **Next**, and then click **Start Import**.
10. To manually create the line items, in the Commission Statement Line Items section, click **New**.
11. Enter the required details and save your changes.

The commission statement line items are created.