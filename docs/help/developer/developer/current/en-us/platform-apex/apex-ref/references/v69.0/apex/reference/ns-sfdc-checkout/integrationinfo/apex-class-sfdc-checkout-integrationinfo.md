---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 402c3466fb9a690532698025a9356dcb5de066700111ead45b1124f767a5bf23
title: IntegrationInfo Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-sfdc-checkout/integrationinfo/apex-class-sfdc-checkout-integrationinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-sfdc-checkout-integrationinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28f2dbf2d0fd6e6957188d3f305633676030dfa5807c3d5995f6ce43c515a10d
products:
  - Salesforce Platform
---

# IntegrationInfo Class

Provides the values that B2B Commerce Checkout uses to map requests to responses, necessary metadata, and context.

## Namespace

[sfdc_checkout](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-sfdc-checkout.md)

## Usage

This class provides information about a B2B Commerce integration. An instance of this class is passed as a parameter into the integration interface.

-   **[IntegrationInfo Properties](#integrationinfo-properties)**  


## IntegrationInfo Properties

The following are properties for `IntegrationInfo`.

-   **[integrationId](#integrationid)**  


    The unique ID of a B2B Commerce integration.

-   **[jobId](#jobid)**  


    The ID of the job, specific to the Salesforce Background Operation framework.

-   **[siteLanguage](#sitelanguage)**  


    Site language to be used by third party services.


### integrationId

The unique ID of a B2B Commerce integration.

#### Signature

`public String integrationId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### jobId

The ID of the job, specific to the Salesforce Background Operation framework.

#### Signature

`public String jobId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### siteLanguage

Site language to be used by third party services.

#### Signature

`public String siteLanguage {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

