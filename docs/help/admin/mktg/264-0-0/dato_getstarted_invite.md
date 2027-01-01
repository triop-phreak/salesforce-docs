---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 317137edb251bbce097d763567c49f01b37a571449629b7dbbba251eb105d6e8
title: Invite a User in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_invite.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_invite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c751430fa1c1b23cd9de3b82eab5a60c948aa53099b4bd5780410308b7ac17b7
description: Invite Intelligence users to gain access to your workspace using the Access Invitation tab. Users have two weeks to accept or decline invitations. An email confirmation is sent to you when the invitation is accepted. You can view the invitation statuses in the Access Invitation tab.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Invite a User in Marketing Cloud Intelligence

Invite Intelligence users to gain access to your workspace using the Access Invitation tab. Users have two weeks to accept or decline invitations. An email confirmation is sent to you when the invitation is accepted. You can view the invitation statuses in the Access Invitation tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58598e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58598e38 ">To approve a user invitation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58598e38 ">Admins with the Manage Account Users checkbox enabled</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note A Paying Account user can’t be invited to a Partner account.

1. To the right of the navigation bar click the dropdown arrow and then **Manage Users**.
2. Click the **Access Invitations** tab.
3. To create a new invitation, click **Invite User**.
4. Enter the user's email address. To add another user to the invitation, click **Add Email Address**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note The invited users keep their original user permissions. For example, if you invite an admin user, they have admin permissions in the selected workspaces.
5. Select the workspaces you want the user to access from the drop-down menu.
6. Select the time period.
7. Click **Invite**. The user receives an email where they can accept or decline the invite.
8. To revoke an invitation, select the invitation and click **Revoke**. The user loses access to the workspaces immediately.
9. To resend an invitation, select the invitation and click **Resend**. Resending an invitation applies the original invitation settings.