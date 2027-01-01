---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e384f39e903b4a4f12ca0b0eebbb566117f44b27ff568da54c9c140f1286fe3
title: Designing an External System Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_concepts_design_external_system_change_triggered_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_design_external_system_change_triggered_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e870666e3a69b96669afb6e87bb8f8c5e2bb94b6a984ef9ffc281c5873358dc
description: "To connect any flow to an external system without coding, use MuleSoft for Flow: Integration connectors in the flow. When no connector exists, you can use the HTTP Callout action to make direct API calls to external systems without coding. Run your flow when external system changes occur by selecting the External System Change-Triggered flow type. For legacy systems without APIs, you can use MuleSoft RPA processes published on Anypoint Platform as external services in your flow. For documents and unstructured data, use MuleSoft for Flow: IDP to extract information from PDFs, images, and forms."
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Designing an External System Integration

To connect any flow to an external system without coding, use MuleSoft for Flow: Integration connectors in the flow. When no connector exists, you can use the HTTP Callout action to make direct API calls to external systems without coding. Run your flow when external system changes occur by selecting the External System Change-Triggered flow type. For legacy systems without APIs, you can use MuleSoft RPA processes published on Anypoint Platform as external services in your flow. For documents and unstructured data, use MuleSoft for Flow: IDP to extract information from PDFs, images, and forms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the MuleSoft for Flow: Integration add-on. Exceptions are segment-triggered flows, activation-triggered flows, and broadcast flows, which don't require the MuleSoft for Flow: Integration add-on. <strong>Professional</strong> Edition requires the API access add-on. To purchase an add-on, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MuleSoft for Flow: Integration features used with Agentforce require the Foundations or Agentforce 1 edition. To purchase these editions, contact your Salesforce account executive.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You can edit or delete connections only in the Automation app.

## Connect with a MuleSoft for Flow: Integration Connector

MuleSoft for Flow: Integration connectors integrate external systems with flows, enabling communication, interoperability, and data exchange. Integrating siloed data by using connectors improves workflow, enhances efficiency, and provides a more connected experience for users.

