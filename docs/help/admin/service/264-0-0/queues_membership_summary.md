---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2a90ce51b576b8bca75a821f960577ab3798deef13ce6d9a62753e3b9a95ddf
title: Manage Queue Membership in the User Access Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/queues_membership_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.queues_membership_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab5822ec7a2b62d31bc4d2ed9ff9a5aa962b5cb6ae818d7eb6360c8e59644aa8
description: View and manage a user’s queue membership from the user access summary.
products:
  - Service Cloud
release: "264"
---
# Manage Queue Membership in the User Access Summary

View and manage a user’s queue membership from the user access summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (<a href="https://help.salesforce.com/articleView?id=overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d116645e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116645e65 ">To create or change queues:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116645e65 ">
              <p>Customize Application </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Public List Views</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116645e65 ">To change queues created by other users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116645e65 ">
              <p>Customize Application </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Public List Views and Manage
                Users</p>
            </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip Instead of completing this task manually, get help from Setup with Agentforce. For example, tell the Setup agent, “Add user Anthony Hall to the ‘Level 2 Support’ queue.” For more information, see [User Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_user_management.htm&language=en_US).

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user, and then click **View Summary**.
3. Under the Groups and Queues section, go to the **Queue Membership** tab. You can view the user’s assigned queues.
4. To add a user to queues, click **Add**.
5. To remove a user from queues, select one or more queues, and then click **Remove**.

To help you manage queue membership more easily, you can search the list by Label and sort it by Label or API Name.