---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40709b408b12d7918cb030df1f501be730fdc86145e8fcc67f86ac434bbccaf2
title: UserProvisioningLog Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-userprovisioning/userprovisioninglog/apex-class-userprovisioning-userprovisioninglog.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-userprovisioning-userprovisioninglog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 769039298f5aa184de743b15b1d75af41f5c06e37eb0fb1790cab5237484320b
products:
  - Salesforce Platform
---

# UserProvisioningLog Class

Provides methods for writing messages to monitor outbound user provisioning requests.

## Namespace

[UserProvisioning](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-userprovisioning.md)

## Example

This example writes the user account information sent to a third-party system for a provisioning request to the UserProvisioningLog object.


```apex
String inputParamsStr = 'Input parameters: uprId=' + uprId + ', ​
endpointURL=' + endpointURL + ', adminUsername=' + adminUsername + ', ​
email=' + email + ', username=' + username + ', defaultPassword=' + defaultPassword + ', ​
defaultRoles =' + defaultRoles;
UserProvisioning.UserProvisioningLog.log(uprId, inputParamsStr);
```

-   **[UserProvisioningLog Methods](#userprovisioninglog-methods)**  


## UserProvisioningLog Methods

The following are methods for `UserProvisioningLog`. All methods are static.

-   **[log(userProvisioningRequestId, details)](#loguserprovisioningrequestid-details)**  


    Writes a specific message, such as an error message, to monitor the progress of a user provisioning request.

-   **[log(userProvisioningRequestId, status, details)](#loguserprovisioningrequestid-status-details)**  


    Writes a specific status and message, such a status and detailed error message, to monitor the progress of a user provisioning request.

-   **[log(userProvisioningRequestId, externalUserId, externalUserName, userId, details)](#loguserprovisioningrequestid-externaluserid-externalusername-userid-details)**  


    Writes a specific message, such as an error message, to monitor the progress of a user provisioning request associated with a specific user.


### log(userProvisioningRequestId, details)

Writes a specific message, such as an error message, to monitor the progress of a user provisioning request.

#### Signature

`public void log(String userProvisioningRequestId, String details)`



#### Parameters

-   **_userProvisioningRequestId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    A unique identifier for the user provisioning request.

-   **_details_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The text for the message.


#### Return Value

Type: void

### log(userProvisioningRequestId, status, details)

Writes a specific status and message, such a status and detailed error message, to monitor the progress of a user provisioning request.

#### Signature

`public void log(String userProvisioningRequestId, String status, String details)`



#### Parameters

-   **_userProvisioningRequestId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    A unique identifier for the user provisioning request.

-   **_status_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    A description of the current state. For example, while invoking a third-party API, the status could be `invoke`.

-   **_details_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The text for the message.


#### Return Value

Type: void

### log(userProvisioningRequestId, externalUserId, externalUserName, userId, details)

Writes a specific message, such as an error message, to monitor the progress of a user provisioning request associated with a specific user.

#### Signature

`public void log(String userProvisioningRequestId, String externalUserId, String externalUserName, String userId, String details)`



#### Parameters

-   **_userProvisioningRequestId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    A unique identifier for the user provisioning request.

-   **_externalUserId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The unique identifier for the user in the target system.

-   **_externalUserName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The username for the user in the target system.

-   **_userId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Salesforce

    ID of the user making the request.

-   **_details_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The text for the message.


#### Return Value

Type: void

