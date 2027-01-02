---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9771d70fef95fb951c030892abe117e0aedb95243ca2b74a2c6a4267f02af7a4
title: Logging and Debugging
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/latest/logging-and-debugging.md
canonical_url: https://docs.mulesoft.com/mule-runtime/latest/logging-and-debugging
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f5e30d89878a7341fa1b94df358aa469230847a86ab1a222afb55280ad033e21
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.13"
latest: true
---
---
product: Mule Runtime
version: 4.13
is-latest-version: true
---

# Logging and Debugging

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MuleSoft provides a variety of logging and debugging options for Mule apps.

Application logs and a runtime log help you monitor and troubleshoot your apps and the Mule server.
For details, see [Configuring Logging](https://docs.mulesoft.com/mule-runtime/latest/logging-in-mule).

You can [enable verbose logging](https://docs.mulesoft.com/mule-runtime/latest/enable-verbose-logging) for connectors and modules to record debug
level information in the logs.

The Logger component can help you monitor or even debug your Mule app by logging important
information such as error messages, status notifications, payloads, and so on. You can add a Logger
anywhere in a flow, and you can configure it to log a string that you specify, the output of a
DataWeave expression you write, or any combination of strings and expressions. For details, see
[Logger Component](https://docs.mulesoft.com/mule-runtime/latest/logger-component-reference) in the Core component documentation.

To control the display of Mule stack traces, you can use command-line arguments or set properties in
Anypoint Studio. For details, see [Configuring Mule Stack Traces](https://docs.mulesoft.com/mule-runtime/latest/configuring-mule-stacktraces).

To troubleshoot a Mule app in Anypoint Studio, you can use the
[Studio Visual Debugger](https://docs.mulesoft.com/studio/visual-debugger-concept), which lets you set breakpoints to
stop execution and check events. If you are creating your Mule app outside of Studio, you can either
use MUnit to test your app, or you can activate remote debugging. For details, see
[Debugging Outside Studio](https://docs.mulesoft.com/mule-runtime/latest/debugging-outside-studio).

If you are running your Mule application in CloudHub, see
[View Log Data](https://docs.mulesoft.com/cloudhub/viewing-log-data) for additional information about log data and
persistence.
