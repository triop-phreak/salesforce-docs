---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7a23dd7af0629119327f60f656f22df946b589e2ad5d9fd81445fe2eb62e6bd
title: Flow Components for Metadata Translation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/workbench_flow_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.workbench_flow_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3ee52654a94f1b9e495aa1287fc148739759a5b84f5c69a7ffb2751d2e4976e
description: Flow components are the parts of a flow you can translate.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Flow Components for Metadata Translation

Flow components are the parts of a flow you can translate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

  
| Flow Component | Description | Where Translation Appears |
| --- | --- | --- |
| Definition | The flow name | The flow interview’s title bar. |
| Version | The version label of a flow | The active flow version label is the flow definition label by default, so it appears in the flow interview's title bar. When you enter the flow definition and its translation manually, the translated definition label overrides the active flow version label. When the flow definition label doesn't have a translation, the translated version label appears as the flow interview's title. |
| Screen Info | Aspect includes help text and paused messages | Help text and paused messages for the overall screen. |
| Screen Field | Aspect includes labels, description, help text, and error messages for screen components | Field-level text on a screen. The description aspect is the text for screen output components. |
| Choice | Aspect includes field labels, help text, text input labels | Field-level text for choice components. |
| Stage | Stage labels | Screen components that can reference stage labels, including Display Text components and attributes for screen components that require Lightning runtime. |
| Text Template | Aspect includes text in a text template | All the pages of a survey. Available only in Salesforce Surveys. |
| Custom Error | Aspect includes error messages in a Custom Error element | A window on a record page, inline with a field on a record page, or as part of an API response if the flow is triggered by a record modification made by an API call. Available only in record-triggered flows. |

#### See Also

- [Metadata Translation](https://help.salesforce.com/s/articleView?id=platform.workbench_metadata_translation.htm&release=264.0.0&type=5 "When you enable multiple languages in your Salesforce org, Salesforce translates some labels for you, based on the language type. For labels without a default translation, you can localize your apps and custom functionality for any Salesforce supported language through metadata translation.")
- [Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.workbench.htm&release=264.0.0&type=5 "Use Translation Workbench to maintain translated values for metadata and data labels in your Salesforce org. Specify languages for translation and assign translators for each language. Manage translated values for any Salesforce supported language. Translators can maintain translations directly through the workbench, or you can export translation files for bulk translation imports.")
- [Considerations for Translating Flows](https://help.salesforce.com/s/articleView?id=platform.workbench_flow_considerations.htm&release=264.0.0&type=5 "When you use Translation Workbench to translate flows, note these considerations.")