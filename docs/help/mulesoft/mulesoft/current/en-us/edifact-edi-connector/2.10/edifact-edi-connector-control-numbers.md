---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fbbbf333a0c7ad214d3ff00682d76ed2dec8a2ae3ea5d278e6271c796f3317c0
title: EDIFACT EDI Connector 2.10 Control Numbers
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/edifact-edi-connector/2.10/edifact-edi-connector-control-numbers.md
canonical_url: https://docs.mulesoft.com/edifact-edi-connector/2.10/edifact-edi-connector-control-numbers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 82c985ca44e7014aad1a44ad67878f6e19251aca67eca80ce5e217716c53acba
description: MuleSoft Documentation Site
products:
  - EDIFACT EDI Connector
release: "2.10"
latest: false
---
---
product: EDIFACT EDI Connector
version: 2.10
---

# EDIFACT EDI Connector 2.10 Control Numbers

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Using the Write operation in the Anypoint Connector for EDIFACT EDI (EDIFACT EDI Connector), you can
generate control numbers on the generated EDIFACT payload by:

- Managing global control numbers through control number keys

- Managing identifier combination control numbers

- Using your own control number

## Manage Global Control Numbers Through Control Number Keys

If your organization or your trading partner must maintain unique interchange, group, or transaction
set control numbers across different identifier combinations and document types:

- Set the configuration `Use supplied values` to `false`.

- Leverage the control number key configurations (at the configuration level or operation level) to
  set a key unique to the partner.

  By default, the control number key configurations pass dynamically at the operation level. You can
  then use this group control number key across different identifiers and transaction types for the
  same partner.

![EDIFACT EDI Connector Control Numbers](/mulesoft/current/en-us/edifact-edi-connector/2.10/_images/edifact-edi-connector-control-number.jpg)

## Manage Identifier Combination Control Numbers

If you want the connector to automatically maintain control number sequencing based on the
sender/receiver identifiers and you do not require global control numbers at a partner level, then
set the Write configuration `Use supplied values` to `false`. When no value passes into the optional
interchange, group, or transaction number key configurations, the sender/receiver identifier
combination is the default.

## Use Your Own Control Number

If you must generate the control numbers and use them on the EDI payload, you can set the parameter
`Use supplied values` to `true`, and map the control number in the payload to the DataWeave map.
