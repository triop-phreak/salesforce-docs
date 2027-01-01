---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e6f8b6e223a077f68e4ab658c56a7321f420db5f8356881aca9f86571fb98ee
title: Connecting to an API Without a Connector Using HTTP Callout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_http_callout.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_http_callout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dee19ba1ea872a418148478882f6604064e453a72b127c0a6a8647f8b85e8578
description: Use HTTP Callout to connect flows to external APIs without coding, eliminating the need for developers or middleware tools. Flow Builder automatically generates external service registrations and Apex classes when you configure the action. Use the API response data as input in Salesforce.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Connecting to an API Without a Connector Using HTTP Callout

Use HTTP Callout to connect flows to external APIs without coding, eliminating the need for developers or middleware tools. Flow Builder automatically generates external service registrations and Apex classes when you configure the action. Use the API response data as input in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Admins who have the Customize Applications user permission can use HTTP Callout. Ensure you are familiar with how APIs work and have the API document for the endpoint you’re calling.

The HTTP Callout configuration is powered by External Services, which makes the action reusable and invocable in Flow Builder and across your Salesforce org. Before you configure an integration with HTTP Callout, you set up authentication in Setup > Named Credentials so that the external service can connect to the API.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example

You can use HTTP Callout to connect a flow to a variety of APIs.

- Get address information using a map API–When a user enters an address into a screen flow, a real-time call to the Maps API provider is triggered. The provider sends back details on the address and displays business hours within the screen flow.
- Get weather conditions with a weather service API–Perform a daily callout to a weather service and check the weather for a specific area. If the weather meets certain conditions, notify students that class is indoors or outdoors.
- Get payment authorization information with a payment processing API–Call a payment processor with an invoice number and verify whether a payment has been made and has cleared.
- Add records to an inventory system when product records are added to Salesforce.
- Add leads and contacts to an external marketing automation tool.
- Process a payment transaction through an external payment gateway.
- Update existing order information in an external order management system.

- **[HTTP Callout Considerations and Limits](https://help.salesforce.com/s/articleView?id=platform.flow_http_callout_considerations.htm&release=264.0.0&type=5)**  
    When using HTTP Callout, keep these considerations and limits in mind.
- **[Configuring an HTTP Callout Action](https://help.salesforce.com/s/articleView?id=platform.flow_http_callout_configuring.htm&release=264.0.0&type=5)**  
    Connect Flow Builder to an HTTP-based API without using code. To establish a connection between the API and Salesforce, you create an external credential and a named credential in Setup. Then, HTTP Callout guides you through describing the functionality of your API and the endpoint that you’re connecting to. Based on the information that you enter, Flow Builder generates an external service with a corresponding invocable action that you can use across Salesforce.
- **[Manage HTTP Callout Actions](https://help.salesforce.com/s/articleView?id=platform.flow_http_callout_manage.htm&release=264.0.0&type=5)**  
    When you create an HTTP Callout action in a flow, Flow Builder creates an external service object and an invocable action object. Anyone with permissions in your org can reuse the invocable action in Flow Builder and across Salesforce.

#### See Also

- [_Salesforce Help_ : Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&language=en_US)
- [_External Link_: FDA API](https://open.fda.gov/apis/openfda-fields/)
- [_External Link_: NPPES NPI Registry API](https://npiregistry.cms.hhs.gov/api-page)