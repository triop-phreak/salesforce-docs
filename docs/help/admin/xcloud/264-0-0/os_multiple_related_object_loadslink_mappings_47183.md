---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce2fb73b91a6e572db0dbb50a87ba6dad58efd35bf48a4f967f9a1a4a54b080f
title: Multiple Related Object Loads (Link Mappings)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_multiple_related_object_loadslink_mappings_47183.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_multiple_related_object_loadslink_mappings_47183.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a6c041eb36fe98fd0436a6e1da52242367d2dee1d89bbde717d26b42e74c3ee
description: When loading data into a sequence of objects, you can propagate data directly from one object to another related object. For example, you can use an Omnistudio Data Mapper Load to support an Omniscript that creates an Account and a Contact for the Account.
products:
  - Omnistudio
release: "264"
---
# Multiple Related Object Loads (Link Mappings)

When loading data into a sequence of objects, you can propagate data directly from one object to another related object. For example, you can use an Omnistudio Data Mapper Load to support an Omniscript that creates an Account and a Contact for the Account.

To link the Account to its Contact, the Data Mapper must first create the Account and the Contact. Then the Data Mapper populates the Contact record’s AccountId field with the Id of the Account record.

To handle this type of relationship, link the objects in the Data Mapper Designer.

1. On the Objects tab, navigate to the source object (Contact in the preceding example) and click **Add Link**.
2. For each field you want to link, configure these settings:
    - **Domain Object Field**: The source field from this object (AccountId in the preceding example).
    - **Linked Object**: Another object in the sequence (Account in the preceding example).
    - **Linked Field**: The target field in the linked object (Id in the preceding example).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_example.png)

Example

For an example that uses link mapping, see [Create a Contact for an Existing Account](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_contact_for_an_existing_account_47333.htm&release=264.0.0&type=5 "A common task for an Omnistudio Data Mapper Load is to create a record in a Salesforce object that's linked to another object. In this example, a Data Mapper Load creates a record in a Contact object. A link to an Account object record with a specific Id ensures that the new Contact is related to that Account.").