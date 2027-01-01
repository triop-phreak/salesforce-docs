---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0dfb94cd521f2cc0268bbfa820eeebf1e7012fc4d66efd1a2392f2170e84088e
title: Advanced Screen Flow Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_advanced_screen_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_advanced_screen_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b38f3e1d35230e9401bf32de5abd4fe3c1b41c7641a460691d8138963d01d48c
description: Add advanced capabilities to screen flows, such as displaying record fields directly on screens and translating content for international users.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Advanced Screen Flow Options

Add advanced capabilities to screen flows, such as displaying record fields directly on screens and translating content for international users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

After you get comfortable with the basics of building screen flows, explore these advanced options to create powerful and accessible flows.

- **[Adding Record Fields to Flow Screens](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen_adding_record_fields_to_flow_screens.htm&release=264.0.0&type=5)**  
    Build flow screens faster by adding fields directly from your Salesforce objects. When you add a record field to a flow screen, its name, data type, help text, requiredness, and, in certain cases, existing values are automatically configured. Record fields use a record variable to determine which fields can be placed on a flow screen and their configuration.
- **[Translate Flow Screen Components](https://help.salesforce.com/s/articleView?id=platform.flow_translate.htm&release=264.0.0&type=5)**  
    To use multilingual labels for most flow screen components, use Translation Workbench. Flow screen components in beta and some generally available flow screen components don’t support this functionality. For those generally available flow screen components, use the `$Label` global variable to specify custom labels. Create the custom labels before referencing them in a flow.