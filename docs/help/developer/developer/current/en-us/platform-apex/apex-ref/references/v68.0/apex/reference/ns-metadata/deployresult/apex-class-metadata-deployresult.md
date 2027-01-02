---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98143acc18e9fb51984647fa8d468348fdbf7a723f8a1b615b10b22ef95aa94c
title: DeployResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/deployresult/apex-class-metadata-deployresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-deployresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c57bb8ffeb37bb96c087c62548008912e57f2e1c7da223e2d4ceb2a5c532b366
products:
  - Salesforce Platform
---

# DeployResult Class

Represents the results of a metadata deployment.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

After an asynchronous metadata deployment finishes, Salesforce provides an instance of `Metadata.DeployResult` in a call to your implementation of `handleResult()` in your [`Metadata.DeployCallback`](https://developer.salesforce.com/docs/platform/apex-ref/references/deploycallback/apex-interface-metadata-deploycallback.md#deploycallback-interface) class.

## Example


```apex

public void handleResult(Metadata.DeployResult result,
                         Metadata.DeployCallbackContext context) {
    if (result.status == Metadata.DeployStatus.Succeeded) {
        // Deployment was successful
    } else {
        // Deployment was not successful
    }
}

```

-   **[DeployResult Properties](#deployresult-properties)**  

-   **[DeployResult Methods](#deployresult-methods)**  


## DeployResult Properties

The following are properties for `DeployResult`.

-   **[canceledBy](#canceledby)**  


    ID of the user who canceled the queued deployment.

-   **[canceledByName](#canceledbyname)**  


    Full name of the user who canceled the queued deployment.

-   **[checkOnly](#checkonly)**  


    Indicates whether the deployment checked only the validity of the deployed files without making changes in the org. A check-only deployment does not deploy components or change the org in any way.

-   **[completedDate](#completeddate)**  


    Date and time for when the deployment process ended.

-   **[createdBy](#createdby)**  


    ID of the user who created the deployment job.

-   **[createdByName](#createdbyname)**  


    Full name of the user who created the deployment job.

-   **[createdDate](#createddate)**  


    Date and time the deployment job was first queued.

-   **[details](#details)**  


    Provides the details for components in a completed deployment.

-   **[done](#done)**  


    Indicates whether Salesforce finished processing the deployment.

-   **[errorMessage](#errormessage)**  


    Message corresponding to the values in the `errorStatusCode` property, if any.

-   **[errorStatusCode](#errorstatuscode)**  


    If an error occurs during deployment, a status code is returned. The message corresponding to the status code is returned in the `errorMessagefield` property.

-   **[id](#id)**  


    ID of the deployment job.

-   **[ignoreWarnings](#ignorewarnings)**  


    Specifies whether a deployment continues, even if the deployment generates warnings.

-   **[lastModifiedDate](#lastmodifieddate)**  


    Date and time of the last update for the deployment process.

-   **[messages](#messages)**  


    A list of all the detail messages for a deployment.

-   **[numberComponentErrors](#numbercomponenterrors)**  


    The number of components that generated errors during the deployment.

-   **[numberComponentsDeployed](#numbercomponentsdeployed)**  


    The number of components deployed in the deployment process. Use this value with the `numberComponentsTotal` property to get an estimate of the deployment’s progress.

-   **[numberComponentsTotal](#numbercomponentstotal)**  


    The total number of components in the deployment. Use this value with the `numberComponentsDeployed` property to get an estimate of the deployment’s progress.

-   **[rollbackOnError](#rollbackonerror)**  


    Indicates whether any failure causes a complete rollback (true) or not (false) of the deployment.

-   **[startDate](#startdate)**  


    Date and time the deployment process began.

-   **[stateDetail](#statedetail)**  


    Indicates which component is being deployed.

-   **[status](#status)**  


    Indicates the current state of the deployment.

-   **[success](#success)**  


    Indicates whether the deployment was successful (true) or not (false).


### canceledBy

ID of the user who canceled the queued deployment.

#### Signature

`public String canceledBy {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### canceledByName

Full name of the user who canceled the queued deployment.

#### Signature

`public String canceledByName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### checkOnly

Indicates whether the deployment checked only the validity of the deployed files without making changes in the org. A check-only deployment does not deploy components or change the org in any way.

#### Signature

`public Boolean checkOnly {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### completedDate

Date and time for when the deployment process ended.

#### Signature

`public Datetime completedDate {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### createdBy

ID of the user who created the deployment job.

#### Signature

`public String createdBy {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### createdByName

Full name of the user who created the deployment job.

#### Signature

`public String createdByName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### createdDate

Date and time the deployment job was first queued.

#### Signature

`public Datetime createdDate {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### details

Provides the details for components in a completed deployment.

#### Signature

`public Metadata.DeployDetails details {get; set;}`



#### Property Value

Type: [Metadata.DeployDetails](https://developer.salesforce.com/docs/platform/apex-ref/references/deploydetails/apex-class-metadata-deploydetails.md#deploydetails-class)

### done

Indicates whether Salesforce finished processing the deployment.

#### Signature

`public Boolean done {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### errorMessage

Message corresponding to the values in the `errorStatusCode` property, if any.

#### Signature

`public String errorMessage {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### errorStatusCode

If an error occurs during deployment, a status code is returned. The message corresponding to the status code is returned in the `errorMessagefield` property.

#### Signature

`public String errorStatusCode {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

For a description of each status code value, see [Core Data Types Used in API Calls](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_concepts_core_data_objects.htm) in the *SOAP API Developer Guide*.

### id

ID of the deployment job.

#### Signature

`public Id id {get; set;}`



#### Property Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### ignoreWarnings

Specifies whether a deployment continues, even if the deployment generates warnings.

#### Signature

`public Boolean ignoreWarnings {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### lastModifiedDate

Date and time of the last update for the deployment process.

#### Signature

`public Datetime lastModifiedDate {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### messages

A list of all the detail messages for a deployment.

#### Signature

**note:** Removed in API version 29.0 and later.

`public List<Metadata.DeployMessage> messages {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.DeployMessage](https://developer.salesforce.com/docs/platform/apex-ref/references/deploymessage/apex-class-metadata-deploymessage.md#deploymessage-class)>

### numberComponentErrors

The number of components that generated errors during the deployment.

#### Signature

`public Integer numberComponentErrors {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### numberComponentsDeployed

The number of components deployed in the deployment process. Use this value with the `numberComponentsTotal` property to get an estimate of the deployment’s progress.

#### Signature

`public Integer numberComponentsDeployed {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### numberComponentsTotal

The total number of components in the deployment. Use this value with the `numberComponentsDeployed` property to get an estimate of the deployment’s progress.

#### Signature

`public Integer numberComponentsTotal {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### rollbackOnError

Indicates whether any failure causes a complete rollback (true) or not (false) of the deployment.

#### Signature

`public Boolean rollbackOnError {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### startDate

Date and time the deployment process began.

#### Signature

`public Datetime startDate {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### stateDetail

Indicates which component is being deployed.

#### Signature

`public String stateDetail {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### status

Indicates the current state of the deployment.

#### Signature

`public Metadata.DeployStatus status {get; set;}`



#### Property Value

Type: [Metadata.DeployStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/deploystatus/apex-enum-metadata-deploystatus.md#deploystatus-enum)

### success

Indicates whether the deployment was successful (true) or not (false).

#### Signature

`public Boolean success {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

## DeployResult Methods

The following are methods for `DeployResult`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.DeployResult`.


### clone()

Makes a duplicate copy of the `Metadata.DeployResult`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

