---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 256ace171106e8c4630831c982896be44c1938aac000172c4c6042d7762b55b6
title: Add a Standing Instruction to an Account for Retail Banking Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_a_standing_instruction_to_an_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_a_standing_instruction_to_an_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79f8a11e4f587f61cd04435f9cfbca32e883515c9f093e649d0b88aea7efe0e9
description: Your service agents can capture and submit a request for adding a standing instruction through the Manage Standing Instructions Omniscript. A case is then created in Salesforce.
products:
  - Financial Services
release: "264"
---
# Add a Standing Instruction to an Account for Retail Banking Service Process

Your service agents can capture and submit a request for adding a standing instruction through the Manage Standing Instructions Omniscript. A case is then created in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d328802e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d328802e69 ">To set up the Manage Standing Instructions service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d328802e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. On the customer’s Person Account record page, in action launcher, select the action for adding a standing instruction.
2. Select a financial account.
3. To add a standing instruction, select Add standing instruction.
    
    If you want to update an existing instruction, select Update standing instruction and the standing instruction to update. To cancel an existing instruction, select Cancel standing instruction and the standing instruction to cancel.
4. Enter the payee details, such as name, currency, amount, routing number, and account number.
5. If you want to add a standing instruction with a specific timeframe, select Duration.
    
    This is suitable for instructions that have a definite start and end date. Use Duration when you want the instruction to occur for a certain period and then automatically stop after the end date is reached.
6. If you want to add a standing instruction to set up a recurring payment at definite intervals, but there’s no fixed end date, select Installment.
    
    For example, to pay off a loan in equal monthly installments until the entire loan amount is settled, select the installment option.
7. Review the payee details, amount to transfer, account number, and frequency and submit the request.

A case is created in Salesforce for adding a standing instruction request.