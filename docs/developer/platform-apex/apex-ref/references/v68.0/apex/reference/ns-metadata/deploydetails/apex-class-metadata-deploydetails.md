---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fad711a3cd2412cbe7a7f5c543fe4617d8f5ce3b3ed4cb75445ed42bdf20d36
title: DeployDetails Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/deploydetails/apex-class-metadata-deploydetails.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-deploydetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b9081f051c1a4b06ddb6cbd19771679fa325fa80130efe4ada714e0b2224045
products:
  - Salesforce Platform
---

# DeployDetails Class

Contains detailed information on deployed components.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class to obtain a list of the successfully and unsuccessfully deployed components after a completed deployment by Salesforce in your ` Metadata.DeployCallback` results.

-   **[DeployDetails Properties](#deploydetails-properties)**  

-   **[DeployDetails Methods](#deploydetails-methods)**  


## DeployDetails Properties

The following are properties for `DeployDetails`.

-   **[componentFailures](#componentfailures)**  


    Contains a list of information about components that failed to deploy.

-   **[componentSuccesses](#componentsuccesses)**  


    Contains a list of information about components that deployed successfully.


### componentFailures

Contains a list of information about components that failed to deploy.

#### Signature

`public List<Metadata.DeployMessage> componentFailures {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.DeployMessage](https://developer.salesforce.com/docs/platform/apex-ref/references/deploymessage/apex-class-metadata-deploymessage.md#deploymessage-class)>

### componentSuccesses

Contains a list of information about components that deployed successfully.

#### Signature

`public List<Metadata.DeployMessage> componentSuccesses {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.DeployMessage](https://developer.salesforce.com/docs/platform/apex-ref/references/deploymessage/apex-class-metadata-deploymessage.md#deploymessage-class)>

## DeployDetails Methods

The following are methods for `DeployDetails`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.DeployDetails`.


### clone()

Makes a duplicate copy of the `Metadata.DeployDetails`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

