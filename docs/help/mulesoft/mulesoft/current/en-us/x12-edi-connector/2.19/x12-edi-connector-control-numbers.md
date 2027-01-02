---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7e1053799fb9c9065d9267fe91fa58c383ae69fbd67fc3c2ac0507a2e89788d4
title: X12 EDI Connector 2.19 Control Numbers
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/x12-edi-connector/2.19/x12-edi-connector-control-numbers.md
canonical_url: https://docs.mulesoft.com/x12-edi-connector/2.19/x12-edi-connector-control-numbers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dd2b5544f38a8b89864b523559f867e69a847d2356b5b10faea1f09989b491f1
description: MuleSoft Documentation Site
products:
  - X12 EDI Connector
release: "2.19"
latest: false
---
---
product: X12 EDI Connector
version: 2.19
---

# X12 EDI Connector 2.19 Control Numbers

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use the Write operation in Anypoint Connector for X12 EDI (X12 EDI Connector) to generate control
numbers in the X12 payload:

- Managing global control numbers through control number keys

- Managing identifier combination control numbers

- Using your own control number

## Manage Global Control Numbers Through Control Number Keys

If your organization or trading partner must maintain unique interchange, group, or transaction set
control numbers across different identifier combinations and document types:

- Set the configuration `Use supplied values` to `false`.

- Leverage the control number key configurations (at the configuration level or operation level) to
  set a key unique to the partner.

  By default, the control number key configurations are passed dynamically at the operation level.
  Use this group control number key across different identifiers and transaction types for the same
  partner.

![X12 EDI Connector Control Numbers](/mulesoft/current/en-us/x12-edi-connector/2.19/_images/X12-edi-control-number.jpg)

## Manage Identifier Combination Control Numbers

If you want the connector to automatically maintain control number sequencing based on the
sender/receiver identifiers and you do not require global control numbers at a partner level, then
set the Write configuration `Use supplied values` to `false`. When no value passes into the optional
interchange, group, or transaction number key configurations, the sender/receiver identifier
combination is the default.

## Use Your Own Control Number

If you must generate control numbers and use them in the EDI payload, set `Use supplied values` to
`true` and map the control number in the DataWeave script.
