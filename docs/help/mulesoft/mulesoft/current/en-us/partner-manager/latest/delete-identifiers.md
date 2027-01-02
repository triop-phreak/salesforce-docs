---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 243bccc7c1e217d5f280a757807d86da500a4a899574b411a0d3b19e4b98d9e2
title: Deleting Identifiers
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/delete-identifiers.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/delete-identifiers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 36a4f1651cd46584de86736887c0122fc1d792b13750a7766da6e42159566cca
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Deleting Identifiers

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can delete identifiers such as X12 ISA, X12 GS, AS2, and DUNS.

Although you must always have at least one identifier per message flow, you can delete identifiers
that are no longer used in that message flow.

Before you delete an identifier, consider the following:

- You cannot delete an identifier that is used in a message flow.

- Deleting an existing host or partner identifier impacts the identification and routing of B2B
  messages to the associated partner.

- If you need to replace the identifier with another identifier, record the required values and
  qualifier type.

## Steps

1.  In the sidebar, select **Partners**.

2.  Select the partner containing the identifier to delete.

3.  In the **Identifiers** row, hover over the identifier to delete and click the trash can icon.

## See Also

- [Sender and Receiver Identifiers](https://docs.mulesoft.com/partner-manager/latest/partner-manager-identifiers)
