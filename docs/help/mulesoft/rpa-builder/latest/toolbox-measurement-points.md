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

- [Checkpoint](toolbox-measurement-points-checkpoint)

  Checkpoints are integrated into a Workflow in order to ascertain which part of the Workflow was
  reached before an error occurred.

- [Checkpoint Collection](toolbox-measurement-points-checkpoint-collection)

  The Checkpoint Collection action step enables you to collect all timer values from the Checkpoint
  action steps configured in an Activity Workflow.

- [General Timer Start](toolbox-measurement-points-general-timer-start)

  General timers are used to measure whole Transactions. Use the _General Timer Start_ action step
  to start the timer.

- [General Timer Stop](toolbox-measurement-points-general-timer-stop)

  General timers are used to measure whole Transactions. Use the _General Timer Stop_ action step to
  stop the timer.

- [Stopwatch](toolbox-measurement-points-stopwatch)

  The Stopwatch is basically a combined Start/Stop Timer with a clear graphical representation.

- [Stopwatch Collection](toolbox-measurement-points-stopwatch-collection)

  The Stopwatch Collection action step enables you to collect all timer values from the Stopwatch
  action steps configure in an Activity Workflow.
