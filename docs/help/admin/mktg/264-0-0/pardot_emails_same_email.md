---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61f111ea4eae743d35960d4ba72cd5637f5561fca4d92b2b04982b66d123eb4f
title: When Prospects Can Receive an Email Template More Than One Time
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_emails_same_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_emails_same_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1806f4832e5745f55ddb73a305095f685746f605f483c70afa1ddb2f9d9f36e6
description: Most of the time, it’s possible for a prospect to receive the same email template more than one time. There are a few scenarios in which we prevent prospects from receiving the same email template again.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# When Prospects Can Receive an Email Template More Than One Time

Most of the time, it’s possible for a prospect to receive the same email template more than one time. There are a few scenarios in which we prevent prospects from receiving the same email template again.

## Prospects Receive the Same Email Template More Than One Time

- Engagement Studio program emails—If your business unit was created after December 5, 2012 and the prospect has already received the email template, the program sends them the same email again. To change the default behavior, open Account Engagement Settings and change the Allow email templates to be sent more than once setting.
- Reusing email templates—If the prospect has already received the email template, the prospect can receive the same email template again.
- Multiple list email sends—A prospect can receive the same list or one-to-one email twice in separate email sends.
- Autoresponders—Prospects can receive the same completion action autoresponder email more than one time, but throttling settings affect autoresponders.
- Multiple prospects with the same email address—In business units that allow multiple prospects with the same email address, prospects with the same email address can receive an email template more than one time. Account Engagement dedupes prospects on single list emails or engagement programs. In that case, the email is sent to the prospect with the most recent Last Activity field value.

## Prospects Receive the Same Email Template Only One Time

- One list email send:—If a prospect is on more than one list chosen for a list email send, duplicates are removed, and the prospect only receives one email.
- Engagement Studio program emails—If your business unit was created before December 5, 2012 and a prospect has already received an email template, they can’t receive the same email template again. Even if a prospect is in multiple programs, the prospect is sent only one of each email template from the programs. To change the default behavior, update the Drip/Engagement Programs option in Account Engagement Settings.