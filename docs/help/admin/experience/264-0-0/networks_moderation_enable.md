---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c9bdfb6dc58a174e492fb31d751e2e3a25214cd1dab4ca10eea9f3a92b655e6
title: Enable Members to Flag Items in Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_moderation_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_moderation_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8b074f94e2110f66c735fee62b3df2704bf395e1e22e800d14d6d66ba9864a5
description: Turn on flagging for your Experience Cloud site to let members flag posts, comments, files, and messages that they deem inappropriate.
products:
  - Experiences
release: "264"
---
# Enable Members to Flag Items in Your Experience Cloud Site

Turn on flagging for your Experience Cloud site to let members flag posts, comments, files, and messages that they deem inappropriate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61686e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61686e72 ">To allow members to flag items:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61686e72 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Is a member of the Experience Cloud
                site</p>
            </td>
          </tr>
        </tbody>
      </table>

If you haven’t already, [install the Salesforce Communities Management (for Communities with Chatter)](https://help.salesforce.com/s/articleView?id=experience.networks_reporting_dashboards_package.htm&release=264.0.0&type=5 "The Salesforce Communities Management packages give community managers an essential starter set of dashboards and reports to keep tabs on activity and engagement directly in Experience Workspaces.") package from AppExchange.

The Allow members to flag content preference enables:

- Members to flag posts, comments, and files using the Flag as inappropriate option.
- Members to flag messages from within the Experience Cloud site on their My Messages page in Chatter. If a member has turned on email notification for messages, they can also flag the message directly from their email. Members can only flag messages that are sent from sites they’re members of.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note Messages can’t be flagged in partner or customer portals, your internal org, or from the Salesforce mobile app.
- Group owners and managers to moderate the groups they own or manage.

This setting isn’t required to flag or moderate items using the API.

1. Open Experience Workspaces.
2. Click **Administration** | **Preferences**, then select **Allow members to flag content**.
3. Click **Save**.

If you want to create custom advanced moderation logic for your Experience Cloud site, you can create triggers that flag content. Custom triggers run behind the scenes and don’t require you to allow your members to flag content.

#### See Also

- [Assign a Moderator](https://help.salesforce.com/s/articleView?id=experience.networks_moderator_assign.htm&release=264.0.0&type=5 "Make one or more people moderators in your Experience Cloud site so they can keep an eye on its content.")