---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 051f1da31e8e0ace8f1b202670e87b7aec09a7a0c73882b24957c8bcf3cb1ad9
title: Contact Language
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/k12_contact_language.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.k12_contact_language.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1eabb7ecb5ff6cefd67c1a8264f182446551e3fa4c89b5603dbda0af35513202
description: Contact Language represents a language spoken by someone connected to your institution.
products:
  - Education
release: "264"
---
# Contact Language

Contact Language represents a language spoken by someone connected to your institution.

- **[Sample Uses for Contact Language](https://help.salesforce.com/s/articleView?id=sfdo.k12_contact_language.htm&release=264.0.0&type=5)**  
    Tracking the languages that are spoken by students, staff, and parents—as well as their fluency in each—goes a long way to creating an inclusive environment where people can get support and communication in their preferred languages. Because a Contact can be any type of individual, you have a lot of flexibility in the type of data you track.
- **[Create a Contact Language Record](https://help.salesforce.com/s/articleView?id=sfdo.k12_contact_language.htm&release=264.0.0&type=5)**  
    Create a contact language record from the Contact Languages related list on the contact record.

## Sample Uses for Contact Language

Tracking the languages that are spoken by students, staff, and parents—as well as their fluency in each—goes a long way to creating an inclusive environment where people can get support and communication in their preferred languages. Because a Contact can be any type of individual, you have a lot of flexibility in the type of data you track.

- University—Track the primary language for a student, but then identify an intermediate-level language because she's studying it.
- International university—Track an instructor's fluency in multiple languages, for staffing courses taught in multiple countries.
- K-12—Identify the primary language for a student’s guardian to ensure that communication sent to the family is in their preferred language.

## Create a Contact Language Record

Create a contact language record from the Contact Languages related list on the contact record.

Before you create a Contact Language record, create Language records to represent the languages recognized by your institution so you can relate Contacts to them. See [Language](https://help.salesforce.com/s/articleview?id=sfdo.k12_language.htm).

1. From the Contact record you’re updating with Language information, click **New** in the Contact Languages related list.
2. Select a language spoken by the Contact, indicate the fluency, and specify whether it’s the Contact’s primary language. Don’t change the Contact name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/images/icon_note.png)
    
    Note When you specify a language as primary, the language you choose appears in the Primary Language field on the Contact record.
3. Click **Save**.