---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d94c110e1750755a57dc244820285c9d02dc34188b45c6371278233306777a15
title: RPA Bot 1.7.0 Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/rpa-bot/rpa-bot-1.7.0-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/rpa-bot/rpa-bot-1.7.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 43260564f4b13c5769ab93c780174f624984f324bdf77f2561fcb9dd29f07368
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# RPA Bot 1.7.0 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

RPA Bot is a software robot that runs in an on-premise environment and executes the assigned
automations.

To take advantage of all new features, improvements, and bug fixes, ensure that you are using the
latest version of each RPA application.

## August 19, 2024

## What’s New

- You can now set a display name for the RPA Bot during the installation.

- You can now configure retries for the creation of the Secure Session.

- RPA Bot now automatically detects and uses the proper RDP port.

- Added support for new scheduling types in RPA Manager.

- Updated the FreeRDP library to 3.5.1.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application</th><th>Version</th></tr></thead><tbody><tr><td><p>RPA Builder</p></td><td><p>6.4.0 and later</p></td></tr><tr><td><p>RPA Recorder</p></td><td><p>6.4.0 and later</p></td></tr></tbody></table>

## Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><div><div><p>Secure Session creation no longer fails when the user name includes a blank space.</p></div></div></td><td><div><div><p>W-15456958</p></div></div></td></tr><tr><td><div><div><p>Executions no longer fail with <code>NullReferenceException</code> errors when multiple sessions run in parallel.</p></div></div></td><td><div><div><p>W-15212084</p></div></div></td></tr><tr><td><div><div><p>Starting the execution of a process on demand no longer causes a <code>NullReferenceException</code>.</p></div></div></td><td><div><div><p>W-16185405</p></div></div></td></tr><tr><td><div><div><p>Invocable runs no longer show state Suspended when running.</p></div></div></td><td><div><div><p>W-16282214</p></div></div></td></tr><tr><td><div><div><p>Uninstalling RPA Bot is no longer possible if the RPA Bot Configurator is open.</p></div></div></td><td><div><div><p>W-15304241</p></div></div></td></tr></tbody></table>

## See Also

- [Salesforce Help](https://help.salesforce.com)

- [MuleSoft Services](https://www.mulesoft.com/support-and-services)

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
