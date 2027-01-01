---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc0ff01e9abf8b4075934623bb0c0c48563344551658f62ccadbfcd48fdf9a47
title: Confirm Household API Using the Installed Aggregation Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_household_api_setup_confirm_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_confirm_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c39a46e6f577aab892b7a2662428f48f9c9425b1b44f0dc3f62b9ecc58de05bf
description: Create a Household API using the installed aggregation definitions.
products:
  - Financial Services
release: "264"
---
# Confirm Household API Using the Installed Aggregation Definitions

Create a Household API using the installed aggregation definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89597e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89597e69 ">To configure Household API Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89597e69 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extensions </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89597e69 ">To generate a Data Processing Engine definition for record aggregation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89597e69 ">Record Aggregation Access</td>

          </tr>
        </tbody>
      </table>

Household API Setup aggregates records using the installed API Retrieval Summary Definition that retrieves household details using four record aggregation definitions and fields for each object:

- Household Members
- Household Financial Accounts
- Household Assets
- Household Liabilities

1. In Setup, in the quick find box, enter Household API Setup, then click **Household API Setup**.
2. On HouseholdAPIForWealthManagement, click the **Action** menu and select **Edit**.
3. Confirm that the Account or Party Relationship Group object is selected.
    
    To use the installed API Retrieval Summary Definition that retrieves household details. select either the Account or the Party Relationship Group object. The data rolls up to this object. For example, select the Account object to roll up details related to the household, such as members, financial accounts, assets, and liabilities.
4. Confirm that the object fields show in the API.
5. Confirm the rollup definition. This is the data that rolls up to the object.
6. To use the four installed record aggregation definitions, select **All assets and liabilities of a household**, **All financial accounts of a household**, **All financial holdings of a household**, and **All members of a household**.
    
    The object is populated with the name of the object in the rollup definition.
7. Confirm that the object fields show in the API.
8. Save your changes.