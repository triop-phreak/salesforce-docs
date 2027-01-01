---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 150119e4daa052ece6e28b5f6784d60de378d9452dee288944bb215307005198
title: Importing Values into Profile Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_import_values_into_profile_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_import_values_into_profile_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76c2064a78754ee94623d084bba999c5fa24c0d451e20a20642f22edf81c4ad4
description: Learn about importing values into profile attributes in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Importing Values into Profile Attributes

Learn about importing values into profile attributes in Marketing Cloud Engagement.

This process applies to imports into profile attributes only, which occurs when you import subscribers into lists and when the import is set to Add new subscribers and update subscribers that exist (Add and update) or Update existing subscribers but do not add subscribers that do not exist (Update only). The description in this document cannot apply when:

- Adding information to a subscriber list in a way other than importing, for example, by manually creating a subscriber in the application interface or populating a list with a Smart Capture form.
- Importing subscribers or other information into a data extension.
- The import setting is Add new subscribers but do not update subscribers that exist (Add only).

## Explanation

You create profile attributes to contain the information you import about your subscribers. You can set up rules for the profile attributes to be required or optional, to have restricted values, and to have default values.

Part of the import process is to map the fields in your import file to the profile attributes. If you map a field that contains values that do not follow the rules of the profile attributes, the system decides what to do with the data.

## Importing into a Text Type Field with No Limit

This table describes how the system processes import data for profile attributes where:

- Data Type is Text
- No Minimum Length is set
- No Maximum Length is set

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note Imports version 6 ignores NULL values upon import and retains the original value within the system. Imports on version 1 are handled according to the proceeding documentation, overwriting the previous value with the NULL value.

Importing with No Limit   
|   | Imported value is blank | Imported value is not blank |
| --- | --- | --- |
| Attribute has a Default Value | System sets attribute to default value. | System sets attribute to the value you imported. |
| Attribute has no Default Value | System sets attribute to blank, even if it previously had a value. | System sets attribute to the value you imported. |
| Attribute has a list of Restricted Values | System sets attribute to default value. | If the imported value is on the restricted values list, the system sets attribute to the value you imported. If the value you imported is not on the list, the system skips the subscriber. |
| Attribute is Required | System skips the subscriber. | System sets attribute to the value you imported. |
| Attribute is Required and has a Default Value | System sets attribute to default value. | System sets attribute to the value you imported. |

## Import into a Text or Numeric Type Field with a Limit

This table describes how the system processes import data for profile attributes where:

- Data Type is Text or Numeric
- Minimum Length or Maximum Length is set

Importing with a Limit    
|   | Imported value is blank | Imported value is within limit | Imported value is not within limit |
| --- | --- | --- | --- |
| Attribute has a Default Value | System sets attribute to default value. | System sets attribute to the value you imported. | System skips the subscriber. |
| Attribute has no Default Value | System sets attribute to blank, even if it previously had a value. | System sets attribute to the value you imported. | System skips the subscriber. |
| Attribute has a list of Restricted Values | System sets attribute to default value. | If the imported value is on the valid values list, the system sets attribute to the value you imported. If the value you imported is not on the list, the system skips the subscriber. | System skips the subscriber. |
| Attribute is Required | System skips the subscriber. | System sets attribute to the value you imported. | System skips the subscriber. |
| Attribute is Required and has a Default Value | System sets attribute to default value. | System sets attribute to the value you imported. | System skips the subscriber. |