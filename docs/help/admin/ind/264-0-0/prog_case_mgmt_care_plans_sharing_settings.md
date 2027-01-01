---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f00a1070a7c043c57a76848f08aea83e2f034cf03df7634cded1820a109dd541
title: Give Caseworkers Access to Goal and Benefit Assignments Related to Care Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_care_plans_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25b60793743b62972985c0e28ccdb68188302da8085c2ea9d5058c6fb2b45357
description: Allow caseworkers and other staff members to effectively collaborate on cases by granting them access to goal assignment and benefit assignment records related to care plans.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Give Caseworkers Access to Goal and Benefit Assignments Related to Care Plans

Allow caseworkers and other staff members to effectively collaborate on cases by granting them access to goal assignment and benefit assignment records related to care plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Care Plans. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3084e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3084e64 ">To access program and benefit management settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3084e64 ">
              <p>Advanced Program Management permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3084e64 ">To enable program and benefit management settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3084e64 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

When you work with care plans, individual privacy is important. By default, organization-wide default sharing settings for goal assignment and benefit assignment records are private for both internal and external access, which means that they’re available only to the user who created them. Although you can expand access to goal assignment and benefit assignment records by changing the sharing settings for those objects, using a sharing rule, or granting access through role hierarchies, these approaches potentially give too many people access to private individual data.

Instead, provide users access to goal assignment and benefit assignment records based on the permission level of the parent care plan that the goal assignment and benefit assignment records look up to. That way, caseworkers and other staff members can access all of the related care plan records for a client’s case, and they can easily collaborate or transfer cases among each other.

This table shows the permissions that Salesforce provides when you give users access to benefit assignment and goal assignment records based on their access to the parent record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)

Note In Public Sector Solutions, a care plan parent record can also be a business license application or individual application.

 
| Permissions For Parent Care Plan Records | Permissions for Benefit Assignment And Goal Assignment Records |
| --- | --- |
| Read | Read |
| Read and Write | Read, Write, and Delete |

Salesforce can query up to 100,000 parent records in an org.

Here’s how to give access to goal assignment and benefit assignment records based on their access to the parent record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)

Note You can disable access based on parent records at any time.

1. From Setup, in the Quick Find box, enter Program and Case Management, and then select **Program and Benefit Management Settings**.
2. Turn on Allow users to access all benefit assignment and goal assignment records when the user has access to the benefit assignment and goal assignment’s parent records.