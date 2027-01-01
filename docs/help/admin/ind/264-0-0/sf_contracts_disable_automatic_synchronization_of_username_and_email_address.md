---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9f2dfa3dd8065236fe17ad3ef595932ae7e9f89031292ca578fbd27a067c352
title: Disable Automatic Synchronization of Username and Email Address Using Guided Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_disable_automatic_synchronization_of_username_and_email_address.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_disable_automatic_synchronization_of_username_and_email_address.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96e24ada246b3fe72869bb5869199d93e91b3eea57a008bc7546d0bbd125aff1
description: By default, when you link Salesforce to Microsoft Azure, Salesforce automatically updates your Salesforce username and email address with your Microsoft Azure account details. You can turn off this automatic update to retain the username and email address that you have used in Salesforce.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Disable Automatic Synchronization of Username and Email Address Using Guided Setup

By default, when you link Salesforce to Microsoft Azure, Salesforce automatically updates your Salesforce username and email address with your Microsoft Azure account details. You can turn off this automatic update to retain the username and email address that you have used in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4775e40">REQUIRED
              EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d4775e40 ">Available in:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4775e40 ">Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d4775e40 ">Available in:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4775e40 ">Professional, Enterprise, Unlimited, and Developer Editions</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4775e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4775e80 ">To access the Microsoft 365 and Azure Integration Guided Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4775e80 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Auth. Providers**.
2. Select the auth provider that you've configured.
3. Click the **Registration Handler** value and click **Edit**.
4. Search for the updateUser method and remove it or comment out this code.
    
    ```
    //u.email = data.email;
    //u.lastName = data.lastName;
    //u.firstName = data.firstName;
    ```
5. Save your changes.