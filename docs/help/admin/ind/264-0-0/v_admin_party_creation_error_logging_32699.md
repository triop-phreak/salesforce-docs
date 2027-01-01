---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f01d3e74885d4940b90cde6e163218dbf82b626ebd7c232d449ed049e2ef5e28
title: Party Creation Error Logging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_party_creation_error_logging_32699.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_party_creation_error_logging_32699.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8626d0466eb4d6855ca1973cf2bd59d8bbd966da796c0c112069a7b41939e16b
description: Party creation can fail silently if the logged-in user does not have write access to the Party object. To detect this problem, enable logging of party creation. When logging is enabled and party creation fails, an error containing the details is logged in the VlocitySystemLogEntry__c custom object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Party Creation Error Logging

Party creation can fail silently if the logged-in user does not have write access to the Party object. To detect this problem, enable logging of party creation. When logging is enabled and party creation fails, an error containing the details is logged in the VlocitySystemLogEntry\_\_c custom object.

To enable logging:

1. Go to App Setup > Develop > Custom Setting.
2. Click **Manage** next to General Settings.
3. Click New and add a setting named PartyCreationLogging. To enable logging, set its value to True.
4. To view the log entries, add a tab for the VlocitySystemLogEntry\_\_c custom object.