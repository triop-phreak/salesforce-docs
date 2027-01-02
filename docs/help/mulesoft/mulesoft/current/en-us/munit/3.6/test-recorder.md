---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c8aa4c8e5aa4972f0214a1df7af56e2064db44e1d7d1b607d59cb5d4977b945d
title: Test Recorder in Studio
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/munit/3.6/test-recorder.md
canonical_url: https://docs.mulesoft.com/munit/3.6/test-recorder
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b2d1fb63eb12db3114727b2eec1ad0a8d7ec8c7a25a4fac15399ad697da2ce5b
description: MuleSoft Documentation Site
products:
  - MUnit
release: "3.6"
latest: false
---
---
product: MUnit
version: 3.6
---

# Test Recorder in Studio

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Test Recorder enables you to record a processing flow and then configure a unit test based on
the captured event.

The test recorder captures real data as it goes through your application in Anypoint Studio. By
capturing the flow execution, MUnit can automatically generate an MUnit test so that you can
configure the necessary mocks and assertions for your test. See
[Recording a Test from an Exchange Example](https://docs.mulesoft.com/munit/3.6/test-recorder-examples) for a fully working example.

## Compatibility

The following table describes the product versions required to use the Test Recorder.

<table><colgroup><col> <col></colgroup><thead><tr><th>Product</th><th>Version</th></tr></thead><tbody><tr><td><div><div><p>Anypoint Studio</p></div></div></td><td><div><div><p>7.5.0 and later</p></div></div></td></tr><tr><td><div><div><p>MUnit</p></div></div></td><td><div><div><p>2.2.5 and later</p></div></div></td></tr><tr><td><div><div><p>MUnit Anypoint Studio Plugin</p></div></div></td><td><div><div><p>2.5.0 and later</p></div></div></td></tr><tr><td><div><div><p>Mule runtime engine</p></div></div></td><td><div><div><p>4.3.0 and later</p></div></div></td></tr></tbody></table>

## Limitations

The test recorder has the following limitations when you create MUnit tests:

- You cannot create tests for flows with Mule errors raised inside the flow or already existing in
  the incoming event, even if an **on error continue** error handler controls them.

- A recorded flow execution ends successfully, but the result does not reach its destination because
  the application is killed.

- Your validations fail every time your test runs if you configure `spy` or `assert` processors to
  assert values for random data, time-dependent information (such as timestamps), or values
  resulting from parallel processes, because those values change in every execution.

- Mocking values resulting from parallel processes causes a mixture of real and mocked data that
  compromises the execution of the processors that follow in your test.

- Although the recorder supports data iteration in the flow, such as recursions or loops, it does
  not support cases in which the structure of the data being tested changes inside the iteration.

- The recorder does not support mocking a message before or inside a `foreach` processor.

- When using the Test Recorder to generate a test over your flow, you can only mock parameters
  included in your flow. You cannot mock parameters in sub-flows or in referenced flows through the
  Test Recorder UI. If you need to mock parameters in sub-flows of any other process in the project,
  you can modify the mocking component after creating the test.

## See Also

- [Recording a Test from an Exchange Example](https://docs.mulesoft.com/munit/3.6/test-recorder-examples)

- [Mocking a Message Before and Inside a Foreach Processor](https://docs.mulesoft.com/munit/3.6/mock-before-after-foreach-cookbook)
