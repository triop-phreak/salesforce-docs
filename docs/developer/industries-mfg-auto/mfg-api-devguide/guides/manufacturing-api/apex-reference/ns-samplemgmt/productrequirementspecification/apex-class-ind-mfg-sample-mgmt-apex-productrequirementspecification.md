---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d986cc078fd54cd17bf155a6fd389368a729c9aa820410f80d29f13cd7f21dcf
title: ProductRequirementSpecification Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/apex-reference/ns-samplemgmt/productrequirementspecification/apex-class-ind-mfg-sample-mgmt-apex-productrequirementspecification.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/apex-class-ind-mfg-sample-mgmt-apex-productrequirementspecification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5e05025765620de6e0622aa7183cbcec2ed3edc233f64a5bba4428ba56dfb81
products:
  - Manufacturing
---

# ProductRequirementSpecification Class

Represents the resulting product requirement specification data.

## Namespace

[ind_mfg_sample_mgmt_apex](https://developer.salesforce.com/docs/industries/mfg-api-devguide/apex-namespace-ind-mfg-sample-mgmt-apex.md)

-   **[ProductRequirementSpecification Properties](#productrequirementspecification-properties)**  


    Learn more about the properties available with the ProductRequirementSpecification class.


## ProductRequirementSpecification Properties

Learn more about the properties available with the ProductRequirementSpecification class.

-   **[accountId](#accountid)**  


    The ID of the associated customer account.

-   **[contactId](#contactid)**  


    The ID of the contact at the associated account.

-   **[createdById](#createdbyid)**  


    The ID of the user who created the specification.

-   **[createdDate](#createddate)**  


    The creation date and time of the specification.

-   **[customAttributes](#customattributes)**  


    A JSON string containing custom fields and their values.

-   **[id](#id)**  


    The ID of the Product Requirement Specification.

-   **[lastModifiedById](#lastmodifiedbyid)**  


    The ID of the user who last modified the specification.

-   **[lastModifiedDate](#lastmodifieddate)**  


    The last modified date and time of the specification.

-   **[latestVersionId](#latestversionid)**  


    The ID of the latest version of the specification.

-   **[name](#name)**  


    The name of the Product Requirement Specification.

-   **[origin](#origin)**  


    The source that initiated the requirement.

-   **[ownerId](#ownerid)**  


    The ID of the user who owns the specification.

-   **[priority](#priority)**  


    The priority of the requirement.

-   **[productRequirementSpecificationVersion](#productrequirementspecificationversion)**  


    A list of versions for this specification.

-   **[stage](#stage)**  


    The current stage of the specification in its workflow.

-   **[status](#status)**  


    The current status of the specification.


### `accountId`

The ID of the associated customer account.

#### Signature

`public String accountId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `contactId`

The ID of the contact at the associated account.

#### Signature

`public String contactId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `createdById`

The ID of the user who created the specification.

#### Signature

`public String createdById {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `createdDate`

The creation date and time of the specification.

#### Signature

`public String createdDate {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `customAttributes`

A JSON string containing custom fields and their values.

#### Signature

`public String customAttributes {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `id`

The ID of the Product Requirement Specification.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `lastModifiedById`

The ID of the user who last modified the specification.

#### Signature

`public String lastModifiedById {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `lastModifiedDate`

The last modified date and time of the specification.

#### Signature

`public String lastModifiedDate {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `latestVersionId`

The ID of the latest version of the specification.

#### Signature

`public String latestVersionId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `name`

The name of the Product Requirement Specification.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `origin`

The source that initiated the requirement.

#### Signature

`public String origin {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `ownerId`

The ID of the user who owns the specification.

#### Signature

`public String ownerId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `priority`

The priority of the requirement.

#### Signature

`public String priority {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `productRequirementSpecificationVersion`

A list of versions for this specification.

#### Signature

`public ind_mfg_sample_mgmt_apex.ProductRequirementSpecificationVersion productRequirementSpecificationVersion {get; set;}`



#### Property Value

Type: [ind_mfg_sample_mgmt_apex.ProductRequirementSpecificationVersion](https://developer.salesforce.com/docs/industries/mfg-api-devguide/productrequirementspecificationversion/apex-class-ind-mfg-sample-mgmt-apex-productrequirementspecificationversion.md#productrequirementspecificationversion-class)

### `stage`

The current stage of the specification in its workflow.

#### Signature

`public String stage {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `status`

The current status of the specification.

#### Signature

`public String status {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

