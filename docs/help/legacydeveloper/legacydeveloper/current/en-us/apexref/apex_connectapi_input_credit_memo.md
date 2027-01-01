---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 88bfff073f7bd2d0044c98b332f52df5eac89888a5260e29f3944bb83b7fafc9
title: ConnectApi.CreditMemoInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_credit_memo.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_credit_memo.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cefee93a09e62474dbb6fc46ca026270d7551b7cd946723670497347e9692e6
description: The credit memo that’s being issued as credit. The specified amount from the credit memo balance is issued as payment credit.
---
# ConnectApi.CreditMemoInputRepresentation

The credit memo that’s being issued as credit. The specified amount from the credit memo balance is issued as payment credit.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| amount | Double | The amount of the credit memo balance that’s being issued as credit. | Required | 65.0 |
| id | String | The ID of the credit memo. | Required | 65.0 |