---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eff9040ca51595e5ce781ffd26f5343b2431af1d9e26cc311bf2bd0d8c1ddeca
title: Create Assessment Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_assessment_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_assessment_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 578cf64dad1c15f3196fa306d55aef8b3962f70b7cd0665530cb19419546358f
description: Capture and organize essential details about the assessment questions in your prescreening eligibility checklist.
products:
  - Life Sciences
release: "264"
---
# Create Assessment Questions

Capture and organize essential details about the assessment questions in your prescreening eligibility checklist.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d164691e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164691e66 ">To add and manage data for clinical trials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164691e66 ">
              <p style="margin-bottom:0;">Clinical Trial Manager</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Assessment Questions**.
2. Click **New**.
3. Specify these details.
    1. Enter the name of the assessment question.
    2. Select the data type of the assessment question.
    3. Select the category of the assessment question.
    4. Enter the question text. For example, enter Are you on any medication?
    5. Enter Response Values. For example, enter Yes and No on separate lines.
        
        Response Values are required for the data types Radio, Radio Group, Select, and Multi-select.
    6. To make the question available to OmniScript, select **Active**.
    7. If necessary, complete the other fields on the New Assessment Question page.
4. Save your changes.