---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e088b6865831da3dbeb8ed6738d0ec3b17f7b61989aea393065003e1acbc78e1
title: Application Security PIN
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_applicationsecurity.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_applicationsecurity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bd2c61f6d24099290027dadffee8c41430d85e435098c11d40d41d3a48dcf0a
description: To enable better security and adherence to the mobile security standards, the Consumer Goods Cloud offline mobile app has a PIN feature. This pin is specific to a user and enables access to the Consumer Goods Cloud offline mobile app. It also enables the application to lock itself, if the user is inactive for a predefined period.
products:
  - Consumer Goods
release: "264"
---
# Application Security PIN

To enable better security and adherence to the mobile security standards, the Consumer Goods Cloud offline mobile app has a PIN feature. This pin is specific to a user and enables access to the Consumer Goods Cloud offline mobile app. It also enables the application to lock itself, if the user is inactive for a predefined period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

This PIN feature is independent of any other PIN feature of the device. This feature enables you to:

- Create a PIN, if the PIN Protect option is enabled in the Sync Configurator.
- Enter PIN, if the application is idle for a predefined period
- Reset your PIN

By default, PIN isn’t an application feature but must be activated from the backend. The administrator can enable the PIN feature and define the following configurations:

- PIN Protect
- Inactivity timeout in minutes
- Number of digits for the PIN

On each restart of the Consumer Goods Cloud offline mobile app, the application validates if the settings or configurations have changed. The new settings are applied only when you restart the application.

Create PIN

The Create PIN screen is displayed if you restart the application after the administrator enables the PIN Protect option or changes the number of digits for the PIN. The Create PIN screen doesn’t display if the configuration changes are made and the application isn’t restarted.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note The number of PIN digits as well as the inactivity duration for the Consumer Goods Cloud offline mobile app can also be set at the backend.

Enter PIN

The Enter PIN screen is displayed when the Consumer Goods Cloud offline mobile app has been idle for a predefined period due to user inactivity.

User activity in this context can be broadly defined as follows:

- When you interact with the business logic layer by changing values in the input fields, creating objects, or switching between list items
- When you end a process by tapping the **Back** button on the device
- When you open an external image viewer
- When you enter a PIN
- When you authenticate through Single Sign On (SSO)

If you aren’t performing any of these actions and the application is lying idle, the Enter PIN screen is displayed when you try to resume work.

Error Messages and Warnings

The PIN feature also has error messages enabled for the scenarios defined in the following table.

| Scenario |
| --- |
| Repeated use of the same digit, for example, 1111 |
| User Inactivity |
| Incorrect PIN |

Reset PIN

Consumer Goods Cloud mobile framework enables you to trigger reset PIN functionality using the user.resetPIN() API. This method is part of the application user object.

The PIN is also reset automatically after three incorrect PIN entries and you’re logged out of the Consumer Goods Cloud offline mobile app. Create a PIN on your next login.

PIN Reset During Synchronization

You can’t reset the PIN in Sync Management app.

- The user.resetPIN() method doesn’t work and displays a warning message.
- If the PIN screen displays but synchronization starts and you enter incorrect PIN thrice, then PIN is deleted and a warning message is displayed. You’re logged out after the synchronization stops. Create a PIN on your next login.