---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02739bf2e5363298b9663a322c3a6c29ffdbac530c223b453960212fc635c0de
title: ConnectApi.IPLStandingCalcAmounts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-i-p-l-standing-calc-amount.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-i-p-l-standing-calc-amount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 660b10f32cf02432f00a40cbaf97a7d31a8f4a7b8e6b09dcbd00f03e12842380
products:
  - Insurance
---

# ConnectApi.IPLStandingCalcAmounts

Invocable action output representation for insurance policy limit standing calculation amounts.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`initialAmount`|Double|Configured amount.|65.0|
|`pendingAmount`|Double|Amount that's pending.|65.0|
|`predictedRemainingAmount`|Double|Remaining amount to carry forward for the next payment after calculating the pending amount.|65.0|
|`remainingAmount`|Double|Remaining amount to carry forward for the next payment.|65.0|
|`totalUsedAmount`|Double|Total amount that's used till date.|65.0|

