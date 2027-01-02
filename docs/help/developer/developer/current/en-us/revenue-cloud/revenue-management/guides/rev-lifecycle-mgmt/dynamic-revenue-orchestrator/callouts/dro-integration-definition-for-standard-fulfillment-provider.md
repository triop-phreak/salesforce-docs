---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26386aa036ec14eadfd837380eff35da785318d437172b2e93fb4f24600d1935
title: Integration Definition for Standard Fulfillment Provider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/callouts/dro-integration-definition-for-standard-fulfillment-provider.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/dro-integration-definition-for-standard-fulfillment-provider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79c9c2b44869c06d6072bae938c54168275dab6c4bf103a32540541128c93cac
products:
  - Revenue Cloud
---

# Integration Definition for Standard Fulfillment Provider

Use supported attribute values of an integration definition for a Standard Fulfillment Provider to implement features as per your requirement.

The Standard Fulfillment Provider supports these attribute values.

![Integration Definition for Standard Fulfillment Provider](https://developer.salesforce.com/media/revenue-management/dro_integration_definition_standard_fulfillment_provider.png)

|Attribute Name|Description|
|--------------|-----------|
|Named Credentials|API name of the associated named credentials.|
|Path|Additional string that's added to the URL specified in the named credential endpoint.|
|Timeout (ms)|Number of milliseconds to set as a timeout parameter for the HTTP connection.|
|Callback URI|Attribute used by a third party as the callback to process steps in case of a async callout. Additionally, this attribute also indicates these scenarios. The configured callout is an async callout; If callback URI is defined, then it's included as the `ResponseUri` parameter value in the default payload for Standard Fulfillment Provider. For example, a `ResponseUri` parameter value as `/services/apexrest/async/callout`; The executor expects 202 response code from the remote destination; or The 202 response code keeps the Fulfillment Step state as Running whereas 200 response code completes it.|
|Input Processor|`Type_Subtype` or `Id` of OmniProcess to process the input payload.|
|Output Processor|`Type_Subtype` or `Id` of OmniProcess to process the output payload.|
|Item Encoding Style|Required. Encoding style for fulfillment transaction items and sales transaction items. Valid values are `Flat`—Includes a list of fulfillment transaction items and sales transaction items without any hierarchy details in the payload; or `Structure`—Includes a list of all child line items if the step's source line item has a hierarchy of line items associated with it.If item encoding style is configured as `Structure` on a fulfillment order line item or a sales transaction item, then the payload contains the details of the line item that the fulfillment order line item or sales transaction item is decomposed from.If the fulfillment order line item or sales transaction item is decomposed from the root of a bundle order line item or sales transaction item, then the payload contains the entire order line item or sales transaction item bundle structure. The default value is `Flat`.|
|Attribute Encoding Style|Required. Generates the payload for attributes based on the specified encoding style. Valid values are `Flat`—Includes specific details in key-value pair format that doesn't include granular details of attributes or `Structure`—This payload structure includes granular details of attributes. The default value is `Structure`.|
|Send Empty Attributes|If this checkbox is selected, the request payload includes empty attribute values wherever applicable.|
|Send Payload|If this checkbox is selected, a default request payload is generated to optimize processing performance. If this checkbox isn't selected, a value for the input processor is required.|

