---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42004d406f550c83e037fe4418597ee21603c2d229bd0dcc6663c0d8667c12f3
title: Create Vetting Evaluations for a Selected Applicant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_create_vetting_evaluations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_create_vetting_evaluations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74ba71fcd0dcb3a84f89ae36a5c24283098b2b6024a5ddae7c24dfa876f21794
description: After a selected applicant accepts the tentative offer, create vetting evaluations for them. Add an action plan to a vetting evaluation to include the assessment tasks to be performed for a vetting procedure.
products:
  - Public Sector
release: "264"
---
# Create Vetting Evaluations for a Selected Applicant

After a selected applicant accepts the tentative offer, create vetting evaluations for them. Add an action plan to a vetting evaluation to include the assessment tasks to be performed for a vetting procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47310e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47310e60 ">To create vetting evaluations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47310e60 ">Talent Recruitment Management Specialist Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47310e60 ">To create action plans and include assessment tasks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47310e60 ">
              <p dir="ltr">Dynamic Assessment Access</p>
              <p dir="ltr">AND</p>
              <p dir="ltr">Industries Assessment</p>
              <p dir="ltr">AND</p>
              <p dir="ltr">Action Plans</p>
              <p dir="ltr">AND</p>
              <p style="margin-bottom:0;" dir="ltr">Talent Recruitment Management Specialist Access</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, work with your admin to set up action plan templates for each vetting procedure that you must conduct for the selected applicant.

1. From the App Launcher, find and select **Talent Recruitment Management**.
2. From the app’s navigation menu, select **Vetting Evaluations**, and then click **New**.
3. In Reference Record, search for and select the relevant recruitment requisition, position, or job position.
4. In Subject, search for and select the applicant’s person account.
5. Select **Not Started** as the status.
6. Search for and select the application form that this vetting evaluation is related to.
7. Select an effective start date for the vetting evaluation.
8. Save your changes.
9. Create an action plan for the vetting evaluation.
    1. Click the **Action Plans** tab, and on the Action Plans list, click **New Plan**.
    2. Enter a name for the action plan and select a start date.
    3. Select the action plan template for an applicable vetting procedure.
    4. Click **Next**, and then save your changes.
10. Relate the vetting evaluation to the employment offer.
    1. From the app’s navigation menu, select **Employment Offer Vetting Evaluations**, and then click **New**.
    2. Enter a name for the record.
    3. Select the vetting evaluation and the related employment offer.
    4. Save your changes.
11. Similarly, create additional vetting evaluations for the applicant.