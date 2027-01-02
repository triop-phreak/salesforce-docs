---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84c823e4b911eaf7c26efcfdb637cc9f5d1f3ec9cb0098b260822a27cd4b0a68
title: IntegrationHandler Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-commonserviceexcellence/apex-commonserviceexcellence-integrationhandler-methods.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-commonserviceexcellence-integrationhandler-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f6d435faaa3855ba747af4ecb951a08e12c8e6baaba36df19a0ad9468febd13
products:
  - Financial Services
---

# IntegrationHandler Methods

The following are methods for `IntegrationHandler`. You can use the call method to invoke the executeOmniCallback or getOmniContinuation method, or you can invoke those methods directly.

-   **[call(action, args)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-commonserviceexcellence-integrationhandler-call.md)**  


    This method calls one of the available IntegrationHandler actions and passes arguments to that action.

-   **[executeCallout(requestId, payload, devName)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-commonserviceexcellence-integrationhandler-executecallout.md)**  


    Calls the provider class defiled in the Integration Definition record referenced by the devName parameter. The Industries: SendApex Async Request invocable action calls this method.

-   **[executeLightningCallback(labels, state)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-commonserviceexcellence-integrationhandler-executelightningcallback.md)**  


    Calls back the method that is called automatically after the Continuation from getLightningContinuation is executed. Internally calls the callback method of the provider.

-   **[executeOmniCallback(input, output, options)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-commonserviceexcellence-integrationhandler-executeomnicallback.md)**  


    Calls back the method that is called automatically after the Continuation from getOmniContinuation is executed. Internally calls the callback method of the provider.

-   **[getLightningContinuation(requestId, params, devName, input)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-commonserviceexcellence-integrationhandler-getlightningcontinuation.md)**  


    Gets the Continuation object returned by the provider defined in the Integration Definition record referenced by the devName parameter.

-   **[getOmniContinuation(requestId, params, options, devName, input)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-commonserviceexcellence-integrationhandler-getomnicontinuation.md)**  


    Gets the Continuation object returned by the provider defined in the Integration Definition record referenced by the devName parameter.


