---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbadc69d56743ee3751654f9e42baec8be8790d3cdc788e2a8a871059b8f484c
title: Price Protection Execution Context Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm-pp-contextdef.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm-pp-contextdef.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1f6fa0fd034fcca5c3a02bb44a448f28a1f7691285378c0b94643dac088e5fa
description: The PriceProtectionExecContext definition allows for the execution of Price Protection rules, ensuring integration between Price Protection Executions (PPE), Price Protection Execution Line Items (PPELI), Price Protection Claims, and Rebate Claims.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Price Protection Execution Context Definition

The PriceProtectionExecContext definition allows for the execution of Price Protection rules, ensuring integration between Price Protection Executions (PPE), Price Protection Execution Line Items (PPELI), Price Protection Claims, and Rebate Claims.

The PriceProtectionExecContext definition:

- Manages Price Protection execution by mapping data between PriceProtectionExec, PriceProtectExecLineItem, PriceProtectionClaim, and RebateClaim.
- Defines key attributes like ClaimReference, ProductId, SalePrice to track price changes and eligibility
- Facilitates automated price adjustments based on predefined conditions
- Ensures data flow between objects for accurate claim processing.