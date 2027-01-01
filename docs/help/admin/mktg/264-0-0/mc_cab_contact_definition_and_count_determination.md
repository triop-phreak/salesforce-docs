---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 650e71e7912263bac6c97c688f07962dc390fb25f1f43ce259cf59c7bf0ee905
title: Contact Definition and Count Determination in Contact Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_cab_contact_definition_and_count_determination.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_cab_contact_definition_and_count_determination.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7eddafd8cc711ec6d9cb4185e6c165cd0fc3606d973d51d1206931755bad7bf
description: A contact in Contact Builder is an individual added to any contact database in Marketing Cloud Engagement. A contact can be someone who received a message from any Engagement tool, such as GroupConnect, Journey Builder, MobileConnect, or MobilePush.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Contact Definition and Count Determination in Contact Builder

A contact in Contact Builder is an individual added to any contact database in Marketing Cloud Engagement. A contact can be someone who received a message from any Engagement tool, such as GroupConnect, Journey Builder, MobileConnect, or MobilePush.

You can add a contact to Engagement with these methods.

- Imported file
- SOAP or REST API call
- Marketing Cloud Engagement app
- Contacts, Leads, and Users added via Synchronized Data Sources

Contact records are available in these locations.

- Contact Builder All Contacts list
- Email Studio All Subscribers list
- Populations, formerly known as root data extensions, including these examples:
    - Contacts involved in custom activities via Journey Builder
    - Contacts added via queries, filters, data extracts, or other data-intensive operations

A subscriber is a person who opted to receive messages from you. A subscriber opts in to specific channels, such as email, SMS or MMS, or push notifications. A contact is a single individual who can receive messages via multiple channels.

Contacts can receive messages from the channel apps or the triggered send API.

Engagement also considers an individual a contact if Journey Builder processes that individual in a journey, regardless of whether Engagement sends a message via any channel to that contact.

## Contact Count Determination

Engagement combines contacts from all previously mentioned sources based on the ContactKey value. The Contact Key value usually includes customer-supplied information used specifically to identify a single individual. Contact records without a ContactKey value default to the address of the respective channel sending the message, such as an email address, mobile number, or MobilePush device ID.

When a lead from a synchronized data source is converted into a contact, that record uses a different ContactKey value. These contacts count as a separate contact. The separate contacts contain different tracking information and don’t merge attributes. Contact your account executive for all contacts billing inquiries.

Different data sources can include duplicate contact records, so the total contact count in a tenant can differ from the total contacts contained in all available data sources. For example, this figure shows the overlap in an account with 500,000 email contacts, 300,000 synchronized data source contacts, and 125,000 mobile contacts.

![Overlapping Contact Counts in Data Sources](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/mc_cab_contact_count.png)

Sometimes accounts with business units can't access all contacts. This figure shows how some contact records can overlap in business units, but other contacts can remain available only to a particular business unit.

![Overlapping Contacts in Business Units](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/mc_cab_contact_count_bu.png)

## Contact Deduplication

Contacts count only one time. Engagement automatically deduplicates multiple instances of a contact in a population based on the Contact Key value. For example, two records with different Contact Key values and the email address jai@example.com count as two unique contacts.

If you set up a data extension as a population, the records in the data extension contribute to the contact counts. You can undo that action in Data Designer. Open Populations, and select the data extension that you don’t want counted. Click the trash can icon, and confirm the changes.

## Unsubscribed, Held, and Deleted Contacts

Engagement includes unsubscribed contacts in contact counts because those contacts remain eligible to receive transactional sends. Some contacts are saved with a status of Held because queries, filters, and data extracts can still use those contacts. Deleted contacts don’t appear in contact counts.

## Enterprise 2.0 Contacts

Enterprise 2.0 accounts include all child business units in the Contact Builder All Contacts list count. A child business unit shows contact counts when that business unit uses populations in Contact Builder, contacts from a Sales Cloud or Service Cloud integration, or contacts from channels such as MobilePush.

## Synchronized Data Sources

Synchronized data sources from contact, lead, and user records are shown in the Contact Builder All Contacts list. An email address, specified source, or channel isn’t required. These records don’t include a channel until they’re added to a list or to a channel’s message send. Until that time, the record includes only a ContactKey value and a modified date of 01/01/0001 12:00 AM. These records are for billing purposes. Disable synchronization for applicable data sources to prevent this occurrence.

- **[Find Contacts Without Channel Addresses](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_contacts_without_channel_address.htm&release=264.0.0&type=5)**  
    Find and manage your contacts that aren’t associated with channels in Marketing Cloud Engagement. Understand the source of your contacts, and delete the ones that you don’t want.

#### See Also

- [Contacts Count Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_contacts_counts.htm&language=en_US)