---
product: RPA Bot
version: 1.7
is-latest-version: true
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

      ![The RPA Bot installer window](_images/bot-install-https.png)

    - **RPA Manager connection address**

      The RPA Manager servername or address to connect to. This is the same URL you use to access
      RPA Manager, for example: `https://myInstance.rpa.mulesoft.com/`.

      ![The RPA Bot installer window asking for the RPA Manager address to use](_images/bot-install-rpa-manager.png)

    - **Bot Name**

      The display name to show in RPA Manager for this bot.

    - **APIKey for the bot**

      The API key to use for this bot. Use any of the API keys created in RPA Manager.

      ![The RPA Bot installer window asking for the APIKey to use](_images/bot-install-api-key.png)

      If you don’t have any API keys, see
      [Manage API Keys](../../rpa-manager/botmanagement-support#manage-api-keys) for creation
      instructions.

4.  Continue the installation process until finished and restart the system.

## See Also

- [Hardware and Software Requirements](hardware-software-requirements)

- [Configuring RPA Bot](configuration)
