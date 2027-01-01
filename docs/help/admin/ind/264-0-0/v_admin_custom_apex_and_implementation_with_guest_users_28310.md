---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72ae78c74b54a3e5b82cbadcbc5f26fd87c57c7bca9e178aa864813d1787a080
title: Custom Apex and Implementation with Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_custom_apex_and_implementation_with_guest_users_28310.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_custom_apex_and_implementation_with_guest_users_28310.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4f06c2524aba560d95735f247790cadcee348e4c0c539129d07a5f6f11d94aa
description: Custom code, if well written, would have user-mode most of the time. But with a guest user, you won’t be able to update records without system mode. All APIs used by the guest user should be tested to make sure they are working. Even custom Apex inside an Integration Procedure or implementing VlocityOpenInterface may require solution change and refactoring.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Custom Apex and Implementation with Guest Users

Custom code, if well written, would have user-mode most of the time. But with a guest user, you won’t be able to update records without system mode. All APIs used by the guest user should be tested to make sure they are working. Even custom Apex inside an Integration Procedure or implementing VlocityOpenInterface may require solution change and refactoring.

You can turn ON the Guest User security in a sandbox or scratch org with v107.2 to test it before production. If your code is reading or writing to the database, it must be checked if it is called by a guest user.