---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 916fc13d6b97c7715a7ff24f7cc2713d49596cd5c9d7f9c7ad015d51b6b73fda
title: Add Site Contributors to Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_setup_contributors_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_contributors_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c797cd543107b63ff23421ba7a5a91426d841a3e0c12eeb968c713cb537f94fb
description: To let users preview landing pages in Marketing Cloud Next as authenticated users, add contributors to the Marketing Landing Pages site. Assign the Viewer role to each contributor. Site contributors must also be site members.
products:
  - Marketing
release: "264"
---
# Add Site Contributors to Marketing Cloud Next

To let users preview landing pages in Marketing Cloud Next as authenticated users, add contributors to the Marketing Landing Pages site. Assign the Viewer role to each contributor. Site contributors must also be site members.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d72708e55">User permissions needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72708e55 ">To add contributors to a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72708e55 ">
              <p>System Administrator profile </p>
              <p>OR</p>
              <p>Be a site member</p>
              <p>AND</p>
              <p>View
                Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Set Up Experiences</p>
            </td>

          </tr>
        </tbody>
      </table>

When you add site contributors, you choose from a list of users who are site members. Before adding site contributors, see [Add Members to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_customize_members.htm&language=en_US). Only Salesforce admins can add themselves as site contributors.

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites** under Digital Experiences.
2. Next to Marketing Landing Pages, select **Workspaces** from the Action column.
3. Select the **Administration** workspace.
4. To add contributors, select **Contributors** | **Add Contributors**.
5. Next to the users that you want to add, click **+**, and then click **Next**.
6. For each user, assign the Viewer role.
7. Click **Finish**.

#### See Also

- [Apply Role-Based Access to an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&language=en_US)