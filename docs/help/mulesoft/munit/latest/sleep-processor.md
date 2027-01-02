---
product: MUnit
version: 3.7
is-latest-version: true
---

# MUnit Sleep Processor

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

![logo acb active](../../_/img/icons/anypoint-code-builder.svg "Anypoint Code Builder")Anypoint Code
Builder

![logo studio active](../../_/img/icons/studio.svg "Anypoint Studio")Anypoint Studio

The MUnit Sleep processor pauses a MUnit test for a specified duration, simulating processing delays
in the flow under test. Use it to test time-dependent behavior or introduce controlled waits between
test steps.

```xml
<munit-tools:sleep time="100" timeUnit="MILLISECONDS"/>
```

`time`

Numerical value for the unit of time that your test waits before going to sleep.

`timeUnit`

The unit in which the `time` value is measured.

Possible values are:

- `MILLISECONDS` (default)

- `MICROSECONDS`

- `MINUTES`

- `NANOSECONDS`

- `SECONDS`

- `HOURS`
