---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 967f72b3b4bed5becb26c49363c115fe1504f684ba88f7f6b63c28eaaca3a5ad
title: Localize Predefined Prompts in the Agentforce Welcome Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_home_page_localize_agentforce_utterances.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_home_page_localize_agentforce_utterances.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f44997d3ae71a5d32021f7789ca1c5fa9b78b47e97f1c57b0f64fc979f9a3ae
description: Show the predefined prompts (utterances) in the Agentforce Welcome component in each user's language on the Life Sciences Cloud mobile app home page. Reference a custom label from the Utterance field so that localized users see the prompt in their preferred language instead of English-only text.
products:
  - Life Sciences
release: "264"
---
# Localize Predefined Prompts in the Agentforce Welcome Component

Show the predefined prompts (utterances) in the Agentforce Welcome component in each user's language on the Life Sciences Cloud mobile app home page. Reference a custom label from the Utterance field so that localized users see the prompt in their preferred language instead of English-only text.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

To localize a predefined prompt, reference a custom label in the Utterance field by wrapping the custom label name in curly braces, for example, `{ABC}` for a custom label named ABC.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Use the `{LabelName}` format. The Life Sciences Cloud mobile app doesn't resolve the `{!$Label.customLabelName}` format that the Agentforce Welcome component help text describes.

1. From Setup, in the Quick Find box, enter **Custom Labels**, and then select **Custom Labels**.
    
    Create a custom label and add a translation for each language that you want to support.
2. From the App Launcher, find and select **Admin Console**, and then select **Mobile**.
3. Click **Standard Label Translations** to generate the standard label translations.
    
    See [Manage Translations for the Life Sciences Cloud Mobile App](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_manage_translations.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app uses native Salesforce translation functionality. If multiple languages are enabled in your Salesforce org, configure translations so that your global users can access the app in their preferred language. Configure translations in Translation Workbench, then generate a translation file for mobile users to download to their devices.").
4. After the standard label translations are generated, create a metadata cache.
    
    See [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.").
5. Edit the home page.
6. In the Utterance property of the Agentforce Welcome component, enter the custom label name in curly braces, and then save your changes.
    
    For example, if the custom label is named ABC, enter `{ABC}` in the Utterance field.

When a localized user logs in to the Life Sciences Cloud mobile app on an iPad, the predefined prompt in the Agentforce Welcome component appears in the user's language.