---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffa4b5d34b663c6ffeea3f07f86c88cc4d0f570c4b7fc80cbcb060c12440538c
title: Send Surveys to a Different Salesforce Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_move_survey_sandbox_production.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_move_survey_sandbox_production.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d594f008bf873e4fc04ca1aba9e49274dee5fd2e22d3e68f595998a03e66f83e
description: Use package to transfer your survey records from one Salesforce org to another, such as sending a test survey from a sandbox org to a production org.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Send Surveys to a Different Salesforce Org

Use package to transfer your survey records from one Salesforce org to another, such as sending a test survey from a sandbox org to a production org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5027e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5027e73 ">To enable managed packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5027e73 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5027e73 ">To create packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5027e73 ">Create AppExchange packages</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5027e73 ">To upload packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5027e73 ">Download AppExchange packages</td>

          </tr>
        </tbody>
      </table>

You can send a survey to a different org using a managed or unmanaged package. With a managed package, you can send multiple versions of a survey. With an unmanaged package, you can only send one version: the newest or active version of the survey.

In the new org, you can activate and archive versions of surveys installed from a package. You can also copy and clone those surveys. You can't, however, edit the content or create versions of surveys installed from a package.

1. From Setup, in the Quick Find box, enter Package Manager, and then select **Package Manager**.
2. Click **New**.
3. Define your package and save your work.
4. In the Components tab, click **Add**.
5. For component type, select **Flow Definition**.
6. Select the surveys that you want to add to another org, and click **Add to Package**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note The package manager includes branding sets, data maps, and assets associated with the surveys.
7. Click **Upload**.
8. Add more details about your package and click **Upload** again.

When you add surveys to an org using a package, the package’s namespace prefix is also associated with the survey records. To identify surveys that were added, add the Namespace Prefix field to your Surveys list view.