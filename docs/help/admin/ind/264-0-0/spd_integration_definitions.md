---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c24f710ec20520ae02e45f42cf003477264f3e889c3d1e811713bc0c14a31f98
title: Service Process Studio Integration Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/spd_integration_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.spd_integration_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfddc8019d2cffc1763b62c18b874d34b309c3eaed210594127e115aa4d997dd
description: An integration definition is a framework to set up integrations with different external endpoints quickly and efficiently.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Service Process Studio Integration Definitions

An integration definition is a framework to set up integrations with different external endpoints quickly and efficiently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions with the Industry Service Excellence licenses</td></tr></tbody></table>

If a fulfillment flow requires Salesforce org to connect to an external API to send details to an external system such as a banking system or healthcare system, you can use integration definitions to quickly set up the communication with an external endpoint.

To create the integration definitions, you can choose between two options:

- External Services Defined: A low code and declarative approach to connect Salesforce with an external endpoint. Learn more about External Services Registration in [External Services Registration](https://help.salesforce.com/s/articleView?id=platform.external_services_schema.htm&type=5&language=en_US).
- Apex Defined: Gives greater control over the API call out. In this integration definition type, the end-point configuration, the input processor, and the output processor are handled in an Apex class.

Learn more about integration definitions in [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&type=5&language=en_US).

## Associate the Integration Definition with a Service Process Definition

You can associate the integration definition that you plan to use within the fulfillment flow in the Service Process Studio. When creating a service process definition, add the integration definition in the Service Process Studio as shown in this example. When you plan to migrate Service Process Definitions across the org, the associated Integration Definitions are also migrated making the post migration process easy.

![Add Integration Definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/add_integration_definition.png)