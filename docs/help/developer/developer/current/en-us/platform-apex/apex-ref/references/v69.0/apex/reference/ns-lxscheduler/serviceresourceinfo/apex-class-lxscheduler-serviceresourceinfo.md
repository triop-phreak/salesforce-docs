---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c79e85819543e09b0006c2b06f3e64930a59bc578ad9541e27c07ed27d447a57
title: ServiceResourceInfo Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-lxscheduler/serviceresourceinfo/apex-class-lxscheduler-serviceresourceinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-lxscheduler-serviceresourceinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c86398eab513dfbc8cf47484a09bac13071f18ed4ad0bff2f88f6e2fc23011f4
products:
  - Salesforce Platform
---

# ServiceResourceInfo Class

Contains information about a service resource.

## Namespace

[LxScheduler](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-lxscheduler.md)

-   **[ServiceResourceInfo Constructors](#serviceresourceinfo-constructors)**  

-   **[ServiceResourceInfo Methods](#serviceresourceinfo-methods)**  


## ServiceResourceInfo Constructors

The following are constructors for `ServiceResourceInfo`.

-   **[ServiceResourceInfo(userId, userName, email, serviceResourceId, territoryIds, resourceType)](#serviceresourceinfouserid-username-email-serviceresourceid-territoryids-resourcetype)**  


    Creates a new instance of the `lxscheduler.ServiceResourceInfo` class using the specified service resource details.


### `ServiceResourceInfo(userId, userName, email, serviceResourceId, territoryIds, resourceType)`

Creates a new instance of the `lxscheduler.ServiceResourceInfo` class using the specified service resource details.

#### Signature

`public ServiceResourceInfo(String userId, String userName, String email, String serviceResourceId, List<String> territoryIds, String resourceType)`



#### Parameters

-   **_userId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The user ID of the service resource.

-   **_userName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The user name of the service resource.

-   **_email_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The email ID of the service resource.

-   **_serviceResourceId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The ID of the service resource.

-   **_territoryIds_**:

    Type: List\<String\>

    A list of requested service territories for the service resource.

-   **_resourceType_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The type of the service resource such as Technician or Asset.


## ServiceResourceInfo Methods

The following are methods for `ServiceResourceInfo`.

-   **[getEmail()](#getemail)**  


    Returns the email ID of the service resource.

-   **[getResourceType()](#getresourcetype)**  


    Returns the type of the service resource such as Technician or Asset.

-   **[getServiceResourceId()](#getserviceresourceid)**  


    Returns the ID of the service resource.

-   **[getTerritoryIds()](#getterritoryids)**  


    Returns a list of requested service territories for the service resource.

-   **[getUserId()](#getuserid)**  


    Returns the user ID of the service resource.

-   **[getUserName()](#getusername)**  


    Returns the user name of the service resource.


### getEmail()

Returns the email ID of the service resource.

#### Signature

`public String getEmail()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getResourceType()

Returns the type of the service resource such as Technician or Asset.

#### Signature

`public String getResourceType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getServiceResourceId()

Returns the ID of the service resource.

#### Signature

`public String getServiceResourceId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getTerritoryIds()

Returns a list of requested service territories for the service resource.

#### Signature

`public List<String> getTerritoryIds()`



#### Return Value

Type: List\<String>

### getUserId()

Returns the user ID of the service resource.

#### Signature

`public String getUserId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getUserName()

Returns the user name of the service resource.

#### Signature

`public String getUserName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

