---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f00a7415584f9eed1fb25589d1bf8e075876a8884174c8a68c101c837fa6f74f
title: Streaming Processes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-manager/processmonitoring-stream.md
canonical_url: https://docs.mulesoft.com/rpa-manager/processmonitoring-stream
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3c815eb1373d58a19e0dedccde891ea19e79ea408455382c3d1bc309033c3d32
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
---
product: RPA Manager
---

# Streaming Processes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In the **Process Streaming** view, you see the number of configurations, RPA Bots, and sessions for
each productive process. You can open a live view of the sessions of a process and watch the bot as
it works.

## Before You Begin

- Ask an organization administrator in Access Management to assign you the required permissions:

  <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Action</th><th>RPA Permission</th><th>Deprecated RPA Permission</th></tr></thead><tbody><tr><td><p>Open the <strong>Process Streaming</strong> view.</p></td><td><p>RPA Operations Viewer, RPA Operations Manager, RPA Administrator</p></td><td><p>Process Streaming Open</p></td></tr></tbody></table>

- Only productive processes for which at least one configuration has been created and for which you
  are a member of the process team are displayed.

- Check
  [**Enable Taskbar (Start menu, taskbar buttons)**](https://docs.mulesoft.com/rpa-manager/processautomation-deploy#runconfig-execution-enabletaskbar)
  in the run configuration to view the desktop of the computer that runs the process. Otherwise, a
  black screen is shown.

- [**Send images for process streaming**](https://docs.mulesoft.com/rpa-bot/latest/configuration#session-settings) must be
  enabled in the RPA Bot Configurator on the computer, where the process runs.

## Watch a Bot at Work

Watch the process stream to see what is happening right now.

1.  In the **Process Streaming** view of the **Process Monitoring** module, click the icon **Show
    process streams** in the row of the **Process** you want to watch.

2.  Toggle **Off / On** to activate and deactivate a stream.

3.  Click the **Full Screen** icon in the stream panel to display it in full-screen mode.

4.  Press `ESC` to exit full-screen mode and return to the overview page.

## See Also

- [Deploying Automations](https://docs.mulesoft.com/rpa-manager/processautomation-deploy)

- [RPA Bot Configurator - Session Settings](https://docs.mulesoft.com/rpa-bot/latest/configuration#session-settings)
