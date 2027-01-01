---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0444886a187fa881f031305edb2a7c73f2cdffd6983b48f721fbf809aedbbe3f
title: POS Registers End-User Documentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_pos_registers_end_user_documentation.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_registers_end_user_documentation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5452ed321bdf83886d2657a34273d7e362be9c7e21abdae7b866ed877e2a486
description: Resolve the messages that the iOS Point of Sale (POS) app shows when you register a device, wait for register activation, or connect a peripheral. Your Salesforce admin chooses the approval mode and assigns the store and Register ID.
products:
  - Commerce
release: "264"
---
# POS Registers End-User Documentation

Resolve the messages that the iOS Point of Sale (POS) app shows when you register a device, wait for register activation, or connect a peripheral. Your Salesforce admin chooses the approval mode and assigns the store and Register ID.

For initial setup, follow [Activate and Register an iOS POS Device](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_activate_register_ios_pos_device.htm&release=264.0.0&type=5 "Register an iOS Point of Sale (POS) device by using manual installation binding or store QR remote registration for production, or quick setup for sales demonstrations and Apple App Review. Each procedure assigns tasks to an admin and an installer."). If you're deciding how to configure your organization, see [Choose a POS Register Approval Mode and Activation Method](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_register_approval_mode.htm&release=264.0.0&type=5 "Use Pre-Provisioned Mode for production iOS POS registers. Compare approval modes, merchant-level and store-level QR codes, and manual or automatic remote activation to match your deployment.").

## Before You Continue

Before you continue with registration, confirm the following:

- You're using the activation QR code provided for your intended merchant and environment.
- For remote registration, you're using the QR code for your assigned store.
- The store and Register ID displayed by the app are correct.
- Activation QR codes stay private. Don't forward them to outsiders or include them in public screenshots.

## The App Displays an Installation ID and Retry

The installation needs your Salesforce admin's attention before it can proceed. To resolve the message:

- Copy the Installation ID displayed by the app, and give your Salesforce admin the ID, the intended store, and the intended Register ID.
- Wait for your Salesforce admin to provision and activate the correct register in CMS. Then select **Retry**.
- Verify the store and Register ID before you continue.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Don't enter a different installation's ID or change the approval mode to get past this screen.

## The App Displays a List of Registers After a Store QR Scan

When the app shows a list of pending registers:

- Verify the displayed environment and store.
- Select the pending register assigned to this device, and confirm the selection.
- If the register is inactive, contact your Salesforce admin to complete activation. After your Salesforce admin confirms that the register is active, select **Retry**.

If the expected register isn't listed, stop and contact your Salesforce admin. Don't claim another register to continue setup.

## The App Requests a Register ID

In Self-Registered Mode, the app can offer a list of Register IDs or a text field. Some preconfigured register rules can also require a Register ID selection, so this prompt alone doesn't identify the approval mode. To continue:

- Select or enter the Register ID provided for your setup, and confirm the selection.
- Follow the app's prompts, and verify the displayed store and register details.

Self-Registered Mode is a quick-setup option intended for controlled scenarios, such as sales demonstrations and Apple App Review. It provides less enrollment control because prior provisioning of the installation isn't required. For production deployments, use Pre-Provisioned Mode.

## Resolve Registration Messages

The following table lists the registration messages that the iOS POS app can display and the action to take for each message. In every case, your Salesforce admin resolves configuration problems, and you select **Retry** afterward.

 
| What you see | What to do |
| --- | --- |
| Register unauthorized | Send the displayed Installation ID and the intended store and register assignment to your Salesforce admin. Select **Retry** after your Salesforce admin corrects the configuration. |
| Register pending approval | Wait for approval from your Salesforce admin. Follow the displayed instructions. Contact your Salesforce admin if no next action is available. |
| Register inactive | Ask your Salesforce admin to verify the enrolled installation and activate the register in CMS. Then select **Retry**. |
| No Registers Available | Verify that you scanned the correct store or environment code. Ask your Salesforce admin to check the store's pending remote-registration records, and to confirm that another device hasn't enrolled against the intended register. |
| Not authorized to use this device in this store | Confirm that your associate account and the device's configured store assignment are correct. Ask your Salesforce admin to resolve the assignment. |
| Unexpected environment or store | Stop, and get the correct setup instructions from your Salesforce admin. Don't reset the app or change configuration repeatedly to get past the issue. |
| Connection or unknown error | Check connectivity and retry. If the problem continues, give your Salesforce admin the message and the intended environment and store. Keep QR codes out of shared screenshots. |

## Resolve a Peripheral Authorization Error

Peripheral enforcement isn't strict in iOS. Use peripherals approved by your organization, and follow the setup instructions for your integration. If the app reports a peripheral authorization error:

- Check that the peripheral is the approved device for this register, and compare its model and serial number with your Salesforce admin's configuration.
- Reconnect the approved peripheral, or ask your Salesforce admin to authorize an approved replacement and update the register settings.
- Retry the connection.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Don't change CMS model or serial-number values to ANY as a routine connection workaround. Ask an authorized Salesforce admin to investigate the configuration and supported integration.