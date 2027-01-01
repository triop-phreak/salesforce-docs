---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d734e21126bd2917357d58f7bdb39264286dd226511a3a55b7859b43997679ba
title: Create Credit Score Based Adjustment Decision Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_pricing_rate_adjustment_credit_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_rate_adjustment_credit_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8032a8b4c8ae13bb148188c9bc4b617f9eac54978f84b1b26362d0b16ac5bdd
description: Decision tables are complex lookup tables that read business rules with multiple inputs, and return multiple outputs for the records in your Salesforce org, or for the values that you specify. Rules are records in a standard object, custom object, or a custom metadata type.
products:
  - Financial Services
release: "264"
---
# Create Credit Score Based Adjustment Decision Table

Decision tables are complex lookup tables that read business rules with multiple inputs, and return multiple outputs for the records in your Salesforce org, or for the values that you specify. Rules are records in a standard object, custom object, or a custom metadata type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79227e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79227e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79227e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79227e69 ">To create, read, update, and delete all design time pricing objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79227e69 ">Salesforce Pricing Design Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79227e69 ">To grant read access for all run-time pricing features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79227e69 ">Salesforce Pricing Run Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79227e69 ">To use Salesforce Pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79227e69 ">Salesforce Pricing preference</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79227e69 ">To use Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79227e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79227e69 ">To run Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79227e69 ">Rule Engine User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Business Rules Engine**.
2. Click the app navigation menu, and select **Lookup Tables**.
3. Click **New**.
4. Select **Decision Table**, and then click **Next**.
5. Select **Create Decision Table**, and then click **Next**.
6. Enter CreditScoreBasedAdjustmentDT as the name.
7. Enter CreditScoreBasedAdjustmentDT as the API name.
8. Select Source Object **Rate Adjustment Based Credit Score**.
9. Select Filter Result By **Output Order**.
10. Select Usage Type **Pricing**.
11. Click **Next**.
12. Configure the decision table columns using the details in the table.
    
       
    | Column Header | Column Type | Data Type | Operator |
    | --- | --- | --- | --- |
    | Product\_\_c | Required Input | Lookup | Equals |
    | LowerBound\_\_c | Required Input | Number | Great Or Equal |
    | UpperBound\_\_c | Required Input | Number | Less Or Equal |
    | TierType\_\_c | Output | Picklist | N/A |
    | TierValue\_\_c | Output | Number | N/A |
13. Click **Next**.
14. Save your changes.
15. Activate the decision table.

#### See Also

- [_Salesforce Help_: Create a Decision Table](https://help.salesforce.com/s/articleView?id=ind.create_a_decision_table.htm&type=5&language=en_US)