---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2a8db50612ebe9a6d8af1807676b8f04e489fef88b0f5f019987a74aee08446
title: Flow Translation Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_considerations_salesforce_features_translation.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_considerations_salesforce_features_translation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60a0bc30679ada11070ee8f96846afd6c254b7fe9bacae8e77c4dd373ccb72b1
description: When you use Translation Workbench to translate flows, note these best practices.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Translation Best Practices

When you use Translation Workbench to translate flows, note these best practices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

- Keep your labels as short as possible. The translated label can’t exceed 1,000 characters (or 255 characters for definition name and version name). If you have a long label for a display text field, consider breaking it up into multiple fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note Each use of a merge field in a label reduces the 1,000-character limit by 66 characters. For example, even though `{!Account.Name}` is only 15 characters long, it counts as 66 characters toward the limit.
- When updating a primary label, check whether it has translations, and update as needed.
- Avoid text templates when translating an email body or other formatted block text.
- Avoid using logic that references translated values.

#### See Also

- [_Salesforce Help_: Considerations for Translating Flows](https://help.salesforce.com/s/articleView?id=platform.workbench_flow_considerations.htm&language=en_US)
- [Translate Flow Screen Components](https://help.salesforce.com/s/articleView?id=platform.flow_translate.htm&release=264.0.0&type=5 "To use multilingual labels for most flow screen components, use Translation Workbench. Flow screen components in beta and some generally available flow screen components don’t support this functionality. For those generally available flow screen components, use the $Label global variable to specify custom labels. Create the custom labels before referencing them in a flow.")