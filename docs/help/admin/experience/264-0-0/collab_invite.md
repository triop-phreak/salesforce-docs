---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1c32a97f5cf143caad1e80407319183fbba4727cc42400fac8e36a23642a11e
title: Invite People to Join Chatter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_invite.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_invite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a72e8a4e572241e42015f726877d4a1ca20ed1300fbf60591c1f8c1a6a9dbd08
description: If enabled by your administrator, you can invite people to use Chatter who also work for your company but don't have Salesforce licenses.
products:
  - Experiences
release: "264"
---
# Invite People to Join Chatter

If enabled by your administrator, you can invite people to use Chatter who also work for your company but don't have Salesforce licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30095e81">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30095e81 ">To invite people to Chatter:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30095e81 ">Allow Invitations</td>

        </tr>
      </tbody>
    </table>

Invited users can view profiles, post on their feed, and join groups, but they can't see your Salesforce data or records.

You can [invite users](https://help.salesforce.com/s/articleView?id=experience.collab_invite.htm&release=264.0.0&type=5 "If enabled by your administrator, you can invite people to use Chatter who also work for your company but don't have Salesforce licenses.") from the People tab or when adding members to a group.

Also, you can add customers to private groups that you own or manage.

To invite people to Chatter:

1. On the Chatter page, click **Invite Coworkers!**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)
    
    Note You can invite only people with email addresses in your company's domains.
    
    Portal users can't send invitations.
2. To send invitations from Chatter, enter email addresses and click **Send**.
3. To send invitations using your own email account, click **send your own email invitation**.
    
    If you have set a default email client, an email with an invitation link opens in your mail program. Otherwise, you see an invitation link that you can copy and paste into an email.

You can also invite coworkers to join a public group, even if they don't use Chatter yet. Owners and managers of private groups can send invitations. If customer invitations are enabled, owners and managers can also invite customers. When someone accepts an invitation to join the group, they join Chatter as well.

1. Click the **Groups** tab, and click a group name.
2. In the Manage Members section on the group detail page, click **\+ Add** next to a member’s name to add them to the group. You can also search for members.
    
    If you’re the group owner or manager, you can also click **Add/Remove Members**, then click **Invite them to Salesforce Chatter!**.
3. Enter email addresses, and click **Send**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note If a user doesn't accept the invitation within the first day, Chatter sends an email reminder the second day. If the user doesn't accept that invitation, Chatter sends another reminder the following day.

A user has up to 60 days to accept an invitation to join Chatter. If during that time, an administrator deselects Allow Invitations or removes the user's domain from the list, the user can't accept the invitation.

When delegated authentication single sign-on is enabled in your organization, invited users bypass the password registration page. If their username exists, they can’t accept the invitation.

#### See Also

- [Chatter Customers in Private Groups](https://help.salesforce.com/s/articleView?id=experience.collab_external_overview.htm&release=264.0.0&type=5 "Chatter customers are people outside your company's email domains. Customers can see only the groups they're invited to. They can interact only with members of those groups. Customers can’t see any Salesforce information.")