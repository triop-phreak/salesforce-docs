---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bb7d688edb45f91e43e4be3cced2d5fcd697b1721488d0fa00bb6c8d0c4c3259
title: Getting to Know Bots
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-manager/botmanagement-know.md
canonical_url: https://docs.mulesoft.com/rpa-manager/botmanagement-know
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9e6d2b7f0de1cf4fbc5f126dd2aba5d8694cad014a302803a88b977274195be3
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
---
product: RPA Manager
---

# Getting to Know Bots

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Besides a name, a description, a version, and a host, bots have the following properties:

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>Property</strong></th><th><strong>Description</strong></th></tr></thead><tbody><tr><td><p><strong>Bot State</strong></p></td><td><div><div><p>State of the bot:</p></div><div><ul><li><p><strong>OK</strong>:</p><div><p>The bot is ready for use.</p></div></li><li><p><strong>STOPPED</strong>:</p><div><p>The bot has been stopped.</p></div></li><li><p><strong>OVERDUE</strong>:</p><div><p>The bot is no longer connecting to RPA Manager.</p></div></li><li><p><strong>UNKNOWN</strong>:</p><div><p>The status of the bot cannot be determined.</p></div></li><li><p><strong>RESTARTPENDING</strong>:</p><div><p>The bot is restarting.</p></div></li><li><p><strong>OUT OF SERVICE TIME</strong>:</p><div><p>The bot is outside of its assigned service times.</p></div></li></ul></div></div></td></tr><tr><td><p><strong>Processing</strong></p></td><td><div><div><ul><li><p>Pause symbol:</p><div><p>The bot is currently not running any deployed processes.</p></div></li><li><p>Play symbol:</p><div><p>The bot is currently running deployed processes.</p></div></li></ul></div></div></td></tr><tr><td><p><strong>Test</strong></p></td><td><div><div><ul><li><p>Cross symbol:</p><div><p>The bot should not be used in the test phase.</p></div></li><li><p>Check mark symbol:</p><div><p>The bot can be used in the test phase.</p></div></li></ul></div></div></td></tr><tr><td><p><strong>Production</strong></p></td><td><div><div><ul><li><p>Cross symbol:</p><div><p>The bot should not be used in the production phase.</p></div></li><li><p>Check mark symbol:</p><div><p>The bot can be used in the production phase.</p></div></li></ul></div></div></td></tr><tr><td><p><strong>Timezone</strong></p></td><td><div><div><p>The timezone that the bot’s installation computer uses. The bot interprets all times for which no time zone is assigned to be set in its own time zone.</p></div></div></td></tr><tr><td><p><strong>Licensed sessions</strong></p></td><td><div><div><ul><li><p>Shield with a check mark symbol and a number:</p><div><p>Maximum number of Secure Sessions the bot may use at the same time. This number depends on the hardware the bot is installed on.</p></div></li><li><p>Shield symbol:</p><div><p>The bot has been configured for a Desktop Session. It cannot use Secure Sessions.</p></div></li></ul></div></div></td></tr><tr><td><p><strong>Deployed sessions</strong></p></td><td><div><div><p>Number of sessions that have been deployed to the bot for executing processes. The number of deployed sessions can exceed the number of licensed sessions. This may cause individual process executions to be skipped.</p></div></div></td></tr></tbody></table>

## Before You Begin

- At least one bot must be installed on a separate computer.

- Ask an organization administrator in Access Management to assign you the required permissions:

  <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Action</th><th>RPA Permission</th><th>Deprecated RPA Permission</th></tr></thead><tbody><tr><td><p>Open the <strong>Bot Management</strong> module and view the bots.</p></td><td><p>RPA Bots Manager, RPA Operations Viewer, RPA Operations Manager, RPA Administrator</p></td><td><p>Robot Management Open</p></td></tr></tbody></table>

## Find Bots

Open the **Bots** view in the **Bot Management** module to view all bots connected to RPA Manager.
Newly installed bots connect automatically.

## See Also

- [Bot Management](https://docs.mulesoft.com/rpa-manager/botmanagement-overview)

- [Supporting Bots](https://docs.mulesoft.com/rpa-manager/botmanagement-support)

- [Managing Bots](https://docs.mulesoft.com/rpa-manager/botmanagement-manage)

- [Troubleshooting Bots](https://docs.mulesoft.com/rpa-manager/botmanagement-troubleshoot)
