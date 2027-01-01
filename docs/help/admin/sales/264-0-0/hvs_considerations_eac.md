---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6073b27f78501b6ef010cb5731a0fb5f2b0bed084b84764373f4c1862842420b
title: Einstein Activity Capture Considerations for Sales Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_considerations_eac.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_considerations_eac.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b42ad43117a99c8bdde26eb0f94fa6ffb7055bdecea5db0e96aa080c22d3e21
description: Learn about general considerations for setting up Sales Engagement.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Einstein Activity Capture Considerations for Sales Engagement

Learn about general considerations for setting up Sales Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

## Einstein Activity Capture

- It can take up to 24 hours after the initial setup and sync between Einstein Activity Capture and your connected account before you see data in standard reports.
- Depending on which authentication method you use to connect Salesforce to your email and calendar application, Einstein Activity Capture users are prompted to [connect their email and calendar to Salesforce](https://help.salesforce.com/s/articleView?id=sales.aac_connect_additional_accounts.htm&type=5&language=en_US) or accept terms of service.
- To connect an account, Einstein Activity Capture users who don’t use Inbox must be in an active configuration.
- Turning on Einstein Activity Capture in Government Cloud and Government Cloud Plus organizations can send data outside the authorization boundary. Contact your Salesforce account executive for more details.
- For events and contacts to sync, the connected email account must be the user’s primary account (the email account on their Salesforce user record). It must not be an email alias, and it must be in the user principal name (UPN) format.
- Einstein Activity Capture works with all Salesforce-supported languages. But only ASCII characters are supported in email addresses.
- Einstein Activity Capture users can’t delete emails that Einstein Activity Capture adds to Salesforce. Admins can [delete past emails and events](https://help.salesforce.com/articleView?id=aac_data_policy_delete_activity.htm&language=en_US) that include a specific person based on their email address or username.
- If you use Salesforce Essentials Email-to-Case, make sure that the email address you use to connect to Salesforce is different from the one that you use to connect Einstein Activity Capture to Salesforce.
- You can’t use Einstein Activity Capture and Lightning Sync at the same time.
- If using Lightning Sync or a version of Einstein Activity Capture without sync, we remove old configurations and settings before you create an Einstein Activity Capture configuration.
- When opportunities have no overdue tasks and Einstein Activity Capture is enabled, the alerts on Opportunity Kanban aren’t shown.
- Einstein Activity Capture included with Sales in Unlimited Edition provides analytics reporting using the CRM Analytics platform. When using this functionality, your license doesn't allow you to:
    - Build custom analytics apps or dashboards
    - Upload, access, or connect external data using the API with the exception of datasets provided with Sales Cloud Einstein
    - Import data from Salesforce standard or custom objects that aren’t included in this feature
- Contact sync doesn’t support Outlook categories, so contacts labeled with a Salesforce\_Sync category that don’t exist in a contacts subfolder of the same name don’t sync with Salesforce. To avoid this issue, disable contact categories and select the Salesforce\_Sync folder for new contacts in Outlook. See [EAC - New Contacts Created In Outlook with ‘Salesforce\_Sync’ Category Do Not Sync to Salesforce](https://issues.salesforce.com/issue/a028c00000j5kg9AAA/eac--new-contacts-created-in-outlook-with-salesforce_sync-category-do-not-sync-to-salesforce).
- When opportunities have no overdue tasks and Einstein Activity Capture is enabled, the alerts on Opportunity Kanban aren't shown.

- When Einstein Activity Capture is disabled, email tracking isn’t displayed in Lightning Experience for emails sent from the Outlook or Gmail integration that aren’t part of a cadence.
- To stop capturing the emails of a specific user, add them to an Einstein Activity Capture configuration with emails disabled. Sales Engagement permission sets have the “Use Inbox” permission enabled by default. Users with the "Use Inbox" permission enabled can’t be in a configuration that has email disabled because some Inbox features require email data. You can clone one of the standard Sales Engagement permission sets, disable the “Use Inbox” permission, and enable the “Use Einstein Activity Capture” permission. Then, assign the permission set to users whose emails you don’t want captured. Add those users to a configuration that has emails disabled.