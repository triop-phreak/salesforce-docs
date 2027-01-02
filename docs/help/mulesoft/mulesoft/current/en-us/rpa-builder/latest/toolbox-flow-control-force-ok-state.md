---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5f99d9c36a380f095f88717acc227173fba109fb3afb35e9d276901ff2cd3542
title: Force OK State
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-flow-control-force-ok-state.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-flow-control-force-ok-state
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9c2f860aaf3ead70385f140a3d251b1a95e0e295f5f49fc967087c95562b506f
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Force OK State

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This action step can reset an error state to OK. A process can thus be continued despite an ERROR.
In addition to this, it does not have any other configurable settings or wizard functions.

Please note that the action step is only useful if you set it in the _OnError_ section of a Managed
Block. This is because only in this section will the error be treated as dealt with and processing
the Activity Workflow can be continued.

If you place the action step at a different point and the error occurs with a prior action step, the
_Force OK State_ action step can never be called. The Activity Workflow will therefore be terminated
with Error at this point.
