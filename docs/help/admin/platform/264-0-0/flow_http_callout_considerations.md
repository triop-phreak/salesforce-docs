---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34cbc31a83b038e91a3c04b0fea929dc567a13be5db6e0d39565d25a1fbb88d6
title: HTTP Callout Considerations and Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_http_callout_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_http_callout_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03b42832e95695f37946e10944fb34297b98e07586f889b39205db03c73994a9
description: When using HTTP Callout, keep these considerations and limits in mind.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# HTTP Callout Considerations and Limits

When using HTTP Callout, keep these considerations and limits in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## Considerations

- JSON response with fields in a list that have the same data type is supported. For example, \[1, 2, 3, 4\] is a list of numbers with the same data type. But \[“one”, 2, “three”, “four”\] doesn’t have the same data type because 2 is a number, and the other values are strings.
- To ensure proper handling of empty responses from an HTTP callout, use an empty JSON object `{}` or an empty JSON array `[]` instead of an empty string `""`.
- Enum data type isn’t supported. For example, if the API includes a Status field with finite values of Accepted and Rejected, the values don’t appear in Flow Builder as a multi-picklist. The Status field is instead inferred as a string data type and the callout response includes one value. See [Enums](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_enums.htm).
- Float and long data types aren’t supported. If the API response provided during configuration includes a field with float or long data types, you can set the data type to integer or double.
- Include headers within the named credential when configuring the authentication, which supports global merged fields. Set headers on the URL endpoint for the callout rather than the invocable action.
- Request headers aren't supported. Instead, you can either set the headers as part of credentials or manually update the OpenAPI specification in the external service. This converts the HTTP Callout into a standard external service.
- When you call out to an external service action, a response status code of 300 or greater is returned as an error. Handle the error from an action by using a fault path. For example, you can get the error message from the fault path and show it to the user.
- If a property name in the API conflicts with an Apex reserved keyword, External Services encodes the name to make it compatible with Apex. The encoded name, not the original name, can appear in Flow Builder. During the callout, External Services uses the original name. For more information, see [Apex Reserved Keywords](https://help.salesforce.com/s/articleView?id=platform.external_services_schema_def_apex_reserved_keywords.htm&language=en_US).

## Limits

- Every time you create an HTTP callout action within Flow Builder, it auto-generates an external service registration. For more information, see [Callouts and Callbacks: Limits and Usage](https://help.salesforce.com/s/articleView?id=platform.external_services_schema_def_usage_considerations.htm&language=en_US).
- You can have up to 15 nested levels of fields and objects in a JSON hierarchy.

#### See Also

- [_Salesforce Help_: Salesforce Features and Edition Allocations](https://help.salesforce.com/s/articleView?id=xcloud.overview_limits_general.htm&language=en_US)
- [_Salesforce Help_: Schema Definition Support](https://help.salesforce.com/s/articleView?id=platform.external_services_intro_schema_definitions.htm&language=en_US)
- [Considerations for the Apex-Defined Data Type](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_apex_data_type.htm&release=264.0.0&type=5 "Understand these considerations when you’re building flows that include an Apex-defined data type.")