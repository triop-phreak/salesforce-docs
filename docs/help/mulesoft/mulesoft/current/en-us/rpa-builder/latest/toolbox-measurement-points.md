---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3b76fdcd51a4455f7a440b088c702ec727f2cbc9f73396ab47103b2310079355
title: Measurement Points
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-measurement-points.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 807643a19c0fa9e10902a223ca23f3964fde8e15bb71cfc8dc3cd63137783cee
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

# Measurement Points

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Measurement Points are currently not supported by RPA Manager. This means that it is currently not
possible to evaluate the data on the server. You can still use the Measurement Points in RPA Builder
because they are still displayed in the _Workflow Run Results_.

- [Checkpoint](https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-checkpoint)

  Checkpoints are integrated into a Workflow in order to ascertain which part of the Workflow was
  reached before an error occurred.

- [Checkpoint Collection](https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-checkpoint-collection)

  The Checkpoint Collection action step enables you to collect all timer values from the Checkpoint
  action steps configured in an Activity Workflow.

- [General Timer Start](https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-general-timer-start)

  General timers are used to measure whole Transactions. Use the _General Timer Start_ action step
  to start the timer.

- [General Timer Stop](https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-general-timer-stop)

  General timers are used to measure whole Transactions. Use the _General Timer Stop_ action step to
  stop the timer.

- [Stopwatch](https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-stopwatch)

  The Stopwatch is basically a combined Start/Stop Timer with a clear graphical representation.

- [Stopwatch Collection](https://docs.mulesoft.com/rpa-builder/latest/toolbox-measurement-points-stopwatch-collection)

  The Stopwatch Collection action step enables you to collect all timer values from the Stopwatch
  action steps configure in an Activity Workflow.
