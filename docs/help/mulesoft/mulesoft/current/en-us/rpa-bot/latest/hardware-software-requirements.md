---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 430e575421b541d08944c4464e661437d882fd68af572b10929549f1459e967b
title: Hardware and Software Requirements
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-bot/latest/hardware-software-requirements.md
canonical_url: https://docs.mulesoft.com/rpa-bot/latest/hardware-software-requirements
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 824134893db0228dd0cd40a5b856802b63d01dd3ef6e64a58d2db4925f326b59
description: MuleSoft Documentation Site
products:
  - RPA Bot
release: "1.7"
latest: true
---
---
product: RPA Bot
version: 1.7
is-latest-version: true
---

# Hardware and Software Requirements

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Before installing RPA Bot, ensure that your environment meets the minimum hardware and software
requirements.

## Hardware Requirements

- For optimal performance, use a dedicated computer for running the RPA Bot.

- The following table shows the minimum and the recommended hardware requirements for running one
  process:

  <table><colgroup><col> <col></colgroup><thead><tr><th>Minimum</th><th>Recommended</th></tr></thead><tbody><tr><td><p>Dual-core 2 GHz CPU (MMX/SSE compatible)</p></td><td><p>Dual-core 3 GHz CPU (MMX/SSE compatible)</p></td></tr><tr><td><p>8 GB of RAM</p></td><td><p>16 GB of RAM</p></td></tr><tr><td><p>30 GB of disk space</p></td><td><p>30 GB (SSD) of disk space</p></td></tr></tbody></table>

  To run more than one process in parallel, when using Secure Sessions, you must add 2 GB of RAM
  plus the RAM needed to run the process for each parallel run to these recommended values.

  For example, to run two different processes in parallel:

  - Process 1 requires one GB of RAM and runs 10 times in parallel.

  - Process 2 requires three GB of RAM and runs five times in parallel.

  In this case, use the following formula to calculate that you need a computer with a minimum of 63
  GB of RAM:

### Unsupported Hardware Configurations

- Notebooks with Intel Graphics 520 and 530

## Software Requirements

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Required version</th></tr></thead><tbody><tr><td><p>Microsoft .NET Framework</p></td><td><div><div><ul><li><p>4.5</p></li><li><p>4.7.2</p></li></ul></div></div></td></tr><tr><td><p>Operating System</p></td><td><div><div><p>Any of the following:</p></div><div><ul><li><p>Windows 10 (64 bit)</p><div><ul><li><p>Professional</p></li><li><p>Professional for Workstations</p></li><li><p>Enterprise</p><div><p>No support for Enterprise multi-session (Windows 10 Enterprise for Virtual Desktops).</p></div></li><li><p>Enterprise LTSC</p></li></ul></div></li><li><p>Windows 11</p><div><ul><li><p>Professional</p></li><li><p>Professional for Workstations</p></li><li><p>Enterprise</p><div><p>No support for Enterprise multi-session (Windows 11 Enterprise for Virtual Desktops).</p></div></li></ul></div></li><li><p>Windows Server 2019</p></li><li><p>Windows Server 2022</p></li></ul></div></div></td></tr></tbody></table>

### System Settings

- Display resolution:

  - Minimum: 1280 x 1080

  - Recommended: Full HD 1080p (1920 × 1080) or higher

- `Custom scaling` of text and other items on the screen: 100%

- `ClearType`: turned off

### Requirements for the Secure Session Technology

Secure Sessions are hidden Desktop sessions that run in the background and are accessible only to
the bot. An additional advantage of using Secure Sessions is that the bot can multiply itself to run
several process instances in parallel.

To use Secure Sessions you must ensure that all prerequisites are met and all responsible persons
are informed.

- You can’t use Secure Sessions with any operating system running on the Microsoft Azure Virtual
  Desktop Infrastructure (VDI).

- The RPA Bot service runs under the `Local System` account per default.

  - To use another account, ensure that it has permission to run Windows services.

- The RPA Bot service runs processes under user accounts on the same computer or within the same
  domain.

  - Use dedicated accounts and a user-naming scheme to differentiate between local users and domain
    users and between human users and bot users.

  - User accounts used by the bot to run processes must belong to the `Remote Desktop Users` group
    and must have permission to establish a local RDP session via the local loopback address
    127.0.0.2.

- To enable a bot to run more than one (Windows 10, Windows 11) or two (Windows Server) Secure
  Sessions simultaneously, ensure that a terminal server software with enough licensed users is
  installed on the computer where the bot is installed. The computer must have enough resources to
  execute several processes simultaneously: 2 GB or more RAM per session.

  Although other terminal server software can work, RPA has been validated with the following
  terminal server software:

  - [Microsoft Remote Desktop Services](https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/overview)

  - [TSplus MuleSoft RPA Connector](https://www.tsplus-rpa.com/)

- Before deploying a run configuration on a bot that has only one licensed Secure Session, do not
  disconnect the session, instead sign out the specified user.

  - Do not sign in to a computer where a bot with one licensed Secure Session is running a process.

### File System Permission Requirements

RPA Bot needs full write access to some folders that are critical to its functioning. To avoid
issues during the setup process and later RPA Bot executions, ensure that:

- You install RPA Bot as an administrator

  If you don’t run the setup file as an administrator, the installation process might not finish
  successfully. If this happens, ensure you reinstall RPA Bot by running the setup file as an
  administrator.

- RPA Bot has full write access to the following folders and any subfolders and files inside them:

  - `C:\Program Files\Mulesoft\RPABot`

  - `C:\ProgramData\Mulesoft\RPABot`

- Your environment is not blocking the execution of any RPA process

  The operating system can block the execution of certain files. Ensure that all executable (`.exe`)
  files inside the RPA Bot home directory and its subfolders are allowed to run.

### Internet Requirements

RPA Bot requires a stable internet connection to poll tasks from RPA Manager. During downtime of the
service or of the region where RPA Manager runs, the bot can’t receive new tasks until connectivity
is reestablished.

To communicate with RPA Manager, RPA Bot requires you to enter the following Internet route in the
**RPA Manager to connect** field on the RPA Bot Configurator pop-up:

- `https://[your subdomain].rpa.mulesoft.com`

In addition, it is also necessary to open the internally used URL `https://*.cloudfront.net`, which
is done typically by your network or security team.

See [Configuring RPA Bot](https://docs.mulesoft.com/rpa-bot/latest/configuration#common-settings) for more information about the RPA Bot
Configurator pop-up.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Application</th><th>Version</th></tr></thead><tbody><tr><td><p>RPA Builder</p></td><td><p>6.4.0 and later</p></td></tr><tr><td><p>RPA Recorder</p></td><td><p>6.4.0 and later</p></td></tr></tbody></table>

## See Also

- [Installing RPA Bot](https://docs.mulesoft.com/rpa-bot/latest/installation)
