---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94c600fba10d9340dcba358b31062c43e0107b239863a6ff92a751a4b3b88a60
title: GlobalUnsubImport
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_globalunsubimport.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_globalunsubimport.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c50e3f962febea1a97cd780caf646314e80202f1c231b3503e8e8e47f7fcfb3
description: Use this data extract to import data into the global unsubscribe list for an Enterprise 1.0 account. Only Enterprise 1.0 accounts with the GlobalUnsub feature can use this data extract.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# GlobalUnsubImport

Use this data extract to import data into the global unsubscribe list for an Enterprise 1.0 account. Only Enterprise 1.0 accounts with the GlobalUnsub feature can use this data extract.

Provision the GlobalUnsubImport extract in the Enterprise parent account.

This data extract includes two options:

- GlobalUnsubCategory - Select the name of the global unsub category to use for email addresses added via the import. If the provided category does not exist, the process creates it.
- InputFileName - Provide the name of the file containing the email addresses.

Review the GlobalUnsub table in the customer database to validate the extract added the email addresses to the list.