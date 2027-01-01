---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db0a6e7e099f6be5b2c284d8e76dbe331d9d20e0d6c4b738cd4511914c917775
title: Review the Application Form Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_review_the_application_form_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_review_the_application_form_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd292e34d270ded43f71cd42ab8ef8ead02a077d170da583657782777025591b
description: When the stage of the party profile record is Completed, the applicant record that’s associated with the party profile record is set to Approved. When all the applicant records are approved, the application form record that’s associated with the applicant records is set to Approved.
products:
  - Financial Services
release: "264"
---
# Review the Application Form Status

When the stage of the party profile record is Completed, the applicant record that’s associated with the party profile record is set to Approved. When all the applicant records are approved, the application form record that’s associated with the applicant records is set to Approved.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177866e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177866e66 ">To review the application form status:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177866e66 ">Financial Services Cloud Extension OR FSC Sales</td>

          </tr>
        </tbody>
      </table>

The Onboarding: Check Party Profile Status and Update Applicant Stage flow, checks whether the status of the party profile is Completed. If the status is Completed, the flow updates the stage of the associated applicant record to Approved. Otherwise, the flow updates the stage of the applicant record to Rejected. Similarly, the Onboarding: Check Applicant Stage and Update Application Form Stage flow, checks whether all the applicant records for an application form are Approved or Rejected. If the applicant records are approved, the flow updates the stage of the associated application form record to Approved. Otherwise, the flow updates the stage of the application form record to Rejected. When the application form stage is set to Approved, the onboarding process is complete.

1. From the App Launcher, find and select **Onboarding**.
2. Click the **Application Forms** tab.
3. Review the Application Form stage.