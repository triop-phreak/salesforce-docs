---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8de903b76b50719032b23c4a580e0534d7417965acd1594c3946b41d7794d789
title: Considerations for Reactivity in Screen Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_reactive_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_reactive_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81252d63fd638f5dcab403b6a2617bf20cf8c4de614583fb2ebfe5591fb63655
description: Review these considerations before you set up reactivity in your screen flows. Reactivity is supported with API version 57.0 or later.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Considerations for Reactivity in Screen Flows

Review these considerations before you set up reactivity in your screen flows. Reactivity is supported with API version 57.0 or later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

For information on how to set up components for reactivity, refer to [Make Your Screen Elements Dynamic with Reactivity](https://help.salesforce.com/s/articleView?id=platform.flow_build_make_reactive.htm&release=264.0.0&type=5 "Use supported flow screen components, formulas, and screen actions to update screen components in real time without leaving the screen. With this reactivity, you can build screens that feel like single-page applications and reduce the number of screens that users have to navigate to complete tasks. This reactivity is supported with API version 59.0 and later.")

General Considerations

- Manual outputs of components don’t support reactivity. If you manually set a component output, that variable doesn’t change on the same screen when referenced in other components.
- Help text and labels don't react to changes in other components.
- Data types are required to match when you’re mapping an output to another component’s input to support reactivity.
- If validation rules exist for custom components, reactive changes don't trigger validation.
- The global variable $Flow is reactive. All other global variables such as Custom Labels, Custom Settings, $Organization, $Profile, are not reactive.
- When mapping a `DateTime` field to `Time`, the value is converted to GMT and stays converted when navigating between screens. If mapped to a `DateTime` field, the locale is preserved. For example, if the time value is 8:00 AM in your locale, the converted GMT time could be several hours off your time locale (such as 4:00 PM). Refer to A Note About Date/Time and Time Zones for information about Converting Between Date/Time and Text and Date/Time in time zones: [Using Date, Date/Time, and Time Values in Formulas](https://help.salesforce.com/s/articleView?id=platform.formula_using_date_datetime.htm&type=5&language=en_US)