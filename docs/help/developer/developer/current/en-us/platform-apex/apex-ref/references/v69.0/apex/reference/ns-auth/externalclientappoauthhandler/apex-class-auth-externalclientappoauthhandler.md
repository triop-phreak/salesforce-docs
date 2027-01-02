---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6ee8b7ab6c916dc2a4d115f13e2e6f5d053131862168547b08dc578d0c7b410
title: ExternalClientAppOauthHandler Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/externalclientappoauthhandler/apex-class-auth-externalclientappoauthhandler.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-externalclientappoauthhandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25d19658ebb6b560dd57acea1bb9bc1aa8369f5a0c0b5d60a113635f7d4a41d1
products:
  - Salesforce Platform
---

# ExternalClientAppOauthHandler Class

Contains methods for extending the behavior of an external client app. For example, customize how an external client app is invoked depending on the protocol used. This class gives you more control over the interaction between Salesforce and your external client app.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Usage

When you create an external client app, you specify general information about the app and settings for OAuth. To customize how the app is invoked, create a external client app handler with the `ExternalClientAppOauthHandler` Apex class. For example, use this class to support new authentication protocols or respond to user attributes in a way that benefits the business process.

When you create an external client app handler, you also configure the `ExternalClientAppOauthHandler` class to run as an execution user. The execution user authorizes access for the external client app. For example, when you use the authorize method, the execution user authorizes the external client app to access data.

If you don't specify an execution user, the plug-in runs as an Automated Process User, which is a system user that executes tasks behind the scenes. Most `ExternalClientAppOauthHandler` methods require that you specify an execution user, with the exception of the `customAttributes` method.



-   **[ExternalClientAppOauthHandler Methods](#externalclientappoauthhandler-methods)**  


## ExternalClientAppOauthHandler Methods

The following are methods for `ExternalClientAppOauthHandler`.

-   **[authorize(userId, ecAppId, isAdminApproved, context)](#authorizeuserid-ecappid-isadminapproved-context)**  


    Authorizes the specified user to access the external client app. If the external client app is set for users to self-authorize, this method isn’t invoked.

-   **[customAttributes(userId, ecAppId, formulaDefinedAttributes, context)](#customattributesuserid-ecappid-formuladefinedattributes-context)**  


    Sets new attributes for the specified user. When the external client app gets the user’s attributes from the UserInfo endpoint, use this method to update the attribute values.

-   **[refresh(userId, ecAppId, context)](#refreshuserid-ecappid-context)**  


    Salesforce calls this method during a refresh token exchange.


### `authorize(userId, ecAppId, isAdminApproved, context)`

Authorizes the specified user to access the external client app. If the external client app is set for users to self-authorize, this method isn’t invoked.

#### Signature

`public Boolean authorize(Id userId, Id ecAppId, Boolean isAdminApproved, Auth.InvocationContext context)`



#### Parameters

-   **_userId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The 15-character ID of the user attempting to use the external client app.

-   **_ecAppId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The 15-character ID of the external client app.

-   **_isAdminApproved_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

    The approval state of the specified user when the external client app requires approval.

-   **_context_**:

    Type: [Auth.InvocationContext](https://developer.salesforce.com/docs/platform/apex-ref/references/invocationcontext/apex-enum-auth-invocationcontext.md)

    The context in which the external client app is invoked.


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

A returned value of `true` indicates that the user is approved.

### `customAttributes(userId, ecAppId, formulaDefinedAttributes, context)`

Sets new attributes for the specified user. When the external client app gets the user’s attributes from the UserInfo endpoint, use this method to update the attribute values.

#### Signature

`public Map<String,String> customAttributes(Id userId, Id ecAppId, Map<String,String> formulaDefinedAttributes, Auth.InvocationContext context)`



#### Parameters

-   **_userId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The 15-character ID of the user attempting to use the external client app.

-   **_ecAppId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The 15-character ID for the external client app.

-   **_formulaDefinedAttributes_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>

    A map of the current set of attributes from the UserInfo endpoint (OAuth) or from a SAML assertion. For more information, see The UserInfo Endpoint in the online help.

-   **_context_**:

    Type: Auth.InvocationContext

    The context in which the external client app is invoked.


#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

A map of the updated set of attributes.

### `refresh(userId, ecAppId, context)`

Salesforce calls this method during a refresh token exchange.

#### Signature

`public void refresh(Id userId, Id ecAppId, Auth.InvocationContext context)`



#### Parameters

-   **_userId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The 15-character ID of the user requesting the refresh token.

-   **_ecAppId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The 15-character ID of the external client app.

-   **_context_**:

    Type: Auth.InvocationContext

    The context in which the external client app is invoked.


#### Return Value

Type: void

