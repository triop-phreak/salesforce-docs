---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73098a5eed191b8730ddd2f16c88469091af46487812513c2d372860804744d2
title: Add Translation Languages and Translators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_add_translation_language_and_translators.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_add_translation_language_and_translators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8718835f271458fc8111d63570a97bab66056bd549685cc0670cdff01561a80f
description: Add languages for translation, assign translators for each language, and activate or deactivate a language’s translations.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Add Translation Languages and Translators

Add languages for translation, assign translators for each language, and activate or deactivate a language’s translations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Before adding a language for translation, ensure that you select languages for your org and enable Translation Workbench.

1. From Setup, in the Quick Find box, enter Translation Language Settings, and then select **Translation Language Settings**.
2. To add a language, click **Add**.
3. From the Language dropdown, select a language.
4. To make the translations available to your users, select **Active**.
    
    Users can change their personal language anytime even if the language is active in the Translation Workbench.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note We recommend that you make a language active after the translators translate all values.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Inactive status controls only what users see: it doesn't affect exports or imports. Inactive languages are still included in exported translation files and remain available for translators to work on.
5. Under Identify Translators for this Language, select a user from the Available List box, and then click **Add** to move the user to the Selected List box.
    
    The selected user controls the language translation.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png)
    
    Important Assign translators the View Setup and Configuration permission to enable them to translate. Users can translate only assigned languages.
6. Save your changes.