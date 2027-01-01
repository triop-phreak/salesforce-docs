---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f5cbbd3034943f8202c76d512cae953b2017d49c10ce91fb3f8eae8ef21e82d
title: Considerations for Localizing In-App Guidance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/iag_localize.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.iag_localize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c5fcdf464cf73215ad49967b28900014cfbd15be454470d93fe8878f5f5bfb3
description: In Translation Workbench, you can localize prompts and walkthroughs for international users, but some considerations apply.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Considerations for Localizing In-App Guidance

In Translation Workbench, you can localize prompts and walkthroughs for international users, but some considerations apply.

## Objects

On the Translate page in Translation Workbench, select **Prompt** or **Prompt Version** from the Setup Component dropdown.

## Images

If you’re translating a prompt that includes an image, Translation Workbench supports only images added by URL. Ideally, use images that are appropriate in any language and don’t require localization. To replace an image in the prompt’s original language with a localized image, specify a unique URL to a localized image.

## In-App Guidance Builder

If you added translated labels, images, or videos for a prompt, the original language continues to appear in these cases.

- When you edit the prompt in In-App Guidance Builder
- When you preview the prompt from the In-App Guidance page in Setup

To see translated labels you added, test the prompt from the In-App Guidance page in Setup.

#### See Also

- [Preview and Test In-App Guidance](https://help.salesforce.com/s/articleView?id=sales.customhelp_lex_prompt_test.htm&release=264.0.0&type=5 "Verify that the prompts and walkthroughs that you created appear correctly for the right users. Quickly preview a prompt or walkthrough in any environment. For in-app guidance in Lightning Experience, perform more thorough quality assurance testing for all prompts and walkthroughs that a specific user can see. Test mode ignores schedule settings, global time delay settings, and user interaction analytics. You can also test prompts and walkthroughs in a sandbox.")
- [Manage Your Translations](https://help.salesforce.com/s/articleView?id=platform.workbench_overview.htm&language=en_US)
- [_Salesforce Developers_: Prompt](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_prompt.htm)
- [_Salesforce Developers_: PromptVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promptversion.htm)