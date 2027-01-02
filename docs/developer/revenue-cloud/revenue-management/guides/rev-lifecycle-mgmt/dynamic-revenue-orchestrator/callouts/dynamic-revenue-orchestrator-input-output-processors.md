---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b136bdcb70f5b7f09b9750d7bdf147eb306aad2bccc1db91f73458b8c3c235b1
title: Input and Output Transformation Processors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/callouts/dynamic-revenue-orchestrator-input-output-processors.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/dynamic-revenue-orchestrator-input-output-processors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34d48481c0a003634cd339d122886d480b5b813c77b234c83663a47c744182d2
products:
  - Revenue Cloud
---

# Input and Output Transformation Processors

Use input and output processors to process a standard fulfillment request before sending it to an external system.

## Prerequisites

-   Omnistudio license is required.
-   Omnistudio Admin permission set license is assigned to Integration Configuration User (Fulfillment Designer).
-   The input and output procedure attributes of an integration definition, which are available from Setup, are assigned with the Omnistudio Integration Procedure request and response. You can use `Type_Subtype` or `Id` of OmniProcess as the values for attributes.

When a callout step is executed, these steps are followed.

-   The defined integration procedures are identified for request and response handling from an integration definition.
-   The input processor generates the request by using `Fulfillment Step Source > SourceIdentifier` as the `InputRecordId` input parameter value. For example, the ID of an order item.
-   The output processor handles the response by passing a map to the Integration Procedure service. The results from the Integration Procedure are used to identify any errors and details are passed to Dynamic Revenue Orchestrator.

