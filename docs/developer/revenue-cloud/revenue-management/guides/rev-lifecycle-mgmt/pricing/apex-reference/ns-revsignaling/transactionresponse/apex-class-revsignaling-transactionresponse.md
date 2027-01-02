---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ba2a2721adbf67d1afcbefa449f46079c4160a11256e74743d0b9005c2445da
title: TransactionResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/apex-reference/ns-revsignaling/transactionresponse/apex-class-revsignaling-transactionresponse.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-revsignaling-transactionresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27143b7faaa739f3e75a714312e01514e4ca62416afd87e21c4ab0ce40f9affe
products:
  - Revenue Cloud
---

# TransactionResponse Class

Represents the transaction response from the signaling Apex processor.

## Namespace

[RevSignaling](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-revsignaling.md)

-   **[TransactionResponse Properties](#transactionresponse-properties)**  


    Learn more about the properties that are available with the TransactionResponse class.


## TransactionResponse Properties

Learn more about the properties that are available with the TransactionResponse class.

The `TransactionResponse` class includes these properties.

-   **[message](#message)**  


    Get the message from the transaction response.

-   **[status](#status)**  


    Get the status of the request from the transaction response.


### `message`

Get the message from the transaction response.

#### Signature

`public String message {get; set;}`



#### Property Value

Type: String

### `status`

Get the status of the request from the transaction response.

#### Signature

`public RevSignaling.TransactionStatus status {get; set;}`



#### Property Value

Type: [RevSignaling.TransactionStatus](https://developer.salesforce.com/docs/revenue/revenue-management/transactionstatus/apex-enum-revsignaling-transactionstatus.md)

