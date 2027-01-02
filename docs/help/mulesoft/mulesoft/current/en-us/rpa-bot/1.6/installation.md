---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2380d84b088d8356414564bb84f3636ec9d7e962ebbb11d63de44aac6b709a21
title: Installing RPA Bot
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-bot/1.6/installation.md
canonical_url: https://docs.mulesoft.com/rpa-bot/1.6/installation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bee16f45f099b6c75ebaaecb83d1c57572b2622cbfe5630ba6531ac93c53e663
description: MuleSoft Documentation Site
products:
  - RPA Bot
release: "1.6"
latest: false
---
---
product: RPA Bot
version: 1.6
---

# Installing RPA Bot

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Before installing RPA Bot, ensure that your environment meets the minimum hardware and software
requirements. After downloading and installing the bot, run the RPA Bot Configurator application to
configure its connection and default settings.

## Download and Install RPA Bot

Follow these steps to download and install RPA Bot.

If it is not possible to install the setup as an administrator, set the User Account Control setting
to **Never notify**. Otherwise secure sessions cannot be established and automations will fail.

1.  From the **Home** page of RPA Manager, download the latest RPA Bot installer.

2.  To start the installation, right-click the setup file and choose **Run as administrator**.

3.  Provide the following details:

    - **RPA Manager connection protocol**

      The protocol RPA Bot uses to connect with RPA Manager.

      ![The RPA Bot installer window](/mulesoft/current/en-us/rpa-bot/1.6/_images/bot-install-https.png)

    - **RPA Manager connection address**

      The RPA Manager servername or address to connect to. This is the same URL you use to access
      RPA Manager, for example: `https://myInstance.rpa.mulesoft.com/`.

      ![The RPA Bot installer window asking for the RPA Manager address to use](/mulesoft/current/en-us/rpa-bot/1.6/_images/bot-install-rpa-manager.png)

    - **APIKey for the bot**

      The API key to use for this bot. Use any of the API keys created in RPA Manager.

      ![The RPA Bot installer window asking for the APIKey to use](/mulesoft/current/en-us/rpa-bot/1.6/_images/bot-install-api-key.png)

      If you don’t have any API keys, see
      [Manage API Keys](https://docs.mulesoft.com/rpa-manager/botmanagement-support#manage-api-keys) for creation
      instructions.

4.  Continue the installation process until finished and restart the system.

## See Also

- [Hardware and Software Requirements](https://docs.mulesoft.com/rpa-bot/1.6/hardware-software-requirements)

- [Configuring RPA Bot](https://docs.mulesoft.com/rpa-bot/1.6/configuration)
