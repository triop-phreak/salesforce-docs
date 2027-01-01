---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 3616d8c9b6403fbe1c0a4d8bf851abae7e9c0ea01b754828fb9436ae7518b158
title: |-
  Differences Between ConnectApi Classes and Other Apex
      Classes
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/apex_connectapi_differences.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connectapi_differences.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9998e3ed4b49060e13de25832b5de09ce104b11cb7b828ae371680491863bf0b
description: Note these additional differences between ConnectApi classes and other Apex classes.
---
# Differences Between ConnectApi Classes and Other Apex Classes

Note these additional differences between ConnectApi classes and other Apex classes.

- **User mode**: Connect in Apex methods run in the context of the current user (also called the _context user_). The methods have access to whatever the context user has access to. Connect in Apex doesn’t support the runAs system method. When a method takes a subjectId argument, often that subject must be the context user. In these cases, you can use the string me to specify the context user instead of an ID. Connect in Apex isn’t available to Automated Process users by default. Connect in Apex is available to these users:
    - Chatter-only users
    - Guest users
    - Portal users
    - Standard users
- **with sharing and without sharing**: Connect in Apex ignores the with sharing and without sharing keywords. Instead, the context user controls all security, field level sharing, and visibility. For example, if the context user is a member of a private group, ConnectApi classes can post to that group. If the context user is not a member of a private group, the code can’t see the feed items for that group and can’t post to the group.
- **Asynchronous operations**: Some Connect in Apex operations are asynchronous, that is, they don’t occur immediately. For example, if your code adds a feed item for a user, it isn’t immediately available in the news feed. Another example: when you add a photo, it’s not available immediately. For testing, if you add a photo, you can’t retrieve it immediately.
- **No XML support in Apex REST**: Apex REST doesn’t support XML serialization and deserialization of Connect in Apex objects. Apex REST does support JSON serialization and deserialization of Connect in Apex objects.
- **Empty log entries**: Information about Connect in Apex objects doesn’t appear in VARIABLE\_ASSIGNMENT log events.
- **No Apex SOAP web services support**: Connect in Apex objects can’t be used in Apex SOAP web services indicated with the keyword webservice.