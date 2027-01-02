---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 37f34c1f323e05044c77cb9a1d8e6f45abb44d1c1341dfbc5183a219ca711b5f
title: X12 EDI Connector 3.0 Control Numbers
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/x12-edi-connector/3.0/x12-edi-connector-control-numbers.md
canonical_url: https://docs.mulesoft.com/x12-edi-connector/3.0/x12-edi-connector-control-numbers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8f23f41884f89d960fe76f74bf4b709aafdbc452afcc529dcd7eff878df72877
description: MuleSoft Documentation Site
products:
  - X12 EDI Connector
release: "3.0"
latest: false
---
---
product: X12 EDI Connector
version: 3.0
---

# X12 EDI Connector 3.0 Control Numbers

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

![X12 EDI Connector Control Numbers](/mulesoft/current/en-us/x12-edi-connector/3.0/_images/X12-edi-control-number.jpg)

## Manage Identifier Combination Control Numbers

If you want the connector to automatically maintain control number sequencing based on the
sender/receiver identifiers and you do not require global control numbers at a partner level, then
set the Write configuration `Use supplied values` to `false`. When no value passes into the optional
interchange, group, or transaction number key configurations, the sender/receiver identifier
combination is the default.

## Use Your Own Control Number

If you must generate control numbers and use them in the EDI payload, set `Use supplied values` to
`true` and map the control number in the DataWeave script.
