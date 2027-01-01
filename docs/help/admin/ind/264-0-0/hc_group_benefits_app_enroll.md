---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43de01650f8871dde24c9915a88b92efff78c058a4f84ffdc15727b58ad252e3
title: Complete Enrollment in the Group Benefits App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_group_benefits_app_enroll.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_group_benefits_app_enroll.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fae07ff02396cbf119eb6a7c16551adc12209b7330416d9839ee53a5710239bc
description: Walk through the steps to enroll group members and dependents in selected insurance plans.
products:
  - Health
release: "264"
---
# Complete Enrollment in the Group Benefits App

Walk through the steps to enroll group members and dependents in selected insurance plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, the Insurance managed package, and the Insurance Industries Extension managed package</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119028e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119028e66 ">To use the Group Benefits workflows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119028e66 ">Industries Group Benefits User permission set</td>

          </tr>
        </tbody>
      </table>

Your Salesforce admin customizes the Group Benefits app to suit your business requirements, so your enrollment workflow can vary from what we describe.

1. Make sure an active contract is associated with the account that represents the employer offering group insurance.
2. Click the enrollment action in the Action Launcher on the Group Benefits app home page, or from a record page such as an account or opportunity.
    
    Or start the enrollment workflow from a tab on a record page such as an account.
    
    Your Salesforce admin can set up the enrollment workflow on different pages and tabs.
3. Enter group census information for enrollment.
    
    If there isn’t an enrollment census associated with the account, upload a group census in .csv format. Map the fields in the uploaded file to the corresponding Group Census Member fields. Then save the uploaded file.
4. Click **Enroll**.
    
    A notification lets you know when the enrollment request is complete.

#### See Also

- [Upload Group Census Data](https://help.salesforce.com/s/articleView?id=ind.insurance_upload_group_census_data_and_bulk_enroll_members.htm&language=en_US)