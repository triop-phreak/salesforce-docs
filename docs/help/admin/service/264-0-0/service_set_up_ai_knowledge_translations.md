---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 798c7b053ac41bfff3754605016be1af3d2c1e4dfa798417095e2ef60ff585f3
title: Set Up AI Knowledge Translations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_set_up_ai_knowledge_translations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_set_up_ai_knowledge_translations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd69d2403d01b5709ed0bb7caefaba822161bb3b42a098a718fbe2a39fb1c5c8
description: AI Knowledge Translations enables customers to scale their business faster by localizing their knowledge base natively in Salesforce. AI Knowledge Translations helps you deliver faster service by using AI to translate your existing knowledge instead of service reps or translation vendors.
products:
  - Service Cloud
release: "264"
---
# Set Up AI Knowledge Translations

AI Knowledge Translations enables customers to scale their business faster by localizing their knowledge base natively in Salesforce. AI Knowledge Translations helps you deliver faster service by using AI to translate your existing knowledge instead of service reps or translation vendors.

To use AI Knowledge Translations, you need the **Article Translation - Submit for Translation** User permission, **Create**, **Read**, and **Edit** permissions on the Knowledge object, and Einstein enabled in your org.

Before you set up AI Knowledge Translations, make sure that your knowledge base supports multiple languages, and set up the specific languages you're using.

Knowledge Translation supports 75 languages and locales.

1. In Setup, go to Einstein Setup, then enable the toggle to Turn On Einstein.
2. In Setup, enter and select **Real Time Translations**.
3. In Real Time Translations, enable the **Einstein Article Translate** toggle.
4. In the Knowledge Fields to Translate section, click Edit and select the fields on a Knowledge object you want translated.
    
    ![Fields selected under the Knowledge Fields to Translate section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/ai_knowledge_translations_field_level.png)
5. **Optional:** Upload a custom data dictionary to improve your translation quality. Format your custom data dictionaries in CSV format.
6. Save your work.