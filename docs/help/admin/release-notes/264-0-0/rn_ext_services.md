---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81cbf460a91bb73bd76e41bf5f6fd702feccdcd911615a36d416abcdd0a83a3b
title: External Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_ext_services.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ext_services.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6462cf0ff05d8dc4a86eb3112ab98f422241c6983f81cbd476e4156e88c5b42d
description: External services schemas now support any type.
products:
  - Cross Cloud
release: "264"
---
# External Services

External services schemas now support any type.

- **[Streamline Flow Integrations with External Services Support for Any Type](https://help.salesforce.com/s/articleView?id=release-notes.rn_ext_services_any_type_support.htm&release=264.0.0&type=5)**  
    You can now create an external service based on an OpenAPI schema that supports any shape by using schema: {}. When you use the external service action in Flow, you don’t need an Apex class or a Transform element. The data is sent directly to the external endpoint regardless of the objects, fields, and values it contains. If the schema of your data changes, flows continue to work. You save time and effort because Flow integrations are easier to create and maintain.