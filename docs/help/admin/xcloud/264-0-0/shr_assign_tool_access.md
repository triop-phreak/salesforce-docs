---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59c8b68f76873cfaf754ba3abb68c0d9584c2b3d33962ef5492068cd428ef985
title: Assign Access to the Security Health Review Tool
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_assign_tool_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_assign_tool_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 634308f08a309be31d26de8e839d4957fa59fa6a576cea94280f603a285dc099
description: "Control who can view and manage Security Health Review reports and findings using two dedicated system permissions: View Health Assessments and Manage Health Assessments."
products:
  - Security
release: "264"
---
# Assign Access to the Security Health Review Tool

Control who can view and manage Security Health Review reports and findings using two dedicated system permissions: View Health Assessments and Manage Health Assessments.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important

Security Health Review has moved to Salesforce Health Insights.

Your Security Health Review findings are in [Salesforce Health Insights](https://help.salesforce.com/s/articleView?id=005389434&type=1&language=en_US), with broader org health recommendations and guidance. Access it from the App Launcher.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> in <strong>Enterprise</strong> and <strong>Unlimited</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105121e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105121e74 ">To configure permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105121e74 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

Access to Security Health Review is limited to Signature Success customers.

Security Health Review uses two system permissions:

 
| Permission | What it allows |
| --- | --- |
| **View Health Assessments** | View reports, generate reports, download PDF and CSV, track remediation status, view findings and compliant controls, use the Health Assessments Agent. |
| **Manage Health Assessments** | Everything in View Health Assessments, plus: disposition findings, reclassify dispositions, remove dispositions. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note

The **Manage Health Assessments** permission includes all capabilities of **View Health Assessments**. You don't need to assign both permissions to the same user.

## Default Access

Users whose profile includes the **Customize Application** or **Modify All Data** permission have access to Security Health Review by default, with no additional configuration required for view access. The System Administrator profile includes both of these permissions by default.

All other users must be explicitly granted access using the **View Health Assessments** or **Manage Health Assessments** permission via a permission set or profile edit.

## Grant View Access

To give a user read-only access to Security Health Review:

1. In Setup, enter Permission Sets in the Quick Find box and click **Permission Sets**.
2. Click **New** to create a permission set, or open an existing one.
3. Click **System Permissions**.
4. Click **Edit** and turn on **View Health Assessments**.
5. Click **Save**.
6. Click **Manage Assignments** > **Add Assignments**, select the users to assign, and click **Assign**.

## Grant View Access Using a Profile

Alternatively, you can turn on **View Health Assessments** directly on a custom profile.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note

Editing permissions on standard profiles isn't recommended. Use permission sets to follow the principle of least privilege.

1. In Setup, enter Profiles in the Quick Find box and click **Profiles**.
2. Click the profile name.
3. Go to **System Permissions** and click **Edit**.
4. Turn on **View Health Assessments** and click **Save**.

## Grant Manage Access

To give a user the ability to disposition findings and manage dispositions:

1. In Setup, enter Permission Sets in the Quick Find box and click **Permission Sets**.
2. Click **New** to create a permission set, or open an existing one.
3. Click **System Permissions**.
4. Click **Edit** and turn on **Manage Health Assessments**.
5. Click **Save**.
6. Click **Manage Assignments** > **Add Assignments**, select the users to assign, and click **Assign**.