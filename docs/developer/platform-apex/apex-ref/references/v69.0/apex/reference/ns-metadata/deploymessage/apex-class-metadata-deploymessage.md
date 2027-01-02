---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fbe6d9ea80a9f5b1aae6d152906949832f24bc58f02c07e8aff6faadcac5e88
title: DeployMessage Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-metadata/deploymessage/apex-class-metadata-deploymessage.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-deploymessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15dc713e78c9eec384e1d59e5a1b5f8f5cedef861f0246d7ee58834fc9fbd7bf
products:
  - Salesforce Platform
---

# DeployMessage Class

Represents result information for the deployment of a metadata component.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use `DeployMessage` to access detailed information about component deployments. Salesforce provides a list of `DeployMessages` for a completed deployment via the `DeployDetails` and `DeployResults` instances sent in the [`DeployCallback.handleResult()`](https://developer.salesforce.com/docs/platform/apex-ref/references/deploycallback/apex-interface-metadata-deploycallback.md#handleresultvar1-var2) callback.

-   **[DeployMessage Properties](#deploymessage-properties)**  

-   **[DeployMessage Methods](#deploymessage-methods)**  


## DeployMessage Properties

The following are properties for `DeployMessage`.

-   **[changed](#changed)**  


    Determines whether the component was changed after deployment. If true, the component was changed as a result of the deployment. If false, the deployed component was the same as the corresponding component already in the org.

-   **[columnNumber](#columnnumber)**  


    Each component is represented by a text file. If an error occurs during deployment, this property represents the column of the text file where the error occurred.

-   **[componentType](#componenttype)**  


    The metadata type of the component in the deployment.

-   **[created](#created)**  


    If true, the component was created as a result of the deployment. If false, the component was modified as a result of the deployment.

-   **[createdDate](#createddate)**  


    The date and time when the component was created as a result of the deployment.

-   **[deleted](#deleted)**  


    If true, the component was deleted as a result of the deployment. If false, the component was either new or modified as result of the deployment.

-   **[fileName](#filename)**  


    The name of the file in the metadata archive used to deploy the component.

-   **[fullName](#fullname)**  


    Full name for the custom metadata component.

-   **[id](#id)**  


    ID of the component that was deployed.

-   **[lineNumber](#linenumber)**  


    Each component is represented by a text file. If an error occurs during deployment, this field represents the line number of the text file where the error occurred.

-   **[problem](#problem)**  


    If an error or warning occurred, this field contains a description of the problem that caused the deployment to fail.

-   **[problemType](#problemtype)**  


    Indicates the problem type, for example, an error or warning.

-   **[success](#success)**  


    Indicates whether the component was successfully deployed (true) or not (false).


### changed

Determines whether the component was changed after deployment. If true, the component was changed as a result of the deployment. If false, the deployed component was the same as the corresponding component already in the org.

#### Signature

`public Boolean changed {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### columnNumber

Each component is represented by a text file. If an error occurs during deployment, this property represents the column of the text file where the error occurred.

#### Signature

`public Integer columnNumber {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### componentType

The metadata type of the component in the deployment.

#### Signature

`public String componentType {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### created

If true, the component was created as a result of the deployment. If false, the component was modified as a result of the deployment.

#### Signature

`public Boolean created {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### createdDate

The date and time when the component was created as a result of the deployment.

#### Signature

`public Datetime createdDate {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### deleted

If true, the component was deleted as a result of the deployment. If false, the component was either new or modified as result of the deployment.

#### Signature

`public Boolean deleted {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### fileName

The name of the file in the metadata archive used to deploy the component.

#### Signature

`public String fileName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### fullName

Full name for the custom metadata component.

#### Signature

`public String fullName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### id

ID of the component that was deployed.

#### Signature

`public Id id {get; set;}`



#### Property Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### lineNumber

Each component is represented by a text file. If an error occurs during deployment, this field represents the line number of the text file where the error occurred.

#### Signature

`public Integer lineNumber {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### problem

If an error or warning occurred, this field contains a description of the problem that caused the deployment to fail.

#### Signature

`public String problem {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### problemType

Indicates the problem type, for example, an error or warning.

#### Signature

`public Metadata.DeployProblemType problemType {get; set;}`



#### Property Value

Type: [Metadata.DeployProblemType](https://developer.salesforce.com/docs/platform/apex-ref/references/deployproblemtype/apex-enum-metadata-deployproblemtype.md#deployproblemtype-enum)

### success

Indicates whether the component was successfully deployed (true) or not (false).

#### Signature

`public Boolean success {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

## DeployMessage Methods

The following are methods for `DeployMessage`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.DeployMessage`.


### clone()

Makes a duplicate copy of the `Metadata.DeployMessage`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

