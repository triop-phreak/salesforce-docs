---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0935562df687dc576a2c16055e50cd22bdc49952ae76e87cdf855f41898d747
title: Gift Commitment Transaction Matching Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-gift-commitment-transaction-matching-output.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-gift-commitment-transaction-matching-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a00644229491841438af1925a600c4b0e9611ace4be19d326a485829472f52e9
products:
  - Nonprofit
---

# Gift Commitment Transaction Matching Output

Output representation of a list of gift transactions.

## JSON Example



```nolang
{
   "giftTransactions":[
      {
         "fields":[
            {
               "fieldApiName":"GiftCommitmentId",
               "label":"Gift Commitment ID",
               "type":"String",
               "value":"6gcRM0000004CD0YAM"
            },
            {
               "fieldApiName":"Id",
               "label":"Gift Transaction ID",
               "type":"String",
               "value":"6trRM00000000CwYAI"
            },
            {
               "fieldApiName":"Name",
               "label":"Name",
               "type":"String",
               "value":"Tom C3 - Tom C3 GT 7"
            },
            {
               "fieldApiName":"GiftType",
               "label":"Gift Type",
               "type":"String",
               "value":"Individual"
            },
            {
               "fieldApiName":"TransactionDueDate",
               "label":"Transaction Due Date",
               "type":"DateOnlyWrapper",
               "value":"Thu Aug 31 00:00:00 GMT 2023"
            },
            {
               "fieldApiName":"DonorId",
               "label":"Donor ID",
               "type":"String",
               "value":"001RM000005bZRUYA2"
            },
            {
               "fieldApiName":"OwnerId",
               "label":"Owner ID",
               "type":"String",
               "value":"005RM0000027gL8YAI"
            },
            {
               "fieldApiName":"RefundedAmount",
               "label":"Refunded Amount",
               "type":"Double",
               "value":"0.0"
            },
            {
               "fieldApiName":"Status",
               "label":"Status",
               "type":"String",
               "value":"Unpaid"
            },
            {
               "fieldApiName":"IsDeleted",
               "label":"Deleted",
               "type":"Boolean",
               "value":"false"
            },
            {
               "fieldApiName":"IsPartiallyRefunded",
               "label":"Partially Refunded",
               "type":"Boolean",
               "value":"false"
            },
            {
               "fieldApiName":"CurrentAmount",
               "label":"Current Amount",
               "type":"Double",
               "value":"2.2222222E7"
            },
            {
               "fieldApiName":"AcknowledgementStatus",
               "label":"Acknowledgement Status",
               "type":"String",
               "value":"To Be Sent"
            },
            {
               "fieldApiName":"OriginalAmount",
               "label":"Original Amount",
               "type":"Double",
               "value":"2.2222222E7"
            },
            {
               "fieldApiName":"IsWrittenOff",
               "label":"Written Off",
               "type":"Boolean",
               "value":"false"
            },
            {
               "fieldApiName":"IsFullyRefunded",
               "label":"Fully Refunded",
               "type":"Boolean",
               "value":"false"
            },
            {
               "fieldApiName":"PaymentMethod",
               "label":"Payment Method",
               "type":"String",
               "value":"Cash"
            },
            {
               "fieldApiName":"IsPaid",
               "label":"Paid",
               "type":"Boolean",
               "value":"false"
            }
         ],
         "objectApiName":"GiftTransaction"
      },
      {
         "fields":[
            {
               "fieldApiName":"GiftCommitmentId",
               "label":"Gift Commitment ID",
               "type":"String",
               "value":"6gcRM0000004CD0YAM"
            },
            {
               "fieldApiName":"Id",
               "label":"Gift Transaction ID",
               "type":"String",
               "value":"6trRM00000000CxYAI"
            },
            {
               "fieldApiName":"Name",
               "label":"Name",
               "type":"String",
               "value":"Tom C3 - Tom C3 GT 6"
            },
            {
               "fieldApiName":"GiftType",
               "label":"Gift Type",
               "type":"String",
               "value":"Individual"
            },
            {
               "fieldApiName":"TransactionDueDate",
               "label":"Transaction Due Date",
               "type":"DateOnlyWrapper",
               "value":"Wed Aug 30 00:00:00 GMT 2023"
            },
            {
               "fieldApiName":"DonorId",
               "label":"Donor ID",
               "type":"String",
               "value":"001RM000005bZRUYA2"
            },
            {
               "fieldApiName":"OwnerId",
               "label":"Owner ID",
               "type":"String",
               "value":"005RM0000027gL8YAI"
            },
            {
               "fieldApiName":"RefundedAmount",
               "label":"Refunded Amount",
               "type":"Double",
               "value":"0.0"
            },
            {
               "fieldApiName":"Status",
               "label":"Status",
               "type":"String",
               "value":"Unpaid"
            },
            {
               "fieldApiName":"IsDeleted",
               "label":"Deleted",
               "type":"Boolean",
               "value":"false"
            },
            {
               "fieldApiName":"IsPartiallyRefunded",
               "label":"Partially Refunded",
               "type":"Boolean",
               "value":"false"
            },
            {
               "fieldApiName":"CurrentAmount",
               "label":"Current Amount",
               "type":"Double",
               "value":"11111.0"
            },
            {
               "fieldApiName":"AcknowledgementStatus",
               "label":"Acknowledgement Status",
               "type":"String",
               "value":"To Be Sent"
            },
            {
               "fieldApiName":"OriginalAmount",
               "label":"Original Amount",
               "type":"Double",
               "value":"11111.0"
            },
            {
               "fieldApiName":"IsWrittenOff",
               "label":"Written Off",
               "type":"Boolean",
               "value":"false"
            },
            {
               "fieldApiName":"IsFullyRefunded",
               "label":"Fully Refunded",
               "type":"Boolean",
               "value":"false"
            },
            {
               "fieldApiName":"PaymentMethod",
               "label":"Payment Method",
               "type":"String",
               "value":"Cash"
            },
            {
               "fieldApiName":"IsPaid",
               "label":"Paid",
               "type":"Boolean",
               "value":"false"
            }
         ],
         "objectApiName":"GiftTransaction"
      }
   ]
}
```

## Properties

| Property Name      | Type                                                                                                                                                             | Description                                                  | Filter Group and Version | Available Version |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | ------------------------ | ----------------- |
| `giftTransactions` | [Standard Object Details](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/connect_responses_standard_object_detail.htm)[] | List of gift transactions associated with a gift commitment. | Small, 59.0              | 59.0              |
