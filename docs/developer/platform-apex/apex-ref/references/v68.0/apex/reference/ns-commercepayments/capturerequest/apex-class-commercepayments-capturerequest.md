---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa0c263ceff1ec184559053822fced89a6fab8e7309c2637f691eccc2d881d35
title: CaptureRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/capturerequest/apex-class-commercepayments-capturerequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-capturerequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f02061e25b62ac8a9cee2690396d82a72b681e626a41bf1c5901004ad6af77b
products:
  - Salesforce Platform
---

# CaptureRequest Class

Represents a capture request. This class extends the `BaseRequest` class and inherits all its methods.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

The `CaptureRequest` class’s `buildCaptureRequest` method creates a CaptureRequest object to store payment information, such as value and currency, as JSON strings.

## Example

Builds a CaptureRequest object for a multicurrency org.


```apex
    private String buildCaptureRequest(commercepayments.CaptureRequest captureRequest) {
        Boolean IS_MULTICURRENCY_ORG = UserInfo.isMultiCurrencyOrganization();
        QueryUtils qBuilderForAuth = new QueryUtils(PaymentAuthorization.SObjectType);
        // Add required fields
        qBuilderForAuth.getSelectClause().addField('GatewayRefNumber', false);
        if (IS_MULTICURRENCY_ORG) {
            // addField also takes a boolean to enable translation (uses label instead of actual value)
            qBuilderForAuth.getSelectClause().addField('CurrencyIsoCode', false);
        }
```

-   **[CaptureRequest Constructors](#capturerequest-constructors)**  

-   **[CaptureRequest Properties](#capturerequest-properties)**  


## CaptureRequest Constructors

The following are constructors for `CaptureRequest`.

-   **[CaptureRequest(amount, authorizationId)](#capturerequestamount-authorizationid)**  


    This constructor is intended for test usage and throws an exception if used outside of the Apex test context.


### CaptureRequest(amount, authorizationId)

This constructor is intended for test usage and throws an exception if used outside of the Apex test context.

#### Parameters

-   **_amount_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    The amount to be debited or captured.

-   **_authorizationId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Represents

    a payment authorization record.


## CaptureRequest Properties

The following are properties for `CaptureRequest`.

-   **[accountId](#accountid)**  


    Account ID value. References an account record.

-   **[amount](#amount)**  


    Amount of currency that needs to be captured.

-   **[paymentAuthorizationId](#paymentauthorizationid)**  


    ID value that references a PaymentAuthorization.


### accountId

Account ID value. References an account record.

#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### amount

Amount of currency that needs to be captured.

#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### paymentAuthorizationId

ID value that references a PaymentAuthorization.

#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

