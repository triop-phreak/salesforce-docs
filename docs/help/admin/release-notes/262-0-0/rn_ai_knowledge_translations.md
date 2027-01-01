---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8602ff5b729b4797089fca1d9b875bbac7049ec7e2c1db6617f4486e9379555
title: Generate Knowledge in Multiple Languages Simultaneously with AI Knowledge Translations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_ai_knowledge_translations.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ai_knowledge_translations.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 331b3351c2cbe616089f0dfcd60d59e9c192e09ae52fa0582e64f0e725abc757
description: Accelerate the growth of your business with natively embedded AI Knowledge Translations. Empower your knowledge authors to close gaps in your knowledge base created by lag times between translations.
products:
  - Cross Cloud
release: "262"
---
# Generate Knowledge in Multiple Languages Simultaneously with AI Knowledge Translations

Accelerate the growth of your business with natively embedded AI Knowledge Translations. Empower your knowledge authors to close gaps in your knowledge base created by lag times between translations.

**Where:** This change applies to Lightning Experience in Agentforce 1 Service, Enterprise, Unlimited, and Professional Editions.

**Who:**To use AI Knowledge Translations, you need the **Article Translation - Submit for Translation** User permission, **Create, Read & Edit** permissions on the Knowledge object, and Einstein enabled in your org.

**Why:**Translating knowledge articles without AI can be time-consuming and costly. Using AI ensures your knowledge base is translated quickly and can be maintained in multiple languages just as quickly.

**How:**: In Setup, under **Real Time Translations**, enable the Einstein Article Translate toggle. Then, select the individual knowledge object fields you want translated:

![Fields selected under the Knowledge Fields to Translate section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_ai_knowledge_translations_field_level.png)

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_warning.png)

Warning Custom validation rules can interfere with the AI Translations feature. If you have custom validation rules in place, we recommend temporarily disabling those settings when using an automated service like AI Knowledge Translations.

#### See Also

- [_Salesforce Help:_ Set up AI Knowledge Translations](https://help.salesforce.com/s/articleView?id=service.service_set_up_ai_knowledge_translations.htm&language=en_US)
- [_Salesforce Help:_ AI Knowledge Translations Limitations and Considerations](https://help.salesforce.com/s/articleView?id=service.service_ai_knowledge_translations_limitations_and_considerations.htm&language=en_US)