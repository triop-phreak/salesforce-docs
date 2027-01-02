---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ca3e2053d1677fcdc7d82ce938ca3dde969077223c7de7c756ea4c5d05c0c1a
title: External Services Defined Provider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/callouts/dynamic-revenue-orchestrator-external-services-defined-provider.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/dynamic-revenue-orchestrator-external-services-defined-provider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ff871054699dad988b2db8bf8517bb18d3efc75fce55bfd6585e18c1d596559
products:
  - Revenue Cloud
---

# External Services Defined Provider

Generate interface contract and Apex types by using external services and Open API compatible schema.

To ‌configure the callout settings for External Services Defined Provider, see [Configuration Steps](https://developer.salesforce.com/docs/revenue/revenue-management/guide/dynamic-revenue-orchestrator-callout-configuration-steps.md).

​​As an integration specialist user or admin user, perform these steps.

-   Set up an external service and actions.
-   In the external service definition, include integration parameters such as error codes, credentials, and path.

## External Service

Use external services for outbound integrations from Salesforce by using low-code, process-based integrations to enhance your Apex integrations. See [External Services](https://help.salesforce.com/s/articleView?id=platform.external_services.htm&type=5).

## Integration Definition Configurations

You can configure these additional features for the integration definition.

-   Select the **Save the request and response as attachments to the record** checkbox for the integration definition to save request and response payloads as attachments to the Integration Provider Execution record. Content publish limits apply when saving request and response payloads as attachments. Use [Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&type=5) for secure storage of sensitive information.

-   [Define Input and Output Processors for the Integration Definition](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/dynamic_revenue_orchestrator_input_output_processors.htm) for the pre-processing of the standard fulfillment request before you send the request to an external system. See [Omnistudio Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&type=5).

See [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5).

## Step Definition

Set the created integration definition on the Step Definition record with `Callout` as the step type.

