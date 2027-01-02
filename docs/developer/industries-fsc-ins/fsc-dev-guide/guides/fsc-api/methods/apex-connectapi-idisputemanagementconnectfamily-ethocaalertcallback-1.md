---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4edc9c3cde809bce1b40fc0a81e56285a3854229fde7451970647b08a93fb125
title: ethocaAlertCallback(disputeManagementRequestData)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/methods/apex-connectapi-idisputemanagementconnectfamily-ethocaalertcallback-1.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-idisputemanagementconnectfamily-ethocaalertcallback-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 164c4de2495fd5a670379e2dd5ca2314124080b5ee4e82f1f01558b56e99a3e6
products:
  - Financial Services
---

# `ethocaAlertCallback(disputeManagementRequestData)`

Send an Ethoca alert callback for transaction dispute management.

## API Version

60.0

## Requires Chatter

No

## Signature

`public static ConnectApi.EthocaAlertCallbackOutputRepresentation ethocaAlertCallback(ConnectApi.EthocaAlertCallbackInputRepresentation disputeManagementRequestData)`


## Parameters

- _disputeManagementRequestData_

  - : Type: [ConnectApi.EthocaAlertCallbackInputRepresentation](https://developer.salesforce.com/docs/industries/fsc-dev-guide/input-classes/apex-connectapi-input-ethoca-alert-callback.md)

    Description: Ethoca alert input class for transaction dispute management.

## Return Value

Type: [ConnectApi.EthocaAlertCallbackOutputRepresentation](https://developer.salesforce.com/docs/industries/fsc-dev-guide/output-classes/apex-connectapi-output-ethoca-alert-callback-output.md)
