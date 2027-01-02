---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7b3acf715776b4369a1c4763de456b981ca3b6e750e3a038f2466b7ed6d517ef
title: Force OK State
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-flow-control-force-ok-state.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-flow-control-force-ok-state
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 432869b6eddf667748f78cdf3453539a78474c084d2b94d0cfaae918aceab982
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.6"
latest: false
---
---
product: RPA Builder
version: 6.6
---

# Force OK State

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This Action Step can reset an error state to OK. A process can thus be continued despite an ERROR.
In addition to this, it does not have any other configurable settings or wizard functions.

Please note that the Action Step is only useful if you set it in the _OnError_ section of a Managed
Block. This is because only in this section will the error be treated as dealt with and processing
the Activity Workflow can be continued.

If you place the Action Step at a different point and the error occurs with a prior Action Step, the
_Force OK State_ Action Step can never be called. The Activity Workflow will therefore be terminated
with Error at this point.
