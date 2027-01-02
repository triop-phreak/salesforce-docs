---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 960a582619ba5c3a3a2059db8b6d5eb608189b86c60164280e1141cdacd3d0c2
title: EmailContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-emailcontent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailcontent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2653d4aff595ce09fa990a270ca52f282cd7a791fc18e5d60761418d7c693bf8
products:
  - Salesforce Platform
---
# EmailContent

Represents a marketing email asset for use with Account Engagement.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- EmailContent is only available for orgs that use Account Engagement. The Manage Email Content user permission is required. Users also need the CRM User, Sales, or Service User permission set. EmailContent isn’t available for custom portal or guest users.

## Fields

### ClickThroughRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** The percentage of visitors who click links contained in emails delivered (sent minus bounces) to them. Multiple clicks for a same link are counted.

### ClickToOpenRatio

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** The number of unique clicks divided by unique HTML opens.

### DeliveryRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** The percentage of the emails that were delivered compared to the number that bounced (soft and hard). Note: this data includes emails that were delivered to the recipient's spam folder.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the email content, for example, Promotion Mass Mailing.

### HtmlBody

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The body of the email in HTML format. The field is read-only.

### ManagedContentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Relationship name:** ManagedContent
- **Relationship type:** relationship
- **Refers to:** [ManagedContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontent.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the email asset.

### OpenRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** The percentage of unique HTML opens compared to the total number of emails delivered (sent minus bounces).

### OptOutRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** The percentage of users that have opted out compared to the total number of emails sent.

### SpamComplaintRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** The percentage of spam complaints compared to the total number emails sent.

### Subject

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Update
- **Description:** Content of the subject line.

### TemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The Email Template field is mostly read-only. You can populate the Email Template field only during record create to prevent overwriting data on the email content record.
- **Relationship name:** Template
- **Relationship type:** relationship
- **Refers to:** [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

### TextBody

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The body of the email in plain text format. The character limit is 384, 000.

### TotalDelivered

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total number of emails minus hard and soft bounces. Note: this data includes emails that were delivered to the recipient's spam folder.

### TotalHardBounced

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** The total number of emails that permanently returned to the sender because the address is invalid. A hard bounce can occur because the domain name doesn't exist or because the recipient is unknown.
- **Default value:** 0

### TotalOpens

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** The total number of times a prospect’s email client loaded the images in the HTML version of the email. We also record an open if the prospect clicks a link within the HTML or text email without downloading images. A click indicates that they viewed the message. Some email clients (Outlook, Apple Mail, Thunderbird) do not display images by default. Account Engagement counts an open each time the images load.
- **Default value:** 0

### TotalSent

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** Read-only field. The total number of list emails sent, including bounced, opted-out, and invalid To: addresses.
- **Default value:** 0

### TotalSoftBounced

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** Read-only field. The total number of times a recipient’s mail server acknowledged the email, but returned it to the sender. Sometimes it is because the recipient's mailbox is full or the mail server is temporarily unavailable. After 5 soft bounces, Account Engagement opts the prospect out of emails.
- **Default value:** 0

### TotalSpamComplaints

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** Read-only field. The total number of prospects that reported the email as spam.
- **Default value:** 0

### TotalTrackedLinkClicks

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** Read-only field. The number of times prospects clicked a link in the email.
- **Default value:** 0

### UniqueClickThroughRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** Read-only field. The percentage of visitors who clicked a link contained in an email

### UniqueOpens

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** Read-only field. The number of prospects who loaded the images in the HTML version of the email. The Unique Opens category counts each recipient only one time, even if the prospect loaded images more than once.
- **Default value:** 0

### UniqueOptOuts

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** Read-only field. The total number of prospects that have clicked the link to unsubscribe or opted out of all emails in the Email Preference Center. They are removed from future email sends.
- **Default value:** 0

### UniqueTrackedLinkClicks

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** Read-only field. The number of times a prospect clicked a link in the email. This metric doesn’t include multiple clicks of the same link.
- **Default value:** 0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [EmailContentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

