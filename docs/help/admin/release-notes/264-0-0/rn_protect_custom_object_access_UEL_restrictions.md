---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2356e1e770efc06e70818991d1be0e54b1c4907c4209534f200ba5bf7fcd961
title: Protect Custom Object Access with Unified Employee License Restrictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_protect_custom_object_access_UEL_restrictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_protect_custom_object_access_UEL_restrictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6453882894224e0c3c485b80c5ebb33620064a55ca8c16e4080d867b2aa11d87
description: The Unified Employee license doesn't support access to custom objects, unless the objects are part of a security-reviewed managed package from AppExchange. This restriction protects sensitive custom object data from being exposed to broader access than the license is designed for. As a result, you can't assign profiles, permission sets, or permission set groups that include restricted custom objects to Unified Employee licensed users. Also, you can't add restricted custom objects to profiles, permission sets, or permission set groups currently assigned to those users.
products:
  - Cross Cloud
release: "264"
---
# Protect Custom Object Access with Unified Employee License Restrictions

The Unified Employee license doesn't support access to custom objects, unless the objects are part of a security-reviewed managed package from AppExchange. This restriction protects sensitive custom object data from being exposed to broader access than the license is designed for. As a result, you can't assign profiles, permission sets, or permission set groups that include restricted custom objects to Unified Employee licensed users. Also, you can't add restricted custom objects to profiles, permission sets, or permission set groups currently assigned to those users.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Enterprise, Performance, and Unlimited editions.

**How:** To give users full access to custom objects, upgrade their user license to one that grants broader access, such as the Salesforce Platform user license.

#### See Also

- [_Salesforce Help_: Unified Employee License Details](https://help.salesforce.com/s/articleView?id=platform.users_license_types_salesforce_unified_employee.htm&language=en_US)