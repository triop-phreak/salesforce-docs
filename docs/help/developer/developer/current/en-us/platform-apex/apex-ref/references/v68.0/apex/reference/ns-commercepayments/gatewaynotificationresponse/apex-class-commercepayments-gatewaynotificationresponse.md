---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5727ad11e11062f1b3b478b45d38b6a35fba9cb6af566ef180e9dc1106eea316
title: GatewayNotificationResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/gatewaynotificationresponse/apex-class-commercepayments-gatewaynotificationresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-gatewaynotificationresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d67b371c4977766082d2822534f40203cb01c1550d26b5d38f69a01a6ae2353
products:
  - Salesforce Platform
---

# GatewayNotificationResponse Class

When the payment gateway sends a notification to the payments platform, the platform responds with a `GatewayNotificationResponse` indicating whether the platform succeeded or failed at receiving the notification.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

You must specify the `CommercePayments` namespace when creating an instance of this class. The constructor of this class takes no arguments. For example:

`CommercePayments.GatewayNotificationResponse gnr = new CommercePayments.GatewayNotificationResponse();`

When an asynchronous payment gateway sends a notification, the gateway requires the platform to acknowledge that it has either succeeded or failed in receiving the notification. Payment gateway adapters use this class to construct the acknowledgment response, which gateways expect for a notification. `GatewayNotificationResponse` is the return type of the `processNotification` method.

## Example


```apex
commercepayments.GatewayNotificationResponse gnr = new commercepayments.GatewayNotificationResponse();
if (saveResult.isSuccess()) {
    system.debug('Notification accepted by platform');
} else {
    system.debug('Errors in the result '+ Blob.valueOf(saveResult.getErrorMessage()));
}
gnr.setStatusCode(200);
gnr.setResponseBody(Blob.valueOf('[accepted]'));
return gnr;
```

-   **[GatewayNotificationResponse Methods](#gatewaynotificationresponse-methods)**  


## GatewayNotificationResponse Methods

The following are methods for `GatewayNotificationResponse`.

-   **[setResponseBody(responseBody)](#setresponsebodyresponsebody)**  


    Sets the body of the response to the gateway. Some gateways expect the payments platform to acknowledge the notification with a response regardless of whether the notification was accepted.

-   **[setStatusCode(statusCode)](#setstatuscodestatuscode)**  


    Sets the HTTP status code sent to the gateway as part of the payments platform’s response notification.


### setResponseBody(responseBody)

Sets the body of the response to the gateway. Some gateways expect the payments platform to acknowledge the notification with a response regardless of whether the notification was accepted.

#### Signature

`global void setResponseBody(Blob responseBody)`



#### Parameters

-   **_responseBody_**:

    Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/blob/apex-methods-system-blob.md#blob-class) Common response values include `accepted`

    for successfully receiving the response. For example:

    
    ```apex
    commercepayments.GatewayNotificationResponse gnr = new commercepayments.GatewayNotificationResponse();
    if (saveResult.isSuccess()) {
        system.debug('Notification accepted by platform');
    } else {
        system.debug('Errors in the result '+ Blob.valueOf(saveResult.getErrorMessage()));
    }
    gnr.setStatusCode(200);
    gnr.setResponseBody(Blob.valueOf('[accepted]'));
    return gnr;
    ```


#### Return Value

Type: void

### setStatusCode(statusCode)

Sets the HTTP status code sent to the gateway as part of the payments platform’s response notification.

#### Signature

`global void setStatusCode(Integer statusCode)`



#### Parameters

-   **_statusCode_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

    The status code will vary based on the type of payments platform response. Users should configure their `GatewayNotificationResponse` class to account for all values that their payments platform can possibly return. For example:

    
    ```apex
    commercepayments.GatewayNotificationResponse gnr = new commercepayments.GatewayNotificationResponse();
    if (saveResult.isSuccess()) {
        system.debug('Notification accepted by platform');
    } else {
        system.debug('Errors in the result '+ Blob.valueOf(saveResult.getErrorMessage()));
    }
    gnr.setStatusCode(200);
    gnr.setResponseBody(Blob.valueOf('[accepted]'));
    return gnr;
    ```


#### Return Value

Type: void

