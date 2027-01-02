---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fec261061ee18b1dfdf8240940f18a883d7f893776782b2b10d7bb130b2b191
title: HeadlessUserDiscoveryResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-auth/headlessuserdiscoveryresponse/apex-class-auth-headlessuserdiscoveryresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-headlessuserdiscoveryresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2bd7e36d725506bafcf21c4f307e93a5d5eb766b5db1f484792a71705f9dbc1
products:
  - Salesforce Platform
---

# HeadlessUserDiscoveryResponse Class

Contains methods to describe the result of headless user discovery using a handler that implements the `Auth.HeadlessUserDiscoveryHandler` interface during headless login, passwordless login, and forgot password flows.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Usage

Use this class to return a user ID if headless user discovery was successful, or return custom error messages if not.

-   **[HeadlessUserDiscoveryResponse Constructors](#headlessuserdiscoveryresponse-constructors)**  

-   **[HeadlessUserDiscoveryResponse Properties](#headlessuserdiscoveryresponse-properties)**  


## HeadlessUserDiscoveryResponse Constructors

The following are constructors for `HeadlessUserDiscoveryResponse`.

-   **[HeadlessUserDiscoveryResponse(userIds, customErrorMessage)](#headlessuserdiscoveryresponseuserids-customerrormessage)**  


    Creates an instance of the `Auth.HeadlessUserDiscoveryResponse` class to describe the result of headless user discovery based on data passed into the `login_hint` during headless login, passwordless login, and forgot password flows.


### `HeadlessUserDiscoveryResponse(userIds, customErrorMessage)`

Creates an instance of the `Auth.HeadlessUserDiscoveryResponse` class to describe the result of headless user discovery based on data passed into the `login_hint` during headless login, passwordless login, and forgot password flows.

#### Signature

`public HeadlessUserDiscoveryResponse(Set<Id> userIds, String customErrorMessage)`



#### Parameters

-   **_userIds_**:

    Type: [Set](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/set/apex-methods-system-set.md)\<[Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md)\>

    The user ID that's associated with the data passed in the `login_hint` parameter. If there are multiple users associated with the data, it can return multiple IDs, but headless user discovery fails.

-   **_customErrorMessage_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    A custom error message that's returned if headless user discovery fails.


## HeadlessUserDiscoveryResponse Properties

The following are properties for `HeadlessUserDiscoveryResponse`.

-   **[customErrorMessage](#customerrormessage)**  


    A custom error message that's returned if headless user discovery fails. For example, write custom logic in your headless user discovery handler to see if the user's email address is verified. Then return a custom error message for when it isn't verified.

-   **[userIds](#userids)**  


    The user ID for the external user that's associated with the data passed into the `login_hint` parameter. If there are multiple users associated with the data, it can return multiple IDs, but headless user discovery fails.


### `customErrorMessage`

A custom error message that's returned if headless user discovery fails. For example, write custom logic in your headless user discovery handler to see if the user's email address is verified. Then return a custom error message for when it isn't verified.

#### Signature

`public String customErrorMessage {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `userIds`

The user ID for the external user that's associated with the data passed into the `login_hint` parameter. If there are multiple users associated with the data, it can return multiple IDs, but headless user discovery fails.

#### Signature

`public Set<Id> userIds {get; set;}`



#### Property Value

Type: [Set](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/set/apex-methods-system-set.md)\<[Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md)>

