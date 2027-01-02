---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3ceef8c854057c43e47cf596b81e5891f164621cff9e67d1dac67adb8fa0caf
title: GetPaymentFlowActions()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-getpaymentflowactions.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insuranceclaimfamily-getpaymentflowactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1471767fc7fd6990a42b960a42e31b3c9f864879a46d0a52e7ba8086ef60106
products:
  - Insurance
---

# `GetPaymentFlowActions()`

Get the custom flow actions configured for claim coverage payment detail statuses, and whether the current user can run each flow.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.PaymentDetailCustomFlowActionsRepresentation GetPaymentFlowActions()`



## Parameters

This method has no parameters.

## Return Value

Type: [`ConnectApi.PaymentDetailCustomFlowActionsRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-payment-detail-custom-flow-actions.md)

## Example

This is a sample example to get payment flow actions from Apex.


```apex
ConnectApi.PaymentDetailCustomFlowActionsRepresentation result =
    ConnectApi.InsuranceClaimFamily.GetPaymentFlowActions();
System.debug('CFA isSuccess=' + result.isSuccess);
System.debug('CFA flowActions size=' + (result.flowActions == null ? null : result.flowActions.size()));
if (result.flowActions != null) {
    for (ConnectApi.CustomFlowActionRepresentation a : result.flowActions) {
        System.debug('CFA action flowId=' + a.flowId + ' apiName=' + a.apiName + ' label=' + a.label + ' canRun=' + a.canRun);
    }
}
if (result.errors != null) {
    for (ConnectApi.ErrorDetail e : result.errors) {
        System.debug('CFA error ' + e.code + ': ' + e.message);
    }
}
List<ConnectApi.CustomFlowActionRepresentation> runnable = new List<ConnectApi.CustomFlowActionRepresentation>();
if (result.isSuccess == true && result.flowActions != null) {
    for (ConnectApi.CustomFlowActionRepresentation a : result.flowActions) {
        if (a.canRun == true) runnable.add(a);
    }
}
System.debug('CFA runnable size=' + runnable.size());
```
