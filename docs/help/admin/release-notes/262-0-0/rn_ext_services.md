---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44681657866d953e2501d4b341c5641e1ac5febcdfd8893e79911380f3147272
title: External Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_ext_services.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ext_services.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cde21db99a8ce415c276d2ebec21231e19ae62412d3c82bb4f6f04c5d9e1a13
description: External services support enums. There are a number of enhancements in this release.
products:
  - Cross Cloud
release: "262"
---
# External Services

External services support enums. There are a number of enhancements in this release.

- **[Build More Robust Integrations with External Services Support for Enums](https://help.salesforce.com/s/articleView?id=release-notes.rn_ext_services_schema_enums.htm&release=262.0.0&type=5)**  
    You can now include enums in the OpenAPI specification that you use to create an external service. When you add the external service to a Flow action element, the enum appears as a picklist. In other Flow elements and in Apex, the enum appears as its base type. You can use either string or number as the enum value type. Support for enums is only available in external service registrations created after the Summer ’26 release.
- **[Do More with External Services Binary File Improvements](https://help.salesforce.com/s/articleView?id=release-notes.rn_ext_services_enhancements.htm&release=262.0.0&type=5)**  
    External Services now provides a 100-MB file size limit for binary file operations, optional custom filename input in Flow Builder, and smarter file name resolution with a defined priority order.