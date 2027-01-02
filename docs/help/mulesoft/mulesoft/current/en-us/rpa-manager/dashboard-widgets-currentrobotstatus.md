---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 38ac595faeb7114108eaa8114bb9ee19c657d205ca15ca9e232037a4c6f15493
title: Current Bot Status
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-manager/dashboard-widgets-currentrobotstatus.md
canonical_url: https://docs.mulesoft.com/rpa-manager/dashboard-widgets-currentrobotstatus
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 94684c405d075808b88838d4355201488a5a2bd33a8e727254c52e59164c10e7
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
---
product: RPA Manager
---

# Current Bot Status

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In the **Current Bot Status** widget, you can see at a glance which of your bots are ready for use.

## Data Representation

The numbers of Bots in each case are links displayed together with a graphical representation of the
ratio of those Bots ready for use compared to those not ready.

The length of the green line labeled with **Ready** corresponds to the number that are ready for
use; the length of the red line labeled with **Not Ready** corresponds to the number not ready.

## Configuration

This widget cannot be configured.

## Drill-down

Click on a number to obtain a list of all Bots or only those Bots with a specific status.

### Data Representation of the Current Bot Status

The Bots are displayed in a list.

### Columns of the **Current Bot Status** List

#### Status

##### OK

The Bot is ready for use.

##### Stopped

The Bot is not ready for use because it has been stopped.

##### No License

The Bot is not ready for use because it is not licensed.

#### Bot

Name of the bot.

Click on the name of the bot to get to its detailed view.

#### Processing

Shows if a process configuration has been deployed to the bot.
