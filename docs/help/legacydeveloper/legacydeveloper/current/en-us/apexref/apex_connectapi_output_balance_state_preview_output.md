---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: de40127fc4b457cd3a3afc4a9fab2057e7d06218b90ab599fbef8b9e240601ed
title: ConnectApi.BalanceStatePreviewOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_balance_state_preview_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_balance_state_preview_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bafd68d01d0ab5f5ca90e93c55b347bc0d99dd40e876c0c197cbd3060e018fc
description: The generated preview of all balances for an order or a cart, including totals, adjustments, and taxes.
---
# ConnectApi.BalanceStatePreviewOutputRepresentation

The generated preview of all balances for an order or a cart, including totals, adjustments, and taxes.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| grandTotalAmount | Double | The grand total of the exchanges, including adjustments, fees, delivery cost, and taxes. | 61.0 |
| totalAdjustmentAmount | Double | The total amount the order was adjusted by, not including tax. | 61.0 |
| totalAdjustmentAmountWithTax | Double | The total amount the order was adjusted by, including tax. | 61.0 |
| totalAmount | Double | The total amount being return, not including tax. | 61.0 |
| totalAmountWithTax | Double | The total amount being return, including tax. | 61.0 |
| totalDeliveryAmount | Double | The total cost for delivery, not including tax. | 61.0 |
| totalDeliveryAmountWithTax | Double | The total cost for delivery, including tax. | 61.0 |
| totalFeeAmount | Double | The combined total of all fees charged, not including tax. | 61.0 |
| totalFeeAmountWithTax | Double | The combined total of all fees charged, including tax. | 61.0 |
| totalTaxAmount | Double | The combined total of all taxes. | 61.0 |