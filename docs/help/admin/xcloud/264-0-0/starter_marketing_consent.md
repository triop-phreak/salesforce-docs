---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48759981b41bee405ff222262557fc622ea1fc2dee57eac027fdcc0b5b790e41
title: Consent Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/starter_marketing_consent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.starter_marketing_consent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85b37bb989207daec9f70a5b9640e3f86ed2cc43a318ac7407f9a9fff54d88ca
description: Before you send promotional emails, make sure that you’re in compliance with regulations such as CAN-SPAM. After you update consent data, allow time for your data to sync before you send messages.
products:
  - Cross Cloud
release: "264"
---
# Consent Management

Before you send promotional emails, make sure that you’re in compliance with regulations such as CAN-SPAM. After you update consent data, allow time for your data to sync before you send messages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Free</strong>, <strong>Starter</strong>, and <strong>Pro Suite</strong> Editions.</td></tr></tbody></table>

## Glossary

Communication Subscription

The kind of marketing content someone signs up to receive, such as product updates. Subscriptions can store consent for a marketing channel, such as email. You have access to an editable default marketing communication subscription called Marketing Email. When you import leads and contacts with consent data, their consent status is updated only for the default communication subscription. In Starter and Pro Suite, you can create additional communication subscriptions as needed and import consent data from the Consent tab in the Marketing app.

Consent Check

A requirement to select a communication subscription when you send a message. It makes sure that each recipient is opted in, since consent is required when you send a promotional email. For transactional emails, consent checks are disabled by default.

Consent Status

Whether someone is opted in to receive email marketing. The corresponding field is called Privacy Consent Status, and accepted values are OptIn and OptOut.

Contact Point

A piece of contact information for someone, such as an email address. A unified individual can have multiple contact points.

Email Preference Page

Where subscribers can manage their own communication preferences when they click the Preference Center link in an email. After they click the link, they can select which communication subscriptions they want to receive emails for. For example, someone can opt in to product update emails and also opt in to your weekly newsletter.

Unified Individual

A consolidated record of multiple leads and contacts associated with the same person. These records are matched based on contact point email address and used to create segments.

## Consent Imports and Edits

Import new leads and contacts via the Import button on lead and contact tabs. If you include consent data in this initial import, the consent status value for these customers is updated for the default Marketing Email communication subscription only. Use the same date format based on your Salesforce locale settings for the consent date column, and use OptIn or OptOut for the consent value column.

![Contacts tab with Import button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/easy_new_import_buttons.png)

Import data from the Consent tab in the Marketing app to bulk update consent data for leads or contacts. Importing data from the Consent tab can mass update consent data for contact points, such as an email address, but it can’t create leads or contacts.

![Consent tab with Import button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/consent_tab_import.png)

You can also edit the consent status for an individual lead or contact. To change this status, find the consent component on the record, and then click Update Consent. Select the new value, and save.

![Contact Point table with dropdown icon highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/starter_consent_dropdown.png)

Because of the background processes that sync lead and contact data, editing a consent status for a contact point can create cascading changes across records with the same contact point value. A consent status can change when one of these actions occurs.

- A lead or contact edits their subscription on a preference center form.
- A record is created with the same contact point value and a different consent status.
- A user edits a contact point on a lead or contact record.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_example.png)

Example Jun receives a list of manual requests to be removed from his company’s mailing list. He searches for Jessica Nowak and changes the consent status for jnowak@provider.net to OptOut. The next time records sync and create unified individuals, the system finds two records with the same email address (Jessica Novak and Jess Nowak). The consent statuses those records are updated to OptOut.

## Consent and Segmentation

You can create segments in Segment Builder. If you edit consent statuses and then create a segment, allow time for the sync to update the related contact points. As you create segments, keep in mind that background syncing can take some time. To see the most accurate segment population values, trigger a manual sync by performing one of these tasks.

- Open the Campaigns page.
- Open the Segments page.
- Activate a campaign.

Immediately before queuing emails for send, all of your latest data is synced. If you have time to wait before your email is scheduled, you don’t need to trigger a sync manually.

#### See Also

- [Import Consent Data](https://help.salesforce.com/articleView?id=mktg.mktg_consent_import_create.htm&type=5&language=en_US)
- [Formatting Marketing Consent Import Files](https://help.salesforce.com/articleView?id=mktg.mktg_consent_import_format.htm&type=5&language=en_US)