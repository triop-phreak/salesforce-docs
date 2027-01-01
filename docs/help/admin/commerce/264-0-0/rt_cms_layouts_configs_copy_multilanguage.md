---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9faf30a89175c375f995d6d1364cdb0367131452d80f3a6ddb049f056853851e
title: Copy Multilanguage artifacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_configs_copy_multilanguage.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_copy_multilanguage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 056d88f045ce0612931e5079e667f4bcee8e29db7675e31b176704aa0949720c
description: Multilanguage support allows users to import app configs, email templates, layouts, and reason codes in different languages, enhancing global brand consistency. Other artifacts default to the primary language, ensuring seamless integration.
products:
  - Commerce
release: "264"
---
# Copy Multilanguage artifacts

Multilanguage support allows users to import app configs, email templates, layouts, and reason codes in different languages, enhancing global brand consistency. Other artifacts default to the primary language, ensuring seamless integration.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important It isn't recommended to use this feature between a merchant account configured for one language and one configured for multilanguage. Such use may cause bugs and unintended side effects.

## Import a bundle in a different language

1. In CMS, go to **Advanced** | **Copy Tools** | **Import**.
2. Search for the exported bundle using the filters.
3. Click **Search**.
4. Select the bundle(s) you want to import.
5. Select the language you want to import the artifacts in using the language picker.![A screenshot shows the language picker for a selected bundle.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_configs_copy_multilanguage.png)
6. Click **Import**.

## View artifact(s) in a specified language

1. In CMS, go to **Advanced** | **Copy Tools** | **Export**.
2. Under Artifacts, click + Add and select a resource.
3. Toggle the languages with the language picker. Selecting a language displays artifacts that are set in that language. For example, selecting French (FR) displays artifacts in the French language.