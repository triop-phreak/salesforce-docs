---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 231c2bc14f6ab11cd1560e513b4a82a25abe7ccf7d7ba9bd6985ba048d437265
title: RPA Bot 1.6.2 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/rpa-bot/rpa-bot-1.6.2-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/rpa-bot/rpa-bot-1.6.2-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ddaf00b72b20350dc4f06157aaf1e26c4bfb3632e68ba7926eae0323d12be2c7
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# RPA Bot 1.6.2 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

RPA Bot is a software robot that runs in an on-premise environment and executes the assigned
automations.

To take advantage of all new features, improvements, and bug fixes, ensure that you are using the
latest version of each RPA application.

## March 25, 2024

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The custom message created from the <strong>Write Bot Message</strong> action step now displays the full 2,000 characters and no longer truncates the message after 1,000 characters.</p></div></div></td><td><div><div><p>W-15252227</p></div></div></td></tr><tr><td><div><div><p>RPA Bot now removes sessions that are in a state of "Disconnected" to prevent RPA Bot from attempting to connect to and create Secure Sessions from "Disconnected" sessions.</p></div></div></td><td><div><div><p>W-15241413</p></div></div></td></tr></tbody></table>

## February 21, 2024

## What’s New

- The System Settings panel now has a `Bot Service State` entry, which shows the current Windows
  Service state and configuration.

- The **Password** and **Current User** fields on the Session Settings panel are renamed to
  **Default Session User Password** and **RPA Bot Configurator User** respectively.

- A warning message is added to indicate that if a deployed process is running on the bot instance,
  the process might cancel if RPA Bot is restarted as a result of a change made to the RPA Bot
  Configurator.

- When a change is made to the RPA Bot Configurator while a process is running, you can now select
  from multiple restart, exit, and cancel options to decide how to continue with the process that is
  running and the changes to the RPA Bot Configurator.

- The RPA Bot Configurator now includes a Diagnostic Infos panel to help you identify current and
  potential problems with RPA Bot.

- Redundant third-party assemblies are removed.

- Dynamic process execution throttling is added to reduce the number of times RPA Bot attempts to
  restart a failing process.

- You can now view the path to the analysis packages on the default run result message in RPA
  Manager if the setting to write an analysis package is enabled on RPA Bot.

- You can now define the folder location for analysis packages of failed and successful workflow
  runs, using the **Custom Analysis package folder of failed workflows** and **Custom Analysis
  package folder of succeeded workflows** fields on the Session Monitoring panel of the RPA Bot
  Configurator. The folder that is selected in either field is maintained by the user.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application</th><th>Version</th></tr></thead><tbody><tr><td><p>RPA Builder</p></td><td><p>6.4.0 and later</p></td></tr><tr><td><p>RPA Recorder</p></td><td><p>6.4.0 and later</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>The RPA Bot daily midnight job now executes once daily at 0:00 UT.</p></div></div></td><td><div><div><p>W-14807645</p></div></div></td></tr><tr><td><div><div><p>Updated all copyrights to 2024.</p></div></div></td><td><div><div><p>W-14820545</p></div></div></td></tr><tr><td><div><div><p>The RPA Bot connection test is now performed with the correct RPA Manager URL.</p></div></div></td><td><div><div><p>W-14835335</p></div></div></td></tr><tr><td><div><div><p>Credential recognition is now working correctly with domain users.</p></div></div></td><td><div><div><p>W-15019592</p></div></div></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)
