---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dad3aca3f1762542c98425276fa9798b0f50d5dfe25da5756abe2bf03b011e51
title: Debugging Outside Studio
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/latest/debugging-outside-studio.md
canonical_url: https://docs.mulesoft.com/mule-runtime/latest/debugging-outside-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4df0d00e7c902ed275a7e2da7453637593f9305d7b6d7e03175576466a66778b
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
keywords: debugging, debug
---

# Debugging Outside Studio

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To troubleshoot a Mule app in Anypoint Studio, you can use the
[Studio Visual Debugger](https://docs.mulesoft.com/studio/visual-debugger-concept). This lets you set breakpoints to
stop execution and check events.

If you’re creating your Mule app outside of Studio, you can either use MUnit to test your app, or
you can activate remote debugging.

## Use MUnit to Test an App

MUnit is a Mule application testing framework that allows you to build automated tests for your
integrations and APIs. It provides a full suite of integration and unit test capabilities, and is
fully integrated with Maven and Surefire for integration with your continuous deployment
environment.

For more information, see the MUnit documentation.

## Activate Remote Debugging

You can start Mule with the **\-debug** option to activate remote debugging, as shown in this Linux
example:

$MULE\_HOME/bin/mule -debug

With this option, Mule starts normally and logs the following message in the console:

Listening for transport dt\_socket at address: 5005

Mule is now remotely debuggable on port 5005. Follow these steps to debug Mule:

1.  Access Eclipse, and select the **Run > Debug Configurations** menu. From there, create a
    **Remote Java Application** configuration that uses port 5005.

2.  Add the source code of your Mule local instance as an external archive on the second tab of the
    configuration panel.

3.  Click the **Debug** button at the lower right corner of the configuration screen. The local Mule
    instance resumes its start-up sequence and you can debug the app step-by-step.

If you want to use a port other than 5005, change the JPDA\_OPTS property file in the Mule startup
script before following the steps for debugging Mule.
