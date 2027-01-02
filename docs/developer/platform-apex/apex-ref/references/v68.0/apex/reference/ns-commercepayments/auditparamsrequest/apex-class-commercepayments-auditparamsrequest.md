---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76579b326b296ee4ca68fe7ee496e5364e7a247e277c2100c49e8f88d3508f70
title: AuditParamsRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/auditparamsrequest/apex-class-commercepayments-auditparamsrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-auditparamsrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76748c052df9e3d91cfd31d42a2c8d9a6c96c2f1d23ff2d436847ef51edb2dde
products:
  - Salesforce Platform
---

# AuditParamsRequest

`AuditParamsRequest` is used for audit parameters in a transaction request. This is an abstract request class that is extended by the `BaseRequest` class.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

`AuditParamsRequest` is an abstract class that holds attributes related to audit parameters such as email, IP address, MAC address, and phone number. This class can't be instantiated on its own. All `CommercePayments` request classes extend this class.

-   **[AuditParamsRequest Constructors](#auditparamsrequest-constructors)**  

-   **[AuditParamsRequest Properties](#auditparamsrequest-properties)**  


## AuditParamsRequest Constructors

The following are constructors for `AuditParamsRequest`.

-   **[AuditParamsRequest(email, macAddress, ipAddress, phone)](#auditparamsrequestemail-macaddress-ipaddress-phone)**  


    This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### AuditParamsRequest(email, macAddress, ipAddress, phone)

This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Signature

`AuditParamsRequest(String email, String macAddress, String ipAddress, String phone)`

#### Parameters

-   **_email_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Email of the client that initiated the request.

-   **_macAddress_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Mac address of the customer’s device. Gateways often use this data in risk checks.

-   **_ipAddress_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The customer’s IP address. Gateways often use this data in risk checks.

-   **_phone_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Phone number of the client that initiated the request.


## AuditParamsRequest Properties

The following are properties for `AuditParamsRequest`.

-   **[email](#email)**  


    Email of the client that initiated the request.

-   **[ipAddress](#ipaddress)**  


    The customer’s IP address. Gateways often use this data in risk checks.

-   **[macAddress](#macaddress)**  


    Mac address of the customer’s device. Gateways often use this data in risk checks.

-   **[phone](#phone)**  


    Phone number of the client that initiated the request.


### email

Email of the client that initiated the request.

#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### ipAddress

The customer’s IP address. Gateways often use this data in risk checks.

#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### macAddress

Mac address of the customer’s device. Gateways often use this data in risk checks.

#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### phone

Phone number of the client that initiated the request.

#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

