---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 083b559b628f5a64fe6bd9ddc244023a90b2bd1e86ee5ec8ecae0bae16421ff1
title: Manage Partner Points for Prepaid Billing (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/manage_partner_points_for_prepaid_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.manage_partner_points_for_prepaid_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 783357a24987d82ecd0852191aa18bc909fd5cc7dd0f4d5b4bf7e64b99fff0fb
description: This example shows how loyalty program managers create a loyalty program partner with prepaid billing and how admins set up a process to manage partner points.
products:
  - Loyalty Management
release: "264"
---
# Manage Partner Points for Prepaid Billing (Example)

This example shows how loyalty program managers create a loyalty program partner with prepaid billing and how admins set up a process to manage partner points.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

A loyalty program manager wants to add a partner with prepaid billing, Ursa Major Solar, to their organization’s loyalty program, Cloud Kicks Inner Circle. The non-qualifying currency for the program is Reward Points. Members can accrue and redeem Reward Points by purchasing products of Ursa Major Solar. The partner’s Reward Points conversion factor for member accruals is 1.0 and for member redemptions is 2.0. After the loyalty program manager creates the required records for the partner, the admin sets up the process to manage partner points. The admin wants to run the definition daily. Perform the following tasks:

1. Create an Account for the Partner
2. Create a Partner Account for Ursa Major Solar
3. Add Points Conversion Factors for Partner
4. Copy the Create Partner Ledgers and Update Partner Balances Definition
5. Design a Flow to Run the Definition
6. Review Definition Results

## Create an Account Record for the Partner

Before you create a partner in a loyalty program, ensure that the partner has an account. To create an Account record:

1. From the App Launcher, search for and select **Accounts**.
2. Click **New**.
3. Enter Ursa Major Solar as the name of the account.
4. Save your changes.

## Create a Partner Account for Ursa Major Solar

The loyalty program manager now creates a Loyalty Program Partner record for Ursa Major Solar and associates the record with the Cloud Kicks Inner Circle loyalty program.

1. In the Loyalty Management app, go to the Cloud Kicks Inner Circle loyalty program.
2. On the Loyalty Program Partner tab, click **New**.
3. Provide the values for these fields: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38538e146">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38538e148">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38538e146 ">Name</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d38538e148 "><kbd>Ursa Major Solar</kbd></td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38538e146 ">Program Partner</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d38538e148 "><kbd>Ursa Major Solar</kbd></td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38538e146 ">Type</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d38538e148 ">
                  <p><strong class="uicontrol">Both</strong></p>
                  <p style="margin-bottom:0;">Both includes Accrual and Redemption.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38538e146 ">Program Partnership Start Date</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d38538e148 ">Current date</td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38538e146 ">Industry</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d38538e148 ">
                  <p><strong class="uicontrol">Solar Power</strong></p>
                  <p style="margin-bottom:0;">Your admin can add Solar Power as a picklist
                    value for the Industry field of the Loyalty Program Partner in the Object
                    Manager.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38538e146 ">Billing Type</td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d38538e148 "><strong class="uicontrol">Prepaid</strong></td>
              </tr>
            </tbody>
          </table>
4. Save your changes.

The partner’s Loyalty Program Partner record is created. The partner’s points balance, credited points, and purchased points are automatically set to zero.

## Add Points Conversion Factors for Partner

Ursa Major Solar credits 1 point every time a member accrues Reward Points. Two points are added to Ursa Major Solar’s credited points for each point that the member redeems.

1. In the Loyalty Program Partner Currencies related list of Ursa Major Solar Program Partner record, click **New**.
2. Provide the values for these fields:
    
     
    | Field | Value |
    | --- | --- |
    | Name | Pack 1 |
    | Purchased Points | 10000 |
    | Purchased Date | Date when the points pack was purchased. |
3. Save your changes.

Ursa Major Solar’s points balance is updated to 10,000 points.

The loyalty program manager creates the records that are required to process partner transactions. Then, the admin sets up a process to evaluate processed partner transactions and to update the partner’s points.

## Copy the Create Partner Ledgers and Update Partner Balances Definition

The admin creates a copy of the Create Partner Ledgers and Update Prepaid Partner Points Data Processing Engine definition template. After reviewing and customizing the definition, the Admin activates the definition. The definition can be run in a flow.

1. From Setup, in the Quick Find box, enter Data Processing Engine, and then select **Data Processing Engine**.
2. From the list of jobs, click **Create Partner Ledgers and Update Partner Balance** | **Save As** .
3. In the Name field, prefix the definition name with Inner Circle.
4. Save your changes.
5. Activate the new definition.

The template definition runs daily by default. To run the definition at a different frequency, update and then activate the definition. Next, the admin adds this definition to a flow.

## Design a Flow to Run the Definition

The admin adds the Cloud Kicks Inner Circle Create Partner Ledgers and Update Partner Balance definition to a flow. The definition runs based on the data the flow provides and at the frequency defined in the flow.

The admin has already set up flows that credit and debit points of members in real time. The admin now creates a flow that filters out transaction journals without a partner associated, and then runs the definition. Also, the definition is set to run daily to update the partner’s points for all the partner transactions that are processed throughout the day. To define the flow:

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Schedule-Triggered Flow**, and then click **Create**.
4. On the Start element, click **Set Schedule**.
5. Provide the values for these fields:
    
     
    | Field | Value |
    | --- | --- |
    | Start Date | Current date |
    | Start Time | 12.00 AM |
    | Frequency | **Daily** |
6. Click **Done** | **Choose Object**
7. In the Object field, search for and select **Transaction Journal**.
8. Provide values for these fields:
    
     
    | Field | Value |
    | --- | --- |
    | Condition Requirements | All Conditions Are Met (AND) |
    | Field | PartnerId |
    | Operator | Is Null |
    | Value | {!$GlobalConstant.False} |
9. Click **Done**.
10. Click +.
11. Select **Action**.
12. In the Category column, select **Data Processing Engine**.
13. Search and select the **Inner Circle** action.
14. To define the element, provide values for these fields:
    
     
    | Field | Value |
    | --- | --- |
    | Label | Update Partner Points |
    | API Name | Update Partner Points |
15. To set the value for the definition’s input variables, provide values for these fields:
    
     
    | Input Variable | Value |
    | --- | --- |
    | Loyalty\_Program\_Name | Cloud Kicks Inner Circle |
    | Run\_Date\_And\_Time | {!$Flow.InterviewStartTime} |
16. Click **Done**.
17. Save your changes, and then activate the flow.

## Review Definition Results

To test the definition, the admin creates sample partner transactions: Accrual transactions of US$500 and US$200 and a Redemption transaction of US$75. After running the definition, Ursa Major Solar partner record and the associated pack record are updated with these values:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38538e540">Record</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38538e543">Values</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d38538e540 ">Ursa Major Solar’s Loyalty Program Partner record</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d38538e543 ">
              <ul>
                <li>Points Balance: 9250</li>

                <li>Credited Points: 150</li>

                <li>Debited Points: 750</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d38538e540 ">Ursa Solar Major’s Pack 1 record</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d38538e543 ">Remaining Points: 9250</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: FAQs for Expanded Partner Management](https://help.salesforce.com/s/articleView?id=xcloud.faqs_for_expanded_partner_management.htm&release=264.0.0&type=5 "Here are some of the common and frequently asked questions and responses in Expanded Partner Management.")
- [_Salesforce Help_: Create Partner Ledgers and Update Partner Balances DPE Definition](https://help.salesforce.com/s/articleView?id=xcloud.partner_ledgers_and_partner_balances.htm&release=264.0.0&type=5 "The Create Partner Ledgers and Update Partner Balances Data Processing Engine definition template creates partner ledgers and updates partner balances based on the processed partner transactions.")