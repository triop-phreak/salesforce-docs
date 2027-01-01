---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 621329d83fc782dfcb0a693b04234a364016f2b89dc6dd7232fe98beecae0d94
title: Considerations for Enabling Shared Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/activities_shared_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.activities_shared_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cafdde7da2ebed6c24f5bba361fe9c0949babb159bd6ee3444dea11c76b451a2
description: If you enable Shared Activities, or if it’s enabled by default in your Salesforce org, you can’t disable it.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Enabling Shared Activities

If you enable Shared Activities, or if it’s enabled by default in your Salesforce org, you can’t disable it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- If a Visualforce page uses the standard controller to display Shared Activities events, use API version 26.0 or later.
- If a task or event is related to a lead, you can’t relate the activity to additional contacts.
- When more than one contact is related to an event, activity reports don’t show child events to that event if they’re assigned to users who aren’t below you in the role hierarchy.
- If you enable Shared Activities, then an activity is also related to each contact’s primary account.
- If you enable Shared Activities, the last activity date on account records is based on the activities that roll up to the account via the Related To field. However, if the Related To field is blank, the activities are based on the primary contact’s account. The last activity date for contacts and leads is based on only the activities where the contact or lead is the primary contact on the activity.
- If you enable Shared Activities, users must designate one contact as the primary contact on the activity. If you delete the primary contact, the next contact on the activity’s related list becomes the new primary contact. Or you can manually edit the activity to select a primary contact. Lists and reports display primary and secondary contacts differently.
- Keep in mind that if you enable Shared Activities and you delete an activity such as a task or event, the WhatId and WhoId fields on the activity record are empty. If you restore the deleted activity, the values in the WhatId and WhoId fields are restored.
- If an invitee’s event is deleted, the values in the WhatId and WhoId fields on the invitee’s event record persist. If an organizer’s event is deleted, the corresponding events of the invitees are deleted and the values in the WhatId and WhoId are also deleted. The WhatId and WhoId values also persist after event deletion in other scenarios.
- When you select Save & New from a task or event, only the primary contact is added automatically to the new record. Be sure to add any additional contacts, as needed.
- If you don’t enable Shared Activities, custom reports based on activity relationships:
    - Show only invitees to an event but not the organizer.
    - Don’t show events to which no one has been invited.
- If you don’t enable Shared Activities, custom report types that use activity custom lookup field relationships aren’t supported.
- If you don’t enable Shared Activities and a sales rep sends an email to multiple contacts, Salesforce creates a closed task for each contact. As a result, Salesforce creates duplicate records instead of just one task corresponding to the email.
- If your activity sharing setting is set to Private, users with access to parent records have read-only access to your activities.
- When Shared Activities is enabled in Salesforce Classic, changes to the WhoId field made via Apex before triggers or workflows aren't saved.