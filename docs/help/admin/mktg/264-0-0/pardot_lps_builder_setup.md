---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7dc59b6dfa8ded9acc89872578ed14348afa80b0e68191eade4bf1c84690dca
title: Set Up the Enhanced Landing Page Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_lps_builder_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_lps_builder_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2970074c19b1d49dd72e0ad2abdd8603599c1a8258f08f017abd17011f19e51f
description: The enhanced landing page experience is automatically enabled at the same time as the enhanced email experience. If you’ve already set up one of these features in Account Engagement, no other setup is needed.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Set Up the Enhanced Landing Page Experience

The enhanced landing page experience is automatically enabled at the same time as the enhanced email experience. If you’ve already set up one of these features in Account Engagement, no other setup is needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87152e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87152e59 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87152e59 ">
              <p>Assign Permission Sets</p>
              <p>and</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87152e59 ">To configure CMS in the Digital Experiences app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87152e59 ">
              <p>Salesforce admin role </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;"> Create CMS Channels and Workspaces system
                permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Marketing Setup, in the Quick Find box, enter Content, and then select **Content Setup**.
2. Review the prerequisites, and complete any that are missing.
3. To create the permission set that allows users access to the email and landing page experiences, click **Create Permission Set**, review the details, and save.
    
    If the Create button is inactive, the permission set has already been created. Skip to the next step.
4. To open the permission set, click **Manage Assignments**.
5. From the Create Account Engagement Content permission set page, click **Manage Assignments**.
6. Select the users who need the permissions, and click **Assign**.
7. Back in Marketing Setup, follow the steps to create a CMS workspace and channel.
    
    The selected channel is used in the drag-and-drop builders for enhanced email and landing pages.
8. Encourage users to add the Landing Pages tab to their Account Engagement Lightning App toolbar.

Users with the Create Account Engagement Content permission set can now create and edit landing pages. To publish a landing page, a user must have an admin or marketing user role.

#### See Also

- [Set Up Enhanced Email in Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_setup_main.htm&release=264.0.0&type=5 "To set up the enhanced email experience for interactive and engaging email design, we recommend that a Salesforce admin and an Account Engagement admin work together.")
- [Configure Digital Experiences for Enhanced Email](https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_setup_cms.htm&release=264.0.0&type=5 "When you send enhanced email with Account Engagement, you can use the Digital Experiences app as a unified image repository. Digital Experiences offers a CMS workspace where you can save files and control user access and a CMS channel where those files can be published. When you use Digital Experiences with enhanced email, the images published to your channel become available while marketers are building emails.")