---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c35968307a426f5f5779babf4e1bd1cb4577587b0621522c74703f605b9e4d66
title: Manage Translations for the Life Sciences Cloud Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_mobile_app_setup_manage_translations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_manage_translations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c985ec1c9e388241c1ccd254ac4f51fe269db5e05293ca44286747e28250ae82
description: The Life Sciences Cloud Mobile app uses native Salesforce translation functionality. If multiple languages are enabled in your Salesforce org, configure translations so that your global users can access the app in their preferred language. Configure translations in Translation Workbench, then generate a translation file for mobile users to download to their devices.
products:
  - Life Sciences
release: "264"
---
# Manage Translations for the Life Sciences Cloud Mobile App

The Life Sciences Cloud Mobile app uses native Salesforce translation functionality. If multiple languages are enabled in your Salesforce org, configure translations so that your global users can access the app in their preferred language. Configure translations in Translation Workbench, then generate a translation file for mobile users to download to their devices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Before you generate the Standard Label Translations document, complete these steps.

- Activate the languages to translate in Translation Language Settings in Setup.
- Activate the records to translate in the Object Metadata Cache Configuration page.

1. From the App Launcher, find and select the **Life Sciences Commercial** app.
2. Click **Admin Console**.
3. Select **Mobile** and then select **Metadata Cache**.
4. Locate the Standard Label Translations area and click **Create Standard Label Translations Document**.
    
    If the Last Refreshed Date isn’t set, the translation file isn't generated for the first time.
    
    Wait for the system to generate the file. A success notification confirms the completion.
5. Generate a new metadata cache for the required profiles so the translations are included in the cache.

- **[Download Standard Label Translations](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_download_standard_label_translations.htm&release=264.0.0&type=5)**  
    After you generate the Standard Label Translations document, download it from Salesforce Classic so you can review the translated labels.

#### See Also

- [_Salesforce Help_: Support Users in Multiple Languages](https://help.salesforce.com/s/articleView?id=platform.workbench_overview.htm&language=en_US)
- [_Salesforce Help_: Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US)