---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a14d52a3da9e48604c47cc6b24087148d9c12a28e0759085b4125298b25bb8c
title: Callouts in Dynamic Revenue Orchestrator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/callouts/dynamic-revenue-orchestrator-callouts-overview.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/dynamic-revenue-orchestrator-callouts-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c2920b403fe986655a46a013645b22d7f42d5978b642c65bbc6d35bccc408d7
products:
  - Revenue Cloud
---

# Callouts in Dynamic Revenue Orchestrator

Use callout step types to make ‌HTTP calls to an external system. Callout step types use the Data Consumption Framework and Process Type Integration for interface management and communication with external systems.

Use callout step types to implement these features.

-   Endpoint configuration
-   Authentication parameters
-   Default sync and async implementation
-   Extensions or Apex Interfaces
-   Error handling and fallout management
-   Request and response logging
-   Timeouts

Dynamic Revenue Orchestrator supports these types of callouts.

|Type|Description|
|----|-----------|
|Standard Fulfillment Provider|Use this callout provider to use a fixed payload structure to request an order. You can also define Omnistudio Integration Procedures for request transformation and response handling.|
|Apex Type Provider|Use this callout provider to implement custom integration scenarios via the `industriesintegrationfwk.ProcessIntegrationProvider ` Apex interface.|
|External Services Defined Provider|Use this callout provider to implement custom integration scenarios via external services through the OpenAPI specification. You can also define Omnistudio Integration Procedures for request transformation and response handling. To use this callout, the Omnistudio Admin and Omnistudio Runtime permissions are required.|

Callouts support these integration patterns.

|Type|Description|
|----|-----------|
|Sync|The callout step is completed when the external system returns a response.|
|Async|The callout step is set to `In Progress` when the external system returns the acknowledgment response with 202 HTTP code. The system waits until the external system sends a callback response to complete the callout step. See [Asynchronous Interaction Pattern](https://developer.salesforce.com/docs/revenue/revenue-management/guide/dynamic-revenue-orchestrator-async-interaction-pattern.md).|

-   **[Configure Callout Settings](https://developer.salesforce.com/docs/revenue/revenue-management/guide/dynamic-revenue-orchestrator-callout-configuration-steps.md)**  


    Before you set up a callout provider, configure the callout settings. The settings include the creation of a named credential and an external credential, the creation of an integration definition, and the configuration of a fulfillment step definition.

-   **[Standard Fulfillment Provider](https://developer.salesforce.com/docs/revenue/revenue-management/guide/dynamic-revenue-orchestrator-default-order-fulfillment-provider.md)**  


    The Standard Fulfillment Provider or `CalloutIntegrationProvider` is a provider for the order fulfillment usage type. A Fulfillment Designer can configure this provider.

-   **[Apex Type Provider](https://developer.salesforce.com/docs/revenue/revenue-management/guide/dynamic-revenue-orchestrator-apex-type-provider.md)**  


    Implement custom integration logic via Apex by using the Apex Type Provider. This provider requires an Apex Integration Developer to implement a custom Apex adapter interface.

-   **[External Services Defined Provider](https://developer.salesforce.com/docs/revenue/revenue-management/guide/dynamic-revenue-orchestrator-external-services-defined-provider.md)**  


    Generate interface contract and Apex types by using external services and Open API compatible schema.

-   **[Asynchronous Interaction Pattern](https://developer.salesforce.com/docs/revenue/revenue-management/guide/dynamic-revenue-orchestrator-async-interaction-pattern.md)**  


    To specify an asynchronous request, you must add the callback URI to the integration definition for Standard Fulfillment Provider or Apex Type Provider as an optional attribute.

-   **[Input and Output Transformation Processors](https://developer.salesforce.com/docs/revenue/revenue-management/guide/dynamic-revenue-orchestrator-input-output-processors.md)**  


    Use input and output processors to process a standard fulfillment request before sending it to an external system.


**See Also**  


-   [*Salesforce Help*: Data Consumption Framework](https://help.salesforce.com/s/articleView?id=ind.consumption_framework.htm&type=5)

