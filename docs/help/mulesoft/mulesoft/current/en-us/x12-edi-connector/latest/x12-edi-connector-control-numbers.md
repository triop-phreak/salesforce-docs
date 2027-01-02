---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5f7c0789ce618d2f3fc230b6649c7ea94ffe5e631bb01a87b500e3795ebc2c55
title: X12 EDI Connector 3.1 Control Numbers
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/x12-edi-connector/latest/x12-edi-connector-control-numbers.md
canonical_url: https://docs.mulesoft.com/x12-edi-connector/latest/x12-edi-connector-control-numbers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fe4b954b6fa1d62a04bfffd5beef196381e6978f72962dd93aeb1816c87eba32
description: MuleSoft Documentation Site
products:
  - X12 EDI Connector
release: "3.1"
latest: true
---
---
product: X12 EDI Connector
version: 3.1
is-latest-version: true
---

# X12 EDI Connector 3.1 Control Numbers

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

- Use the control number key configurations (at the configuration level or operation level) to set a
  key unique to the partner.

  By default, the control number key configurations are passed dynamically at the operation level.
  Use this group control number key across different identifiers and transaction types for the same
  partner.

![X12 EDI Connector Control Numbers](/mulesoft/current/en-us/x12-edi-connector/latest/_images/X12-edi-control-number.jpg)

## Manage Identifier Combination Control Numbers

If you want the connector to automatically maintain control number sequencing based on the
sender/receiver identifiers, and you don’t require global control numbers at a partner level, set
the Write configuration `Use supplied values` to `false`. When no value passes into the optional
interchange, group, or transaction number key configurations, the sender/receiver identifier
combination is the default.

## Use Your Own Control Number

If you must generate control numbers and use them in the EDI payload, set `Use supplied values` to
`true` and map the control number in the DataWeave script.