You can access [pre-built templates for specific MuleSoft for Flow: Integration connectors](https://help.salesforce.com/s/articleView?id=platform.automate_ala_use_mulesoft_for_flow_integration_templates.htm&release=264.0.0&type=5 "Use a MuleSoft for Flow: Integration template to configure connectors or use AI pre-built flows to build your flow logic. These tools eliminate starting from scratch, so you can accelerate integration and customize automation for your business."). Use these templates to set up flows quickly with pre-configured logic and field mappings for your connector. You can use templates and then make your own connections. This approach makes it faster to set up connections while still letting you change the integration to fit your needs.

You can reference a MuleSoft for Flow: Integration connector in two ways within your flow. To initiate a flow based on [external system changes](https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections_create_connection.htm&release=264.0.0&type=5 "Create a connection to an external system in the Automation app."), use an [External System Change-Triggered flow](https://help.salesforce.com/s/articleView?id=platform.automate_build_flow_esct_third_party_as_trigger.htm&release=264.0.0&type=5 "To trigger a flow when a change happens in a third-party system, use an External System Change-Triggered flow. A poller checks for new records on a schedule and creates flow interviews when records are found. Create the flow from scratch or from a template."). This flow type uses the connector to poll the external system for matching triggers at your specified interval. Alternatively, [add the connector's action to a new or existing flow](https://help.salesforce.com/s/articleView?id=platform.automate_build_flow_esct_third_party_as_action.htm&release=264.0.0&type=5 "To integrate your flow with an external system, add MuleSoft for Flow: Integration connectors as actions to all existing flow types. You can add connectors to flows that trigger external system changes, records, schedules, Data Cloud-triggered flows, or autolaunched flows.") to any new or existing flow to push changes to an external system.

MuleSoft for Flow: Integration connectors are designed to maintain their currency through a structured update process. Automatic updates are applied for minor and patch versions, which helps make sure that integrations remain secure and compliant. To maintain control and stability, manually upgrade your major versions. As they become available, new connector versions appear in Show advanced options, where you can select specific action or trigger versions.

For more information about supported triggers and actions, refer to [Third-Party Connectors](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_connectors.htm&release=264.0.0&type=5 "Use MuleSoft for Flow: Integration connectors in your flows for no-code connectivity to external systems. Each external system that connects to Flow Builder behaves in different ways depending on how the external system stores the information that you want to retrieve and manipulate. Review each connector's reference page to understand which triggers and actions are available.") and view the respective connector reference.

For an overview of how to set up MuleSoft for Flow: Integration and to create automated connections between systems, refer to [Get Started with MuleSoft for Flow: Integration](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_mfi.htm&release=264.0.0&type=5 "Use MuleSoft for Flow: Integration to create automated connections between systems, so you can keep data up-to-date, reduce manual work, and respond faster to business events.").

## Connect by API Without a MuleSoft for Flow: Integration Connector

If there isn’t a connector available for your external system, and your system has an API, you have several connection options. For simple connections by using HTTP protocols, you can use the HTTP Callout action in your flow for direct API integration. The HTTP Callout action in Flow Builder connects your flow to the outside system directly by using External Services. You don't need to write code, work with a developer, or use a middleware tool. However, you must have the API documentation for the endpoint you’re calling.

For more complex connections, you can build your connection in Setup and then create an action in API Catalog, which makes it available in flows, Agentforce, and other Salesforce products.

## Connect to a System Without an API

When external systems don't have APIs or connectors available, you can build MuleSoft RPA processes. These processes interact with desktop and web apps, and then invoke these processes from your flow. With MuleSoft RPA, your flow can:

- Launch and interact with a web browser and web-based apps
- Open and control desktop applications
- Extract data from apps that don't have API access
- Automate form filling and data entry across multiple systems

Unlike MuleSoft for Flow: Integration connectors that use APIs, MuleSoft RPA processes mimic human interactions with apps. The processes make them useful to get data from older systems or apps that don't have modern integration features.

## Process Documents with MuleSoft for Flow: IDP

When traditional APIs aren't available or when data lives in documents, use MuleSoft for Flow: IDP for document processing. To customize your document processing settings and extract structured data from unstructured documents, such as PDFs, images, and forms, use document processing features in Flow Builder.

Document processing uses AI models to understand the structure of the document and get important information. Use it for processing invoices, forms, contracts, and other business documents that don't have accessible APIs.

## Select Your Integration Method

Select the appropriate integration method based on your external system's capabilities:

- MuleSoft for Flow: Integration Connectors–Use when a connector is available and you need real-time connectivity.
- HTTP Callout Action–Use in a flow for simple connections to APIs that use an HTTP protocol.
- API Catalog–For complicated integrations that you plan to use throughout your Salesforce org, set up your integration one time and then use it in Flow Builder and other Salesforce features.
- External System Change-Triggered Flows–Use when you must poll for changes in systems with APIs
- MuleSoft RPA–Use to interact with desktop or web applications when APIs aren't available.
- Document Processing–Use when your data is in digital or scanned documents (PDFs, images, forms).

## Polling Failure and Recovery in External System Change-Triggered Flows

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important

External System Change-Triggered flows use a poller to fetch records on the selected schedule.

**Polling Behavior and Deactivation**

- **Retries:** When polling fails, the flow tries again up to 3 consecutive times.
- **Automatic Deactivation:** Happens after the third consecutive poller failure. This behavior applies to poller-level failures (for example, authentication or connectivity), but doesn't apply to individual record-level failures.
- **Reactivation:** If poller failure deactivates the flow, resolve the underlying issue and reactivate the flow manually.

**Poller Limits and Exceptions**

- **Pre-execution Failures:** If the poller fails before execution starts, no fault path is available at the **Start** element.
- **Payload Limits:** A poll response that exceeds 128,000 characters (including data and metadata) exceeds the payload limit.

For more information, see [MuleSoft for Flow: Integration Limits & Considerations](https://help.salesforce.com/s/articleView?id=platform.automate_flow_considerations_mulesoft_for_flow_limits.htm&release=264.0.0&type=5 "When establishing connections to external systems, keep these limitations in mind.").

## Examples

With a connection to an external system, examples of the tasks your flow can do include:

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example

- Update the related Contact in Salesforce when a contact is updated in NetSuite
- Update the data in QuickBooks Online when an Order is updated in Salesforce
- Create an issue in Jira when a Case is created in Salesforce and escalated to engineering
- Sync a Lead created in one Salesforce org to a Lead in another Salesforce org
- Extract customer data from a legacy desktop application and create Salesforce records
- Automate web form submission on external websites to capture lead information
- Automate data entry across multiple web-based systems
- Extract invoice data from PDFs and automatically create records in Salesforce

- **[Understand Value Maps in MuleSoft for Flow: Integration](https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_value_maps.htm&release=264.0.0&type=5)**  
    Use value maps to translate source values to target values by using a reusable global resource across flows.

#### See Also

- [Flow Types](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_type.htm&release=264.0.0&type=5 "A flow's type determines which elements and resources you can add and how you can distribute the flow. For example, embed a screen flow on a page to gather information from visitors. Alternatively, distribute an autolaunched flow with a custom button that users select to run the flow in the background. Similarly, you can add a Custom Error element only in a record-triggered flow, whereas you can add a Choice resource type only in a screen flow.")
- [Get Started with Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started.htm&release=264.0.0&type=5 "Plan your automation carefully to ensure a successful solution. Whether building traditional flows or using AI agents, define clear goals and specific instructions before you start. Identify business challenges and their root causes to determine which automation approach best solves your process issues.")