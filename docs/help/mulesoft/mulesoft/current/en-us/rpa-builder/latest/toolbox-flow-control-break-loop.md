---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ce520d9fb874977e44f59784b722515294aad91110ed54b4d0d5cf8683dfe2eb
title: Break Loop
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-flow-control-break-loop.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-flow-control-break-loop
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0d5633c6f558a5b24c1c8fcb39005f570dab699b2f6e9810cbc36eb1338cb207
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

# Break Loop

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

There are cases where you need to exit the _Loop Control Block_ before all iterations have been
executed. _Break Loop_ should be used for this purpose.

Using _Break Loop_ only makes sense in combination with a _Managed Control Block_, because otherwise
it would be executed during the first iteration of a _Loop Control Block_, thus defeating the object
of having a loop.

## Properties

- **Exit Mode** Determines how the loop reacts _after_ using a _Break Loop_, i.e. with or without
  error
