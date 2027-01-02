---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7f051563a457c6bdb55cd58ef66aca9b605d59214838691051f845aaf906c742
title: Timer Types (dw::util::Timer)
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/2.12/dw-timer-types.md
canonical_url: https://docs.mulesoft.com/dataweave/2.12/dw-timer-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ae0c5bcd5ff59907e32bb79445ca4f73e6baeef88dc9470402e56887ea043a6d
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.12"
latest: false
---
---
product: DataWeave
version: 2.12
---

# Timer Types (dw::util::Timer)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Type</th><th>Definition</th><th>Description</th></tr></thead><tbody><tr><td><p>DurationMeasurement</p></td><td><div><div><p><code>type DurationMeasurement = { time: Number, result: T }</code></p></div></div></td><td><div><div><p>A return type that contains the execution time and result of a function call.</p></div></div></td></tr><tr><td><p>TimeMeasurement</p></td><td><div><div><p><code>type TimeMeasurement = { start: DateTime, result: T, end: DateTime }</code></p></div></div></td><td><div><div><p>A return type that contains a start time, end time, and result of a function call.</p></div></div></td></tr></tbody></table>
