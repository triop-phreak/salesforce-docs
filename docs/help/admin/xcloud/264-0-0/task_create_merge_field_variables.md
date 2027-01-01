---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 270e24c4d6ece50baf662acfbcb5ee5db638bec57508488b5b7a400af2e84f6e
title: Configure Variables for Merge Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_create_merge_field_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_create_merge_field_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff354936889826fd6b19d46e9b84b171d5abf2882d41ae3e5f193fffccd2d27f
description: Configure variables that define the information that you want merge fields to insert, including field values from records related to survey invitations, participant details, company information, and custom values.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Configure Variables for Merge Fields

Configure variables that define the information that you want merge fields to insert, including field values from records related to survey invitations, participant details, company information, and custom values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24944e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24944e73 ">To configure merge field variables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24944e73 ">
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
                </li>

                <li>Read permission on the associated objects and the participant objects</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

You can add up to 25 merge field variables, excluding the variables that insert record IDs.

1. In the Survey Builder, click **Advanced Settings**, and then select **Merge Field Variables**.
2. In the Object Variables for Merge Fields section, define these variables.
    
    1. Name the associated object variable and select the object whose records are related to the invitations of this survey. Use this variable to insert field values in the related record.
    2. Name the participant object variable and select the object that stores the participant records. Use this variable to insert field values in the participant record related to the survey invitation.
    3. Save the associated object and the participant object variables.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note
    
    - If a participant doesn't have access to an object referenced by a merge field, the merge fields in email invitations don't resolve and the survey doesn’t open.
    - Polymorphic merge fields don't resolve in email invitations.
    - If the field that a merge field resolves to is empty, the survey doesn’t display any information for the merge field.
3. In the Org and Custom Variables section, define these types of variables.
    1. Create org variables that merge fields use to insert information about the company.
    2. Create custom variables with your own values that merge fields insert.
    3. Save the org and custom variables.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_example.png)

Example

If your survey gathers feedback from contacts on the case resolutions, create variables to insert custom information. For example, insert the case subject, the contact's first name, the company's name, and the service team's name.

- Create an associated object variable with the Case object.
- Create a participant object variable with the Contact object.
- Create an org variable and for the variable value, select **Name**.
- Create a custom variable and for the variable value, enter the service team's name.