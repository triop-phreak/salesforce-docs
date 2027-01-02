---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 335efcf1eef8707b457b536a073ad2c959e0f39920043af3d191463b357b52a1
title: Gift Transactions Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-gift-transactions-output.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-gift-transactions-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1740cab11445a67d0c7198c3958dad479573eb81c83fd4f8c449bce396a9edca
products:
  - Nonprofit
---

# Gift Transactions Output

Output representation of the gift transactions associated with a gift commitment record.

## JSON Examples

Here's an example of a list of future gift transactions.



```nolang
{
   "giftTransactions":[
      {
         "amount":9999,
         "commitmentId":"6gcxx000004WhULAA0",
         "commitmentScheduleId":"6csxx000004WhULAA0",
         "paymentMethod":"Cash",
         "transactionDate":"2023-09-01T00:00:00.000Z"
      },
      {
         "amount":2099,
         "commitmentId":"6gcxx000004WhULAA0",
         "commitmentScheduleId":"6csxx000004UhUMAB0",
         "paymentMethod":"Cash",
         "transactionDate":"2023-10-01T00:00:00.000Z"
      }
   ]
}
```

Here's an example of a list of past gift transactions.



```nolang
{
   "giftTransactions":[
      {
         "amount":9999,
         "commitmentId":"6gcxx000004WhULAA0",
         "commitmentScheduleId":"6csxx000004WhULAA0",
         "paymentMethod":"Cash",
         "status":"Canceled"
      },
      {
         "amount":2099,
         "commitmentId":"6gcxx000004WhULAA0",
         "commitmentScheduleId":"6csxx000004UhUMAB0",
         "paymentMethod":"Cash",
         "status":"Canceled"
      }
   ]
}
```

## Properties

| Property Name       | Type                                                                                    | Description                                                         | Filter Group and Version | Available Version |
| ------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------ | ----------------- |
| `gift​Transactions` | [Gift Transaction Record Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-gift-transaction-record-output.md)[] | List of gift transactions associated with a gift commitment record. | Small, 59.0              | 59.0              |
