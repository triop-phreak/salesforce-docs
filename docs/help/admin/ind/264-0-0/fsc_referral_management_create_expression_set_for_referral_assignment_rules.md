---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad443bf51a89200567f83033482128d1c095f69003806d36ca19b0c993e3d764
title: Example Usecase to Create an Expression Set for Referral Assignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_create_expression_set_for_referral_assignment_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_create_expression_set_for_referral_assignment_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8683f1421d0c798e6374d8a90898ae36b7ce51267d6e70dd169fe2baa7771ec
description: Learn how to create Business Rules Engine expression sets and decision tables. This example walks you through creating a decision table, building expression set logic, simulating outcomes, and mapping outputs to route high-net-worth referrals to sales specialists.
products:
  - Financial Services
release: "264"
---
# Example Usecase to Create an Expression Set for Referral Assignments

Learn how to create Business Rules Engine expression sets and decision tables. This example walks you through creating a decision table, building expression set logic, simulating outcomes, and mapping outputs to route high-net-worth referrals to sales specialists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d47066e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47066e68 ">To create referral assignment rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47066e68 ">
              <p>Referral Management Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC
                Foundation OR FSC Service OR FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

In this example, incoming referrals at a wealth management firm route to the appropriate advisor queue automatically, such as High Net Worth (HNW) Wealth Team, Mortgage Specialists, Standard Regional Desk, or Brokerage Specialist based on key attributes like estimated asset value, product category, and business referral status.

## Step 1: Clone, Customize, and Map the Prebuilt Context Definition

To pass the context of a referral record to related Business Rules Engine components to evaluate referral assignment rules, clone and customize the prebuilt context definition, Referral Assignment Context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d47066e131">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47066e131 ">To clone and customize the prebuilt context definition:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47066e131 ">
                <p>Referral Management Admin</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Context Service Admin</p>
              </td>

            </tr>
          </tbody>
        </table>

[Clone and customize the prebuilt context definition, Referral Assignment Context](https://help.salesforce.com/s/articleView?id=ind.context_service_clone_context_definitions.htm&language=en_US). When you clone and customize, keep these considerations in mind.

- Make a note of the cloned context definition. In your expression set, reference the exact name of the context definition to ensure consistent mapping across steps.
- Add these attributes to the Referral node.
- | Name | Type | Data Type |
    | --- | --- | --- |
    | EstimatedReferralValue | Input | Number |
    | Category | Input | Text |
    | ProductInterest | Input | Text |
    | BusinessReferral | Input | Boolean |
    | OwnerId | Output | Text |
- Map the context tags to the Referral object fields.
- | Context Tag | Type | Field API Name |
    | --- | --- | --- |
    | EstimatedReferralValue | Input | EstimatedReferralValue |
    | Category | Input | Category |
    | ProductInterest | Input | Product2Id |
    | BusinessReferral | Input | IsBusinessReferral |
    | OwnerId | Output | OwnerId |

## Create a Decision Table to Define Referral Assignment Rules

Create a decision table to specify business rules and use the matching results in expression sets. You can define the source data for your decision tables as a combination of source objects and related objects, or a CSV file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d47066e392">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47066e392 ">To create, update, and delete decision tables:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47066e392 ">
                <p>Rule Engine Designer</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Context Service Admin</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47066e392 ">To use decision tables in Business Rules Engine:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47066e392 ">Rule Engine Runtime</td>

            </tr>
          </tbody>
        </table>

Before you create a decision table, make sure that you understand the [functionality and nuances](https://help.salesforce.com/s/articleView?id=ind.bre_tips_to_manage_decision_tables.htm&language=en_US) of the decision table.

[Create and activate the decision table to read business rules and use the matching results in expression sets](https://help.salesforce.com/s/articleView?id=ind.create_a_decision_table.htm&language=en_US). When you create the decision table, keep these considerations in mind.

- Select the application usage type as Referral Management.
- Select the decision table type as Advanced to use a CSV file as the source.
- Select CSV as the source to create the decision table.
- Specify these conditions.
- | Column Name | Data Type | Operator |
    | --- | --- | --- |
    | Category | Text | Equals |
    | EstimatedReferralValue | Number | Greater or Equal |
    | Product2Id | Text | Equals |
    | BusinessReferral | Boolean | Equals |
- In the Results section, enter OwnerId as the column name.
- Filter the results by First Match, and sort by OwnerId.
- Review the mapping between users or queues and their corresponding owner IDs.
- | User or Queue | OwnerId |
    | --- | --- |
    | HNW\_Senior\_Advisors\_Queue | 2F005SB001 |
    | Core\_Wealth\_Queue | 2F005SB002 |
    | Salome Ofodu (loan specialist) | 2F005SB003 |
    | Pia Larson (mortgage specialist) | 2F005SB004 |
    | Michelle Smith (brokerage specialist) | 2F005SB005 |
- Add these rows to the decision table. Make sure that you’ve created the [users](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&language=en_US) and [groups](https://help.salesforce.com/s/articleView?id=platform.creating_and_editing_groups.htm&language=en_US) as listed in the OwnerId column of this table.
- | Category | Product2Id | EstimatedReferralValue | BusienssReferral | OwnerId |
    | --- | --- | --- | --- | --- |
    | Wealth Management | 001 | 1000000 | Yes | 2F005SB001 |
    | Wealth Management | 002 | 250000 | No | 2F005SB002 |
    | Loan | 003 | 150000 | No | 2F005SB003 |
    | Mortgage | 004 | 10000 | No | 2F005SB004 |
    | Demat Account | 005 | 15000 | No | 2F005SB005 |
- Make sure that you activate the decision table before you create an expression set.

## Create and Configure an Expression Set for Referral Assignments

Creating an expression set is a multistep process. When you create an expression set, the set's first version is created by default. Edit the expression set, and add the decision table that you created earlier.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d47066e802">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47066e802 ">To create, update, and delete expression sets: </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47066e802 ">Rules Engine Designer</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47066e802 ">To run expression sets in Business Rules Engine</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47066e802 ">Rules Engine Runtime</td>

            </tr>
          </tbody>
        </table>

1. [Create and configure the expression set version](https://help.salesforce.com/s/articleView?id=ind.create_and_configure_the_expression_set_version.htm&language=en_US). When creating the expression set, keep these considerations in mind.
    - Specify the usage type as, Referral Management.
    - Select the context definition that you cloned from the prebuilt definition, customized, and activated.
    - Add the first step element as the lookup table and select the decision table that you created earlier. Make sure that you’ve activated the decision table so that it gets listed here for you to select.
    - Map the input and output variables of the decision table with the corresponding context definition tags.
2. [Save and activate the expression set version](https://help.salesforce.com/s/articleView?id=ind.simulate_and_activate_the_expression_set.htm&language=en_US).