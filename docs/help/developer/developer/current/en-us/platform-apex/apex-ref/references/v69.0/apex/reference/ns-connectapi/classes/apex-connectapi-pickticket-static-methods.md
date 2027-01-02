---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0572e4e0864ad23c1572796625d0898010fe537086aedb6aee56f80d1de36e4b
title: PickTicket Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-pickticket-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-pickticket-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed81e620148d478868e5028b344e269cb555858634f771806003d22fa3b73d71
products:
  - Salesforce Platform
---

# PickTicket Class

Create tickets to fulfill orders.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## PickTicket Methods

These methods are for `PickTicket`. All methods are static.

-   **[distributePickedQuantities(distributePickedQuantitiesInput)](#distributepickedquantitiesdistributepickedquantitiesinput)**  


    Distribute picked quantities among orders in a pick ticket.


### distributePickedQuantities(distributePickedQuantitiesInput)

Distribute picked quantities among orders in a pick ticket.

#### API Version

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.DistributePickedQuantitiesOutputRepresentation distributePickedQuantities(ConnectApi.DistributePickedQuantitiesInputRepresentation distributePickedQuantitiesInput)`



#### Parameters

- _distributePickedQuantitiesInput_

    - : Type: [`ConnectApi.DistributePickedQuantitiesInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-distribute-picked-quantities.md)

      Input to distribute picked quantities.

#### Return Value

Type: [`ConnectApi.DistributePickedQuantitiesOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-distribute-picked-quantities-output.md)

