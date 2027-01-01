---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a322c889ecf4433581ba7876787213f924eb8cbbeb9e592c8a746853d750d9c
title: Configure Data Use Purposes for Automotive Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_setup_data_use_purposes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_data_use_purposes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 834574ca96ccbca69443afc01d5903f566a646d5dbecba2e85f9b6b809000c82
description: Define the purposes for collecting information from applicants before you seek their consent during the application intake process for Automotive Lending. Data use purposes can optionally link to data use legal basis records, which identify specific legal regulations.
products:
  - Automotive
release: "264"
---
# Configure Data Use Purposes for Automotive Lending

Define the purposes for collecting information from applicants before you seek their consent during the application intake process for Automotive Lending. Data use purposes can optionally link to data use legal basis records, which identify specific legal regulations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52335e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52335e63 ">To create data use legal bases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52335e63 ">Create and Edit access on Data Use Legal Basis</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52335e63 ">To create data use purposes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52335e63 ">Create and Edit access on Data Use Purpose</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52335e63 ">To create authorization form data uses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52335e63 ">Create and Edit access on Authorization Form Data Use</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Data Use Legal Basis**.
    1. On the Data Use Legal Basis list page, click **New**.
    2. Enter a descriptive name.
    3. Enter a source name that identifies a legal regulatory authority.
    4. Save your changes.
2. From the App Launcher, find and select **Data Use Purposes**.
    1. On the Data Use Purposes list page, click **New**.
    2. Enter a descriptive name.
    3. Select the Data Use Legal Basis record created in Step 1.
    4. Save your changes.
3. From the App Launcher find and select the data use purpose that you created in the previous step.
    1. Go to the Related tab.
    2. In the Authorization Form Data Use section, click **New**.
    3. Enter a name.
    4. Select the authorization form that you created in [Add Disclosures for Applicant Consent in Automotive Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_authorization_form.htm&type=5&language=en_US).
    5. Save your changes.
    6. On the data use purpose record, go to the Details tab, and select **Is Active**.
    7. Save your changes.