---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be9fcf12af077ed7e15b93eefc6f5a8f9b14fcd3a7abf7affdb98eb89b3ae0dc
title: Considerations for Linear Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_considerations_for_linear_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_considerations_for_linear_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b61c36009dc2221ba7a2b94dc9a3d2943ba0d5fe3ca925173ed5175c58cc8061
description: Review these considerations before you create and manage Relies On rules.
products:
  - Media Cloud
release: "264"
---
# Considerations for Linear Relationships

Review these considerations before you create and manage Relies On rules.

- A source product or classification can have only one active Relies On rule at a time, even if a second rule targets a different related product. A rule on a classification also blocks a separate rule on any product in that classification, and the reverse.
- You can't create direct circular dependencies. For example, if Product A relies on Product B, you can't create a rule where Product B relies on Product A. Salesforce blocks the save and shows an error.
- You can edit or delete a Relies On rule only when no active asset uses it. Resolve the dependent assets first.
- You can link products only within the same quote or order, and only to a related product for the same recipient or recipient group.