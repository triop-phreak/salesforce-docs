---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff856b7863017e3fda065e1a1fe3c143c29da24a0070164a9150044e5d6a8f60
title: Email-to-Case Threading Limitations & Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/email_threading_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.email_threading_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f40171450a980099abbb177656052635aac2fb1941281e8618092c6f9df09a5a
description: Review limitations and considerations related to email threading in Email-to-Case.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Email-to-Case Threading Limitations & Considerations

Review limitations and considerations related to email threading in Email-to-Case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.customizesupport_email_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce editions and user interfaces that support Email-to-Case.">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Salesforce is transitioning to Lightning threading, a secure method that combines header-based and token-based threading. Ref ID threading is in maintenance-only mode. We strongly recommend that you enable the Disable Ref ID and Switch to Lightning Threading release update. For help, see [Update to Lightning Threading for Email-to-Case](https://help.salesforce.com/s/articleView?id=service.customizesupport_email_thread_update.htm&release=264.0.0&type=5 "Lightning threading is a secure method used by Email-to-Case to associate emails with related cases. To switch to Lightning threading from Ref ID threading, you’ll enable a release update, update your Email-to-Case settings, and update any email templates and custom code that rely on older threading methods.").

## General Considerations

- If you have more than one email routing address, ask your customers to email only one address at a time, and not to include more than one routing address in their email thread. Sending an email to multiple Email-to-Case routing addresses causes unexpected results, and this use case isn’t supported.
- When two cases are merged, all additional incoming emails are associated with the parent case even if they pertain to the newly merged child case. The service rep performing the merge decides which case becomes the parent case.

## Ref ID Threading

If Lightning threading or email header-based threading isn’t enabled in your org:

- Responses to case email alerts aren’t added to the case feed.
- Incoming email responses that are missing a Ref ID—often caused by the customer modifying the email subject—aren’t added to an existing case. Instead, a new case is created.
- Spaces and new lines may be added before and after the Ref ID.

## Email Header-Based Threading

- In Winter ’23 and later, email alerts contain the information needed for threading. When you enable email header-based threading, Email-to-Case adds replies to the alert to the case feed. In a pre-Winter ’23 org, if a case email alert was sent before email header-based threading was enabled, incoming responses to the alert aren’t added.
- If you use an email relay that changes the Salesforce-generated Message-ID, the relay must also move the original Message-ID into the References header to maintain the threaded conversation.
- If you use an email exchange, custom mail transfer agent (MTA), or third-party client, it must maintain the References and In-Reply-To header values. Removing or modifying them can cause new cases to be created.

## Lightning Threading

- Caution your customers against modifying the email subject when replying. Depending on the email client, changing the subject can remove email threading tokens and cause new cases to be created.
- Avoid using multiple threading tokens in an email, since that can lead to uncertain behavior. If you’re trying to move an email to another case, use the Move Email action.
- Incoming responses to pre-Summer ’20 emails that were sent from the case feed email composer aren’t added to the case.
- When Lighting threading is in use, emails sent from a case are associated with that case. If a rep wants to reply but create a new case, they must compose a new email, copy in the reply email body, and send the new email to the support address.
- If your org ID changes—for example, if you refresh a sandbox—the Case Thread Token associated with the original org ID is no longer valid.

## Threading in Salesforce Classic

If you’re using Salesforce Classic and you switch from Ref ID threading to Lightning threading, here’s what to expect.

- Threading tokens aren’t added automatically to emails sent in Salesforce Classic. To insert a threading token into an email, use an email template that includes the {{{Case.Thread\_Token}}} merge field.
- If a token isn’t found in an incoming email, Email-to-Case defaults to header-based threading.
- The Ref ID merge field in email templates, Case.Thread\_Id, no longer gets evaluated, while the threading token merge field, Case.Thread\_Token, is still evaluated correctly.

Overall, changes to the Salesforce Classic user experience are minimal. You can switch to Lightning Experience, use Salesforce Classic email templates with {{{Case.Thread\_Token}}}, or proceed with only header-based threading.

## Alternatives to Lightning Threading

The Messaging.InboundEmailHandler Apex interface lets you further customize email matching by creating your own custom Apex email service, but we don’t recommend this approach. Lightning threading is the newest and most secure option and includes email header-based threading.

#### See Also

- [Threading Automated Case Emails](https://help.salesforce.com/s/articleView?id=service.customizesupport_email_thread_automated.htm&release=264.0.0&type=5 "When Lightning threading is enabled, the case feed shows case emails sent by service reps or AI agents, and incoming responses to those emails. You can also configure Email-to-Case so the case feed includes certain automated case emails, such as emails sent by auto-response rules or Apex.")