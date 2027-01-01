---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c2947b3bdb46cb562763c3e4fd14cbb9a2541b9c21020990e69f61cf98757b8
title: Allocate Budget to Program Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/rebates_allocate_budget.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.rebates_allocate_budget.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8d8d20de80327271f064712980704462e16bec0495bdd1f2cf553e5d451cb0b
description: Allocate portions of the total or sub-budget to program members to prioritize high-performing partners or specific regions.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Allocate Budget to Program Members

Allocate portions of the total or sub-budget to program members to prioritize high-performing partners or specific regions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management, Ship and Debit Process Management, Price Protection, or Stock Rotation enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20107e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20107e63 ">To define a program budget:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20107e63 ">Rebate Management Admin <strong>OR</strong> Ship and Debit Process Management Admin
              <strong>OR</strong> Price Protection Admin <strong>OR</strong> Stock Rotation Admin permission
              set
            </td>

          </tr>
        </tbody>
      </table>

1. Open a Budget record.
2. Navigate to the Budget Allocations related list and click **New**.
3. Enter a **Budget Allocation Name**. (e.g., Partner Allocation for Stock Rotation).
4. Enter the **Amount** for allocation.
    
    The sum of all individual allocations should not exceed the total budget amount defined.
5. Repeat this process for all key partners participating in the program.