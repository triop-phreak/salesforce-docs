---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0bbe1e4fd8ed8ba989db3d24ea77d77785064ef8c1fbbcb7b089859449363c8
title: Asynchronous Interaction Pattern
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/callouts/dynamic-revenue-orchestrator-async-interaction-pattern.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/dynamic-revenue-orchestrator-async-interaction-pattern.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e6110390d131993db0621025842234cacd655595631f627e3519988025d7faa
products:
  - Revenue Cloud
---

# Asynchronous Interaction Pattern

To specify an asynchronous request, you must add the callback URI to the integration definition for Standard Fulfillment Provider or Apex Type Provider as an optional attribute.

## Standard Fulfillment Provider

-   Provide the callback URI in the integration definition to accept the callback.
-   Use these steps to set up the async callout.

    -   
        -   Use the `ResponseUri` key to retrieve the Callback URI value from the payload.
        -   Use the `StepId` key to retrieve the Fulfillment Step value from the payload. If order item ID is returned instead of Fulfillment Step ID, use `CorrelationId` key to extract the value of the step ID. For example, `callout:13Wxx0000004CAf:`.
        -   Pass the StepId value to the callback URI endpoint. Return 202 response code to ensure the Fulfillment Step is in `Running` state. Otherwise, the 200 response code completes the step.

            Here's a sample payload.

            
            ```nolang
            {
                "ResponseUri": "/services/apexrest/async/callout",
                "StepId": "802xx000001nb1MAAQ",
                "CorrelationId": "callout:13Wxx0000004CAf:",
                ...//Other values
            }
            ```

-   Extract the step ID from the request. Find the Fulfillment Step ID in the org by using the extracted step ID and update the Fulfillment Step state to `Completed`.

## Apex Type Provider

-   Provide the callback URI in the integration definition to accept the callback.
-   Set up the async callout by using Apex Type Provider.

    -   
        -   Create an Apex class that implements the `ProcessIntegrationProvider` interface.

            Here's a sample that shows the addition of a callback URI to the provider attribute for Apex Type Provider.

            
            ```apex
            global with sharing class DFOAsyncApexSample implements industriesintegrationfwk.ProcessIntegrationProvider {
            
                private static final industriesintegrationfwk.ApexProviderAttr NAMED_CRED_ATTR = 
                    new industriesintegrationfwk.ApexProviderAttr('Named Credential', 
                    'Named_Credential', 'DFOCalloutMockCreds', true, 'String');
             
                private static final industriesintegrationfwk.ApexProviderAttr CALLBACK_URL_ATTR = 
                    new industriesintegrationfwk.ApexProviderAttr('Callback URL', 
                    'Callback_URL', 'DFOCallbackUrl', true, 'String');
            
                global static List<industriesintegrationfwk.ApexProviderAttr> getProviderAttributes() {
                    List<industriesintegrationfwk.ApexProviderAttr> defaults = new List<industriesintegrationfwk.ApexProviderAttr>();
                    defaults.add(NAMED_CRED_ATTR);
                    defaults.add(CALLBACK_URL_ATTR);
                 
                    return defaults;
                }
            ```

        -   Specify the Fulfillment Step ID as the value of the `requestGuid` parameter of the `executeCallout` method. You can also extract the Step ID from the `CorrelationId` key value. For example, `"callout:13Wxx0000004CAf:"`.

            Here's a sample payload that assigns the provider attribute values.

            
            ```apex
            public interface ProcessIntegrationProvider {
                IntegrationCalloutResponse executeCallout(String requestGuid, 
                String inputRecordId, String payload, Map<String, Object> attributes);
            
                List<ProviderAttr> getProviderAttributes();
            }
            ```

    -   Set response code to 202 to indicate that the callout is asynchronously executed and in `Processing` state.

        Here's a sample payload that sets the response code.

        
        ```apex
        global with sharing class DFOAsyncApexSample implements industriesintegrationfwk.ProcessIntegrationProvider {
        ...
        IntegrationCalloutResponse executeCallout(String requestGuid, 
            String inputRecordId, String payload, Map<String, Object> attributes){
            // execute http request
            ...
            // set accepted if no failures
            IntegrationCalloutResponse acceptedResponse = 
                new IntegrationCalloutResponse(true);
            acceptedResponse.setResponseCode(202);
            
            return new IntegrationCalloutResponse();
            }
        }
        
        ```

    -   The callback URI is visible in the integration definition.

        ![Integration Definition for Apex Type Provider](https://developer.salesforce.com/media/revenue-management/dynamic_revenue_orchestrator_integration_definition_apex_type_provider.png)

-   Extract the step ID from the request. Find the Fulfillment Step ID in the org by using the extracted step ID and update the Fulfillment Step state to `Completed`.

    
    ```nolang
    FulfillmentStep step = new FulfillmentStep(id = 'stepId', State = 'Completed'); 
    upsert step;
    ```


