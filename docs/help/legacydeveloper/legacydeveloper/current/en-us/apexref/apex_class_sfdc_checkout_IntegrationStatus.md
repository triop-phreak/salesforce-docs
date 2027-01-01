---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d0f00805ab7d021798dfaaaa099d0f77ad0064e5c6ca99d5889dd032a706f3b4
title: IntegrationStatus Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_sfdc_checkout_IntegrationStatus.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_sfdc_checkout_IntegrationStatus.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02a26982058ffbb01e6f11568e68718599abee7c3c5b54130368054dd2fcd640
description: Supports synchronous execution of Apex integrations for B2B Commerce. The implementation must return the status of the execution.Indicates the status of the integration process and whether or not it completed successfully.
---
# IntegrationStatus Class

Supports synchronous execution of Apex integrations for B2B Commerce. The implementation must return the status of the execution.

## Namespace

[sfdc\_checkout](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_sfdc_checkout.htm "The Sfdc_Checkout namespace provides an interface and classes for B2B Commerce apps in Salesforce.")

## Usage

You must specify the sfdc\_checkout namespace when creating an instance of this class.

- **[IntegrationStatus Properties](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_sfdc_checkout_IntegrationStatus.htm#apex_sfdc_checkout_IntegrationStatus_properties)**

## IntegrationStatus Properties

The following are properties for IntegrationStatus.

- **[status](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_sfdc_checkout_IntegrationStatus.htm#apex_sfdc_checkout_IntegrationStatus_status)**  
    Indicates the status of the integration process and whether or not it completed successfully.

### status

Indicates the status of the integration process and whether or not it completed successfully.

#### Signature

public sfdc\_checkout.IntegrationStatus.Status status {get; set;}

#### Property Value

Type: [sfdc\_checkout.IntegrationStatus.Status](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_sfdc_checkout_IntegrationStatus.Status.htm "The IntegrationStatus.Status enum describes the status of the current integration.")