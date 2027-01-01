---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12e072de8cb81b0c1bd3077e7f4c8f3ce51932d4816162174c696859905e7348
title: Configure System Numbering Behavior and Timing (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_configure_system_numbering_behavior_and_timing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_configure_system_numbering_behavior_and_timing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f25dae9be14017a565d1ea28f01465a8054f96f4d540ed9932c3c2f5a6cfb9dc
description: Configure when and how the app assigns system numbers to records, such as orders or invoices.
products:
  - Consumer Goods
release: "264"
---
# Configure System Numbering Behavior and Timing (Enhanced Model)

Configure when and how the app assigns system numbers to records, such as orders or invoices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74531e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74531e61 ">To configure system numbering behavior and timing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74531e61 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

The app numbers most records the moment you create them. Orders and truck loads can instead defer numbering to a later point in their lifecycle.

1. Open the target Document Template or Order Template.
2. Set the **Id Generation** field to determine numbering behavior:
    
    - **Number at Generation time:** System numbers are evaluated and assigned the moment a record is created.
    - **Number at Release time:** A temporary reference ID is assigned at creation, and the final system number is assigned when the user releases the record.
3. (Optional) To override the default system number definition for specific transaction types, map a definition to a combination of document template and transaction type.
    
    When an order or truck load matches that combination, the app uses that definition instead of the template default. So you can number one transaction type differently from another even though both share the same template.
4. (Optional) To maintain separate order and invoice sequence counters, select a dedicated invoice system number definition on the order template.
    
    An order can carry more than one number, typically a separate order number and invoice number. Its own definition produces each number, and each number can use its own numbering behavior.
5. Save your changes.