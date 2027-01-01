---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec114eb9d58b6bcb46d3e856f5100eac36f819fec2dc518efe9faea48c0f1045
title: Present Multi-Language Forms with Entity Data Translation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_present_multi_language_forms_with_entity_data_translation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_present_multi_language_forms_with_entity_data_translation.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2b524d9bcfe80a2d382aea8ae0a6c30cb9d05ffa3b23cecb29c2b694c7fba64
description: Store assessment questions and responses in multiple languages to automatically show forms in the user's locale. This framework simplifies multilingual form management by using the Entity Data Translation (EDT) framework for question versions while maintaining custom labels for static UI elements.
products:
  - Cross Cloud
release: "262"
---
# Present Multi-Language Forms with Entity Data Translation

Store assessment questions and responses in multiple languages to automatically show forms in the user's locale. This framework simplifies multilingual form management by using the Entity Data Translation (EDT) framework for question versions while maintaining custom labels for static UI elements.

**Where:** This change applies to Lightning Experience in Developer, Enterprise, and Unlimited editions with Discovery Framework.

**Why:** Easily identify the language used for each completed assessment by viewing the new language field directly on the assessment record. Users receive a localized experience that accurately reflects their language settings during every assessment.

**How:** In Discovery Framework Settings, turn on **Multi-Language Data Translation**. Then, in the Discovery Framework Omniscript Designer, select **Enable Data Translation**.

#### See Also

- [_Salesforce Help:_ Discovery Framework Data Translation](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_data_translation.htm&language=en_US)