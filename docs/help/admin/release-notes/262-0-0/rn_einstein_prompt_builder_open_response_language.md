---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e48c0dbd90bad56b760fd6d853fad4ae17f9b711c11ff75f21bd733fd714029
title: Govern Prompt Response Languages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_einstein_prompt_builder_open_response_language.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_prompt_builder_open_response_language.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 087ce2977a4b404054930b66b06b308f0eaf9205e5b9d461d6f3a3a4fa32863d
description: Manage prompt response languages with automatic and manual controls in Prompt Builder. Restrict responses using allowed languages, or allow prompt instructions to define the language when needed. Maintain compliance and consistency across all generated content.
products:
  - Cross Cloud
release: "262"
---
# Govern Prompt Response Languages

Manage prompt response languages with automatic and manual controls in Prompt Builder. Restrict responses using allowed languages, or allow prompt instructions to define the language when needed. Maintain compliance and consistency across all generated content.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations.

**When:** This feature is available starting the week of May 5, 2026.

**Why:** Ensure that your organization maintains fluency and review capability for generated content.

- Automatically manage language settings using the Allowed Languages configuration. By default, the system determines the response language by checking the explicit runtime parameter (if supplied), the user's language, and the organization default, before defaulting to English.
- Specify the language via prompt instructions for advanced use cases using the optional unmanaged mode.
- Review language changes and assess their impact with the activation workflow before you deploy new versions.

**How:** In Prompt Builder, configure the response language behavior using the Language settings in the Response section of Template Details.

#### See Also

- [_Salesforce Help_: Configure Language Selection for Prompt Templates](https://help.salesforce.com/s/articleView?language=en_US&id=ai.prompt_builder_single_template_languages.htm&type=5)