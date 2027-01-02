---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2100eb6e9ddcbff4790b3b597488bcc4a3262dd2359f2dbe6e79d168a5b0ac7
title: Gift Transaction Record Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-gift-transaction-record-output.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-gift-transaction-record-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36d744f3954e2fd45269786d07d5cddf3be67b971503d163db16fcbdd6f08946
products:
  - Nonprofit
---

# Gift Transaction Record Output

Output representation of a gift transaction record.

| Property Name           | Type   | Description                                                                          | Filter Group and Version | Available Version |
| ----------------------- | ------ | ------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `amount`                | Double | Transaction amount.                                                                  | Small, 59.0              | 59.0              |
| `commitmentId`          | String | ID of the gift commitment record.                                                    | Small, 59.0              | 59.0              |
| `commitment​ScheduleId` | String | ID of the gift commitment schedule record.                                           | Small, 59.0              | 59.0              |
| `paymentMethod`         | String | Mode of payment for the transaction.                                                 | Small, 59.0              | 59.0              |
| `status`                | String | Status of the transaction.<br/>This field is not applicable for future transactions. | Small, 59.0              | 59.0              |
| `transaction​Date`      | String | Payment due date. <br/>This field is applicable only for future transactions.        | Small, 59.0              | 59.0              |
