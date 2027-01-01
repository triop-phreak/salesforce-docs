---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06c8dd3bc43540dbfabc44915a5d4ce750625d706cf2abdc33824adc4721e60d
title: Assign Permission Sets for AI-Powered Summarization in Complaint Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_assign_permission_set_to_complaint_summary_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_permission_set_to_complaint_summary_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e7b8953463fd28847a278b9a48c6e61e26e985716914c21eb2c3d2866414138
description: To use the AI-powered summarization in Compliant Management, assign the Einstein Summary and Prompt Builder permission sets to your users.
products:
  - Financial Services
release: "264"
---
# Assign Permission Sets for AI-Powered Summarization in Complaint Management

To use the AI-powered summarization in Compliant Management, assign the Einstein Summary and Prompt Builder permission sets to your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience.</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions where Financial Services
                Cloud and FSC Service Einstein Add-On are enabled.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d171299e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171299e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171299e69 ">
              <p>Assign Permission Sets</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171299e69 ">To assign object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171299e69 ">
              <p>Manage Profiles and Permission Sets</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To share case feed with community users, enable Digital Experience in the org. Add Visibility to the Get Case Feed fields in the prompt flow output and replace Internal with !IterateOverCaseFeeds.Visibility in the prompt instructions. Feeds marked internal are visible only to internal users.

1. Assign permission set licenses.
    1. From Setup, in the Quick Find box, enter Users, then click **Users**.
    2. Select a user.
    3. In Permission Set License Assignments, select **Edit Assignments**.
    4. From Available Permission Sets, select and add **FSC Service**, **FSC Service Einstein**, **Omnistudio User**, and **Prompt Template User** permission sets to Enabled Permission Sets.
    5. Save your changes.
2. Assign object permissions.
    
    [Assign Complaint Management Permissions to Users](https://help.salesforce.com/s/articleView?id=ind.fsc_assign_permissions_to_users.htm&type=5&language=en_US)