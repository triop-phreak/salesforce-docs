---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf00b9379b0bd24a076a2c2c60f88695951603db0a3819b4e23c8ebd243f5efa
title: MobileConnect Demographics Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_demographics_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_demographics_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9026bc2bf317b081442e2954840fd46ab59ea93b4b3e7bc336b39487c3a640bb
description: Descriptions of the fields of the demographics table in MobileConnect.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# MobileConnect Demographics Table

Descriptions of the fields of the demographics table in MobileConnect.

The MobileConnect demographics table contains these fields by default. Add more fields for attributes used to customize sends.

- Channel - Channel assigned to the subscription. 20 character maximum. Value is either Mobile, NULL, or blank.
- City - City where the contact lives. User-defined with a 200 character maximum.
- Contact ID - System-defined unique identifier for the subscriber.
- Created Date - The date when the contact was created as a MobileConnect subscriber
- First Name - Contact’s first name. User-defined with a 100 character maximum.
- Is Honor DST - Used with contact-specific time zone sending.
- Last Name - Contact’s last name. User-defined with a 100 character maximum.
- Locale - The country code in which the subscriber’s mobile number resides.
- Mobile Number - Mobile number designated to receive messages. 15 character maximum.
- Modified Date - The date on which the subscriber was last modified.
- Priority - The flag that identifies which mobile number to send to for a given content. Only Priority 1 numbers are sent to.
- Source - How a subscriber is added to the system.
- Source Object ID - Unique identifier for the process that brought the contact information into Contact Builder. 200 character maximum. This ID is pulled from the SMSJobID or MobileMessageID from Journey Builder Analytics.
- State - State where the contact lives. User-defined with a 200 character maximum.
- Status - Used by marketer to override subscription status. To prevent all future sends, set to inactive.
- UTC Offset - Used with blockout windows and Contact-specific Time Zone Sending.
- Zip Code - ZIP code where the contact lives. User-defined with a 20 character maximum.

#### See Also

- [Import File Guidelines](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_prepare_file_for_import.htm&release=264.0.0&type=5 "Follow these guidelines to prepare your contact import file. The import file must be in a comma-delimited (.csv) format, 20 MB or less.")