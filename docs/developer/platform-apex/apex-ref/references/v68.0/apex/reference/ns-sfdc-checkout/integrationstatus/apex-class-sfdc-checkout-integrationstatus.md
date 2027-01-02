---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed5cda6a28f83b2531aa059459368f9670bbb29da75eb5067ea55c66bb4a0f1d
title: IntegrationStatus Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-sfdc-checkout/integrationstatus/apex-class-sfdc-checkout-integrationstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-sfdc-checkout-integrationstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffa04194d5b3c085518adf6057fcb844bd1e9930cca492c42b11d5480e1fd288
products:
  - Salesforce Platform
---

# IntegrationStatus Class

Supports synchronous execution of Apex integrations for B2B Commerce. The implementation must return the status of the execution.

## Namespace

[sfdc_checkout](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-sfdc-checkout.md)

## Usage

You must specify the `sfdc_checkout` namespace when creating an instance of this class.

-   **[IntegrationStatus Properties](#integrationstatus-properties)**  


## IntegrationStatus Properties

The following are properties for `IntegrationStatus`.

-   **[status](#status)**  


    Indicates the status of the integration process and whether or not it completed successfully.


### status

Indicates the status of the integration process and whether or not it completed successfully.

#### Signature

`public sfdc_checkout.IntegrationStatus.Status status {get; set;}`



#### Property Value

Type: [sfdc_checkout.IntegrationStatus.Status](https://developer.salesforce.com/docs/platform/apex-ref/references/integrationstatus.status/apex-enum-sfdc-checkout-integrationstatus.status.md)

