---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 00315f2da710e27a3b17d496c035d09d6186adb80c9694c42c96346da627c453
title: IntegrationInfo Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_sfdc_checkout_IntegrationInfo.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_sfdc_checkout_IntegrationInfo.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a125690d7dda0787abfa93ce689ebfef5aec41a578bcb2fae1770931043093eb
description: Provides the values that B2B Commerce Checkout uses to map requests to responses, necessary metadata, and context.The unique ID of a B2B Commerce integration.The ID of the job, specific to the Salesforce Background Operation framework. Site language to be used by third party services.
---
# IntegrationInfo Class

Provides the values that B2B Commerce Checkout uses to map requests to responses, necessary metadata, and context.

## Namespace

[sfdc\_checkout](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_sfdc_checkout.htm "The Sfdc_Checkout namespace provides an interface and classes for B2B Commerce apps in Salesforce.")

## Usage

This class provides information about a B2B Commerce integration. An instance of this class is passed as a parameter into the integration interface.

- **[IntegrationInfo Properties](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_sfdc_checkout_IntegrationInfo.htm#apex_sfdc_checkout_IntegrationInfo_properties)**

## IntegrationInfo Properties

The following are properties for IntegrationInfo.

- **[integrationId](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_sfdc_checkout_IntegrationInfo.htm#apex_sfdc_checkout_IntegrationInfo_integrationId)**  
    The unique ID of a B2B Commerce integration.
- **[jobId](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_sfdc_checkout_IntegrationInfo.htm#apex_sfdc_checkout_IntegrationInfo_jobId)**  
    The ID of the job, specific to the Salesforce Background Operation framework.
- **[siteLanguage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_sfdc_checkout_IntegrationInfo.htm#apex_sfdc_checkout_IntegrationInfo_siteLanguage)**  
    Site language to be used by third party services.

### integrationId

The unique ID of a B2B Commerce integration.

#### Signature

public String integrationId {get; set;}

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### jobId

The ID of the job, specific to the Salesforce Background Operation framework.

#### Signature

public String jobId {get; set;}

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

### siteLanguage

Site language to be used by third party services.

#### Signature

public String siteLanguage {get; set;}

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")