---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acd29a6cc126ed9cde4d4a9ce959be15781f583bc50001480e53c66773d8ffd8
title: Idempotency Guidelines
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/commercepayments/apex-commercepayments-idempotency-guidelines.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-commercepayments-idempotency-guidelines.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b877295d7348a16b5d973dc7e6a1e2770c91b8b78cd5f2ec82909e333d33426e
products:
  - Salesforce Platform
---

# Idempotency Guidelines

An idempotent payment gateway recognizes duplicate requests, submitted in error or maliciously, and processes them without charging twice. When your gateway supports idempotency, check for duplicates in your adapter before you send a callout.

| Required Editions                   |
| ----------------------------------- |
| Available in: Salesforce Spring ’20 |

To access the `commercepayments` API, you need the PaymentPlatform org permission.

Your payment gateway adapter is linked to a PaymentGatewayProvider record. The Salesforce payments platform can detect when the same payment request is submitted more than once. For example, a user clicks Pay twice, or a client retries after a timeout. If your gateway can handle those retries without charging twice, set `IdempotencySupported` to `Yes` on the PaymentGatewayProvider record. For an example, see [Set Up a Synchronous Payment Gateway Adapter](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-commercepayments-sync-adapter-setup.md).

When the payments platform detects a duplicate and the gateway provider supports idempotency, it still calls your adapter’s `processRequest` method and sets the request’s `duplicate` property to `true`. Check that property before you send a callout to the payment processor. You can also read `idempotencyKey` and include it in the outbound request so the processor can reject a later retry. These properties are available on capture requests and on other request types, such as authorization and refund.

This example shows the check for a capture request.



```apex
global commercepayments.GatewayResponse processRequest(
        commercepayments.PaymentGatewayContext gatewayContext) {
    commercepayments.CaptureRequest request =
        (commercepayments.CaptureRequest) gatewayContext.getPaymentRequest();

    Boolean isDuplicate = request.duplicate;
    String idempotencyKey = request.idempotencyKey;

    if (isDuplicate) {
        // Salesforce detected a retry of this capture. Do not send a new
        // capture to the payment gateway.
    } else {
        // First request. Include idempotencyKey in the outbound call so
        // the processor can reject a later retry of the same capture.
    }
}
```
