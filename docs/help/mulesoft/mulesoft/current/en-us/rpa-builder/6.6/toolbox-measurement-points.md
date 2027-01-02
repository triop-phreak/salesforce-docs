---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1f5174b5a695df84d4d6ef83769271d2bc7e8f1854fcda6c838fe61d866bee1a
title: Measurement Points
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-measurement-points.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-measurement-points
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 864e0d7f3a94dd591501342f3575262b72531b12fa156317a112865aea1355c0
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

# Measurement Points

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Measurement Points are currently not supported by RPA Manager. This means that it is currently not
possible to evaluate the data on the server. You can still use the Measurement Points in RPA Builder
because they are still displayed in the _Workflow Run Results_.

- [Checkpoint](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-measurement-points-checkpoint)

  Checkpoints are integrated into a Workflow in order to ascertain which part of the Workflow was
  reached before an error occurred.

- [Checkpoint Collection](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-measurement-points-checkpoint-collection)

  The Checkpoint Collection Action Step enables you to collect all timer values from the Checkpoint
  Action Steps configured in an Activity Workflow.

- [General Timer Start](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-measurement-points-general-timer-start)

  General timers are used to measure whole Transactions. Use the _General Timer Start_ Action Step
  to start the timer.

- [General Timer Stop](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-measurement-points-general-timer-stop)

  General timers are used to measure whole Transactions. Use the _General Timer Stop_ Action Step to
  stop the timer.

- [Stopwatch](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-measurement-points-stopwatch)

  The Stopwatch is basically a combined Start/Stop Timer with a clear graphical representation.

- [Stopwatch Collection](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-measurement-points-stopwatch-collection)

  The Stopwatch Collection Action Step enables you to collect all timer values from the Stopwatch
  Action Steps configure in an Activity Workflow.
