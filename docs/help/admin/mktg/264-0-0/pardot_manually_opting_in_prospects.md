---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94668dbeda18143c8623b5edc3c622dfb68335f4778caffc2cac1666017658ce
title: Manage Prospect Mailability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_manually_opting_in_prospects.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_manually_opting_in_prospects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 411163f9bcbfd80719269f42f10e87c70ebbf2912203fea01dac86bcae5b2753
description: You can view and edit a prospect’s mailability status on their prospect record in Account Engagement. If a prospect asks to be opted in or out, you must complete their request manually. You can also use the Do Not Email field to suppress prospects from marketing emails.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Manage Prospect Mailability

You can view and edit a prospect’s mailability status on their prospect record in Account Engagement. If a prospect asks to be opted in or out, you must complete their request manually. You can also use the Do Not Email field to suppress prospects from marketing emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Opting in an unsubscribed prospect who hasn’t explicitly requested to be opted in violates the Account Engagement [Permission-based marketing policy](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Agreements/product-specific-terms/mc-account-engagement_permission-based-marketing-policy.pdf).

- **[Prospect Mailability Status](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_mailability.htm&release=264.0.0&type=5)**  
    To give you insight into which emails prospects can receive from Account Engagement, all prospect records include a mailability section. Prospect mailability depends on a few factors, including opt-in status and previous email bounces.
- **[Manually Change a Prospect’s Opt-In Status](https://help.salesforce.com/s/articleView?id=mktg.pardot_manual_opt_in_synced_prospect.htm&release=264.0.0&type=5)**  
    If a prospect asks to be opted in or out of receiving marketing emails, you can complete their request manually. When a prospect syncs with Salesforce, Account Engagement records the opt-in status from the most recently updated record.
- **[Reset Bounces on a Prospect Record](https://help.salesforce.com/s/articleView?id=mktg.pardot_email_bounce_reset.htm&release=264.0.0&type=5)**  
    When a receiving email server can’t deliver a message, the message is bounced back to Account Engagement. Depending on the reason, the returned email is recorded as either a hard or soft bounce. A prospect can have one hard bounce or up to five soft bounces before their mailability status becomes Undeliverable. After you resolve a bounce issue, you can reset the bounce count on a prospect’s record.
- **[Suppress Prospects from Receiving Emails](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_suppression.htm&release=264.0.0&type=5)**  
    To avoid emailing prospects too often or sending irrelevant content, use one of the suppression tools available in Account Engagement. You can suppress many prospects at once with a static or dynamic suppression list or suppress them individually by editing the prospect record.
- **[Help Prospects Resubscribe to Account Engagement Emails](https://help.salesforce.com/s/articleView?id=mktg.pardot_prospect_resubscribe_parent.htm&release=264.0.0&type=5)**  
    Set up an automated prospect resubscribe prompt for your forms to let unsubscribed prospects opt back into receiving your marketing emails. After you enable Prospect Resubscribe and choose an email template, we ask unsubscribed prospects if they want to receive a resubscribe email when they fill out a form. An Account Engagement admin can customize the default resubscribe messaging globally, and a marketing user can control the messaging on individual forms. Prospect Resubscribe isn’t available for form handlers.

#### See Also

- [How Sync Behavior Works](https://help.salesforce.com/s/articleView?id=mktg.pardot_sync_behavior_works.htm&release=264.0.0&type=5 "Most prospect fields can be configured to control whether the Account Engagement value or the Salesforce value is primary.")
- [Permission Based Marketing Policy](http://www.pardot.com/legal/permission-based-marketing-policy/)