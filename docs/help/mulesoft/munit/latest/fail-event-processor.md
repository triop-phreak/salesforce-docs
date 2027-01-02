---
product: MUnit
version: 3.7
is-latest-version: true
---

# MUnit Fail Event Processor

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

![logo acb active](../../_/img/icons/anypoint-code-builder.svg "Anypoint Code Builder")Anypoint Code
Builder

![logo studio active](../../_/img/icons/studio.svg "Anypoint Studio")Anypoint Studio

The MUnit Fail event processor forces a MUnit test to fail at a specific point in the flow, which is
useful for validating that certain code paths are never reached. Use it to catch unexpected
execution paths during testing.

```xml
<munit-tools:fail
  message="This should fail"/>
```

The message field is optional and defines the error message to print when the assertion fails. The
processor throws a `MUNIT-TOOLS:ASSERTION_ERROR`.
