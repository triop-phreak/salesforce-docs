---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c00aea70d6a26650c690b56ac20f58dc13b4cefb2c3a4c306a068bdbcf967751
title: Set Up Research Study Randomization with Custom Implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_randomization_custom_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_randomization_custom_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29c4fd62071a8ea33c0162d1575ae76494789f28c651bc54d7bf9bed2ed33536
description: Help your users implement randomization by using a custom algorithm type.
products:
  - Life Sciences
release: "264"
---
# Set Up Research Study Randomization with Custom Implementation

Help your users implement randomization by using a custom algorithm type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32347e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32347e66 ">To create records in a research study:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32347e66 ">Clinical Trial Manager</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Research Study Randomizations**.
2. Click **New**.
3. Enter a name for the research study randomization.
4. Select the research study that the randomization is associated with.
5. For algorithm type, select **Custom**.
6. Enter a description for the Research Study Randomization.
7. Select the **Randomization Assigns Candidates to Groups** option.
    
    You can store the association between Research Study Candidate and the Assigned Research Study Comparison Group as a record in the Research Study Comparison Group Candidates.
8. Enter the apiName of the flow that you created for Randomization in the Algorithm Flow Definition. You can create an autolaunch flow with input parameter as researchStudyCandidateId and output parameter as researchStudyComparisonGroupId.
9. For status, select **Active**.
10. Save your changes.