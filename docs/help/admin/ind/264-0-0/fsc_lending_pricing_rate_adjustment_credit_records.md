---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 014bf0d84824191c67a2fa106af6d23d7c4bcf96963bc602cc56c6054ad64007
title: Create Rate Adjustment By Credit Score Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_pricing_rate_adjustment_credit_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_rate_adjustment_credit_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd2473a32c0e52c2a9fe074b247d9548b58b449bfbff9a6ce189da7639489cf0
description: Create the Rate Adjustment By Credit Score records that represent the adjustments to list rates based on the client’s credit score.
products:
  - Financial Services
release: "264"
---
# Create Rate Adjustment By Credit Score Records

Create the Rate Adjustment By Credit Score records that represent the adjustments to list rates based on the client’s credit score.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133725e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133725e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133725e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133725e69 ">To create, read, update, and delete all design time pricing objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133725e69 ">Salesforce Pricing Design Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133725e69 ">To grant read access for all run time pricing features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133725e69 ">Salesforce Pricing Run Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133725e69 ">To use Salesforce Pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133725e69 ">Salesforce Pricing preference</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133725e69 ">To use Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133725e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133725e69 ">To run Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133725e69 ">Rule Engine User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rate Adjustment By Credit Score**.
2. Click **New**.
3. Select Product **Personal Loan**.
4. Enter 801 as the Lower Bound.
5. Enter 900 as the Upper Bound.
6. Enter 50 as the Tier Value.
7. Select Tier Type **Percentage**.
8. Save your changes.
9. Similarly, create Rate Adjustment By Credit Score records by using the details in the table.
    
        
    | Product | Lower Bound | Upper Bound | Tier Value | Tier Type |
    | --- | --- | --- | --- | --- |
    | Personal Loan | 801 | 900 | 50 | Percentage |
    | Personal Loan | 701 | 800 | 10 | Percentage |
    | Personal Loan | 601 | 700 | 5 | Percentage |
    | Personal Loan | 0 | 600 | 20 | Override |
    | Personal Loan | 801 | 900 | 50 | Percentage |
    | Personal Loan | 701 | 800 | 10 | Percentage |
    | Personal Loan | 601 | 700 | 5 | Percentage |
    | Personal Loan | 0 | 600 | 20 | Override |