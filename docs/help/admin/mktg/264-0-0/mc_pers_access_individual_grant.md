---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7b8d611e06c15b38bdd428113db654626002369b2146ae16911ff89ddef690f
title: Grant Personalization Access to an Individual Salesforce Employee
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_access_individual_grant.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_access_individual_grant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20089ccf1aa85755cf6a82768da11a7ac884fdb2a4543dccb559173823d45cd9
description: You can authorize individual Salesforce Customer Support employees to access your site to assist with support, configuration, and strategy. Add each individual separately, and customize the role and duration. After the selected duration is over, you can grant access again. Salesforce employees who have been granted access to an account can’t configure identities.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Grant Personalization Access to an Individual Salesforce Employee

You can authorize individual Salesforce Customer Support employees to access your site to assist with support, configuration, and strategy. Add each individual separately, and customize the role and duration. After the selected duration is over, you can grant access again. Salesforce employees who have been granted access to an account can’t configure identities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67204e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67204e38 ">To grant access to an individual: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67204e38 ">Administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. From the main navigation, select **Security** | **Grant Access**.
2. Under Individual Salesforce Employee Access, click **Add Success Manager**.
3. Enter the Salesforce email address of the individual who needs access.
4. Select the date when access expires, with a maximum duration of 1 year.
5. Under Account Permissions, select Account Admin to grant full access to all datasets in your account, or select Role next to the specific datasets.
6. Click **Save**.