---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 489f3ede56db8ddee73ab2f446ded3668aa72e023dbeb4e54b6231d31b77079e
title: Metadata Available for Translation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/translatable_customizations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.translatable_customizations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08b11e216e4491a58fca494172dadbb5f0f6a3bbf2e7d2efbe0c502ad449afec
description: You can translate metadata labels only for certain Salesforce Setup components.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Metadata Available for Translation

You can translate metadata labels only for certain Salesforce Setup components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Standard objects aren’t available in Translation Workbench. Use the rename tabs and labels interface for standard object translation.

To view the translatable metadata labels in your Salesforce organization, first enable Translation Workbench. Then, from the Translate Setup page, select a Setup component. If needed, select **Object**, **Custom Report Type Entity**, **Flow**, **Flow Type**, **Flow Component**, or **Aspect**.

You can translate the following components.

- Action
- Address Country
- Address State
- Apex Sharing Reason
- App
- Button and Link Label
- Chatter Extension
- Custom Field
- Custom Labels
- Custom Report Type
- Dashboard\*
- Dashboard Component\*
- Data Category
- Data Category Group
- Division
- Feed Filter
- Field Set
- Flow
- Global Value Set
- Layout Section
- Lookup Filter
- Managed Content Node Type
- Managed Content Type
- Navigation Menu Item (for Experience Cloud sites)
- Path Step Rich Text
- Picklist Value (For standard picklist values provided by Salesforce, only editable picklist values are available in the Translation Workbench.)
- Prompt
- Prompt Version
- Record Type
- Report\*
- Reputation Level (for Experience Cloud sites)
- S-Control
- Solution Category
- Stamp
- Standard Field Help
- Timeline Object Definition
- Validation Error Message
- Web Tab (also includes Lightning component and Visualforce tabs)
- Workflow Task

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important Visualforce pages supersede s-controls. Organizations that haven't previously used s-controls can’t create them. Existing s-controls are unaffected and can still be edited.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note The components marked with an asterisk (\*) cannot be exported.

#### See Also

- [Supported Languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5&language=en_US)
- [Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.workbench.htm&release=264.0.0&type=5 "Use Translation Workbench to maintain translated values for metadata and data labels in your Salesforce org. Specify languages for translation and assign translators for each language. Manage translated values for any Salesforce supported language. Translators can maintain translations directly through the workbench, or you can export translation files for bulk translation imports.")