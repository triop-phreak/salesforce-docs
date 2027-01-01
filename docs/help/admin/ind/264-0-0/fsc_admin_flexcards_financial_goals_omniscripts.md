---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6a13010c4642c9b1d2d6e03a6499dbb0adb0cb42e4d2c9ea64b21a3c5838448
title: FlexCards for Financial Goals OmniScripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_flexcards_financial_goals_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_flexcards_financial_goals_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d2326e8bf9502967999372619a282a194ee870b01eaa21dad367c7fcea40a5c
description: The Financial Goals OmniScripts depend on the following embedded FlexCards.
products:
  - Financial Services
release: "264"
---
# FlexCards for Financial Goals OmniScripts

The Financial Goals OmniScripts depend on the following embedded FlexCards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

## FSCMembersTableHeader FlexCard

Displays the column headers in the goal members table.

Embedded By: FinancialGoalMembers OmniScript

## FSCMembersTableBody FlexCard

Displays the member rows in the goal members table.

Embedded By: FinancialGoalMembers OmniScript

## FinancialAccount FlexCard

Displays the Financial Account rows in the goal funding table.

Embedded By: FinancialGoalFunding OmniScript

Child FlexCard: FSCFinancialAccountDetails

Calls: FSCSaveFinancialAccount Omnistudio Data Mapper Transform (via selectfinancialaccount Event Listener Actions)

## FSCFinancialAccountDetails FlexCard

Displays details for one Financial Account row in the goal funding table.

Data Source: GetGoalDetailsForFinancialAccount Integration Procedure

Parent FlexCard: FinancialAccount