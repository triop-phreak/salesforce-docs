---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 483643f95d4b41021f29539514596e8a060feed49e361c0b68d45451a3407f10
title: Create a Household API by Using Configured Rollup Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_household_api_setup_rollup_definitions_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_rollup_definitions_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb9edaf5725596c3a9be2d7bf57a2a5eb5b74137034be26d3c7d9f14de2060e9
description: Create a Household API Setup to use Connect API calls that retrieve household details and related records without the help of a Salesforce Developer.
products:
  - Financial Services
release: "264"
---
# Create a Household API by Using Configured Rollup Definitions

Create a Household API Setup to use Connect API calls that retrieve household details and related records without the help of a Salesforce Developer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d280551e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d280551e69 ">To configure Household API Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d280551e69 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extensions </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d280551e69 ">To generate a Data Processing Engine definition for record aggregation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d280551e69 ">Record Aggregation Access</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the quick find box, enter Household API Setup, then click **Household API Setup**.
2. Click **New**.
3. Enter an API definition name.
4. Enter a label.
5. Select an object.
    
    To roll up details for a household account, select the Account or the Party Relationship Group object. The data rolls up to this object. For example, select the Account object to roll up details related to the household, such as members, financial accounts, assets, and liabilities.
6. Select the fields from the object to show in the API.
7. Click **Add Rollup Definition**.
8. Select a rollup definition.
    
    The rollup definition defines the data that rolls up to the object.
    
    To refresh rollups in near real-time, turn on On-Demand Record Rollup. A maximum of 5 record rollup definitions per household API setup can be refreshed at one time.
    
    Your rollup definition is configured and the object is automatically populated with the name of the object in the rollup definition.
9. Select the fields that you want to show in the API, and then save your changes.