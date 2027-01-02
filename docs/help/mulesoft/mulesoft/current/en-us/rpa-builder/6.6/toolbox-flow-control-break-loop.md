---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ddb98f20eeef87ea3e9062acb387cb02699a45450c485f8c13e8f30370c7c103
title: Break Loop
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-flow-control-break-loop.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-flow-control-break-loop
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c6d5db0db8013552e3aca541e4c61cfd82609d0f7c674af48767f374f7acd4fc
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
