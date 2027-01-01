---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52d5f4eb00286975951800073e877c776edea885c1f66ea98a4930889984c139
title: Control How Your Captured Emails Are Shared
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_share_with_everyone.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_share_with_everyone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 598f5bd1dd95228a803ffa0ba44b7e5ca584e8e52a23c99c6d8ee5146b4e5a46
description: Choose how to share email data that Einstein Activity Capture adds to the activity timeline of related Salesforce records. Share with all users, Chatter groups, or no one.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Control How Your Captured Emails Are Shared

Choose how to share email data that Einstein Activity Capture adds to the activity timeline of related Salesforce records. Share with all users, Chatter groups, or no one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42441e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42441e38 ">To view and change your sharing settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42441e38 ">Use Einstein Activity Capture</td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Some Sales Cloud Einstein features generate business-related insights using emails captured by Einstein Activity Capture, including emails that aren’t shared. However, the content of the emails and the usernames associated with them are hidden. Einstein Opportunity Insights and Einstein Automated Contacts are the Sales Cloud Einstein features that use these private emails.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important If Sync Email as Salesforce Activity is enabled, synced emails and events follow the activity sharing rules configured for your org. Activity Sharing procedure described here is no longer applicable.

Sharing for calendar events is managed by your Salesforce admin. You can’t adjust or control how events are shared to the activity timeline.

1. From your personal settings, enter Sharing Settings in the Quick Find box, and then select **Sharing Settings** under Einstein Activity Capture.
2. Click **Change**.
    
    If your admin chose to enforce the Don’t Share setting, you can’t change the sharing setting. However, you can still share individual emails and events, and respond to sharing requests from other users.
3. Select how you want to share your emails and events.
    
    When activities are shared with everyone, others see full email and event details. When activities aren’t shared with everyone, others see basic details, such as dates and names, and can request full access from the activity owner. “Everyone” means all Salesforce users at your company, unless your admin changed it to mean only Einstein Activity Capture users. To share with Chatter groups, the group owner has to add the **Enable email and event sharing** option to the group. If you share with Chatter groups, you can choose up to 20 private or unlisted Chatter groups.
    
    When Sync Email as Salesforce Activity isn’t enabled, Einstein Activity Capture sharing settings apply globally to all connected accounts, including any secondary accounts you've added. If you select **Share with Everyone**, emails from your secondary or personal accounts can be visible to others. Before you connect a personal or secondary mailbox, review your sharing settings and your org default settings. To keep sensitive accounts private, select **Don't Share**, or search for Excluded Addresses in your personal settings to exclude specific email addresses.
    
    ![Sharing settings for users](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/aac/aac_changeSharing_user_default.png)

Your sharing setting, which overrides the default sharing set by your Salesforce admin, is applied to all your emails and events, except the ones that you individually set sharing for. To set sharing setting for an individual email or event, find the email or event on the activity timeline and select a new sharing setting. To share individual emails and events, you need access to Chatter.

![Sharing setting for event](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/aac/aac_changeSharing.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important All senders and recipients own an email. All guests own an event. Only the owner of an email or event can control how its full contents are shared in Salesforce. If multiple people own an email or event, the most permissive settings win. For example, you share an email with three groups. Your colleague shares the email with two other groups. The email is shared with all five groups.

#### See Also

- [Set Up a Group for Sharing Activities](https://help.salesforce.com/s/articleView?id=sales.aac_set_up_a_group_for_sharing.htm&release=264.0.0&type=5 "The group’s owner or manager can enable email and event sharing for private and unlisted Chatter groups. Then, Einstein Activity Capture users within the group can share their emails and events with all group members.")
- [Automate Your Workflow with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_use_eac.htm&release=264.0.0&type=5 "Einstein Activity Capture reduces manual data entry and provides a complete view of your relationship history. Connect your Microsoft or Google account to Salesforce to capture emails and calendar events and relate them to your sales records automatically. Manage your privacy settings to control how activity data appears to teammates while ensuring customer interactions remain current.")