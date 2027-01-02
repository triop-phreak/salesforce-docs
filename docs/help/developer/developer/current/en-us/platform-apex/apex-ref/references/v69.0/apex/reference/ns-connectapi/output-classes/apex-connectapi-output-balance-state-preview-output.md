---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 576eb016763bfc94edc0f65fedd803f7e9156bebd1769892dcd192fcaa3a2255
title: ConnectApi.BalanceStatePreviewOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-balance-state-preview-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-balance-state-preview-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f1c441e8542ddf501aa26b1f6c720558680e21b23bbc48a28103b715b9a571a
products:
  - Salesforce Platform
---

# ConnectApi.BalanceStatePreviewOutputRepresentation

The generated preview of all balances for an order or a cart, including totals, adjustments, and taxes.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`grandTotalAmount`|Double|The grand total of the exchanges, including adjustments, fees, delivery cost, and taxes.|61.0|
|`totalAdjustmentAmount`|Double|The total amount the order was adjusted by, not including tax.|61.0|
|`totalAdjustmentAmountWithTax`|Double|The total amount the order was adjusted by, including tax.|61.0|
|`totalAmount`|Double|The total amount being return, not including tax.|61.0|
|`totalAmountWithTax`|Double|The total amount being return, including tax.|61.0|
|`totalDeliveryAmount`|Double|The total cost for delivery, not including tax.|61.0|
|`totalDeliveryAmountWithTax`|Double|The total cost for delivery, including tax.|61.0|
|`totalFeeAmount`|Double|The combined total of all fees charged, not including tax.|61.0|
|`totalFeeAmountWithTax`|Double|The combined total of all fees charged, including tax.|61.0|
|`totalTaxAmount`|Double|The combined total of all taxes.|61.0|

