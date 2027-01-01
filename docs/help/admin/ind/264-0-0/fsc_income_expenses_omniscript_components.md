---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4841621db260d9cf0f528b30cf379cca12b50fedfc621b9da4873ac8ebbe55f
title: OmniScripts for Cash Flow FlexCards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_income_expenses_omniscript_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_income_expenses_omniscript_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5dd59b31ed27712ba27b7d70cadc4e6ced02b95de86c98f0b4c223962918ef6
description: Use OmniScripts to add party expenses and income to a person account, household account, or party relationship group record.
products:
  - Financial Services
release: "264"
---
# OmniScripts for Cash Flow FlexCards

Use OmniScripts to add party expenses and income to a person account, household account, or party relationship group record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

## FSCCashFlowAddPartyIncome OmniScript

Add party income to a person account, household account, or party relationship group record.

Embeds: FSCCashFlowAddPartyIncome FlexCard

Calls:

- FSCCashFlow\_SavePartyIncome Integration Procedure
- iFSCCashFlowAddIncome Data Mapper

## FSCCashFlowAddPartyExpense OmniScript

Add party expense to a person account, household account, or party relationship group record.

Embeds: FSCCashFlowAddPartyExpense FlexCard

Calls:

- FSCCashFlowAddExpense Data Mapper
- FSCCashFlow\_SavePartyExpense Integration Procedure