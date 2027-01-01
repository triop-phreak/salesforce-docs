---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddaaca6802653fe3b26d515aa8b766ef8f26775b4cdc00c5fbe66aa8a11a3a79
title: Select the Access Level for Merge Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_merge_fields_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_merge_fields_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d88ff0696de026ffa7828ffee5efa5b1f312ddbfed0d01118daa9b4d2dc8d12
description: Select the access level for merge fields to ensure that survey participants view only the Salesforce data that you want them to see. When a participant opens a survey, it resolves the merge fields that the participant has access to.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Select the Access Level for Merge Fields

Select the access level for merge fields to ensure that survey participants view only the Salesforce data that you want them to see. When a participant opens a survey, it resolves the merge fields that the participant has access to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8024e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8024e73 ">To select the access level of merge fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8024e73 ">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
            </td>

          </tr>
        </tbody>
      </table>

Watch this video to understand how to set up merge fields access levels.

If you aren’t able to watch the view in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/resources-global/_corporate/images/play_btn.png) Set Up Merge Fields Access Levels and Data Maps For Surveys with Salesforce Feedback Management](https://salesforce.vidyard.com/watch/RDZjHjicgb96najirv2qdf).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_important.png)

Important Merge field access levels are based on the running contexts supported by Flows.

1. In Survey Builder, click **Advanced Settings**, and then select **Merge Field Variables**.
2. In the Merge Field Access Level section, select the access level.
    
    - User Context - Enforce all user permissions: Respects the object and field-level access defined in the participant's profile and assigned permission sets.
    - System Context - Enforce record-level access: Respects the org-wide default settings, role hierarchies, sharing rules, manual sharing, teams, and territories. Doesn’t respect the participant's object permissions and field-level access set by profiles and permission sets.
    - System Context - Ignore record-level access: Considers that the participant has access to all data in your Salesforce org and resolves all merge fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note If you don’t select the access level of the merge fields for a survey, the merge fields resolve based on the access level for User Context - Enforce all user permissions. To ensure that merge field resolution is successful for guest users, it’s recommended to select System Context as the access level.
    
    When you select one of the system context access levels, a badge appears in the Survey Builder header. The badge reads: System Context. This badge helps survey creators identify the access level of the merge fields, especially when they view a survey that a package added to your org.