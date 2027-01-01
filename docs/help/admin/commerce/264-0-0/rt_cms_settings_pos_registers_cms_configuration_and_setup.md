---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c61ec72644a5f412ebff63d0c074583c09db690234311621572fefd2f69d8c57
title: Registers CMS Configuration and Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_pos_registers_cms_configuration_and_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_registers_cms_configuration_and_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2df8a28cd79b6a8be091d3299d8562a90514b8924f8166561eca61cfcc6bc462
description: Configure register approval and register identifiers in CMS before you set up iOS Point of Sale (POS) devices. For production registers, select Pre-Provisioned Mode and prepare the required register records.
products:
  - Commerce
release: "264"
---
# Registers CMS Configuration and Setup

Configure register approval and register identifiers in CMS before you set up iOS Point of Sale (POS) devices. For production registers, select Pre-Provisioned Mode and prepare the required register records.

Before you begin:

- Sign in to CMS with permission to edit app configuration, POS store settings, and registers. If the required page or Save action is unavailable, contact your CMS admin.
- Confirm the merchant and environment that you intend to configure.
- Identify the stores, Register IDs, and peripheral configuration required for your deployment.
- For store-level QR remote registration, use iOS POS version 11.3.1 or later with CMS and backend support for remote registration.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important For production, use Pre-Provisioned Mode to require a provisioned register rule for each installation. Self-Registered Mode automatically approves registration requests without the same prior provisioning checks. Use Self-Registered Mode only for controlled quick-setup scenarios, such as sales demonstrations and Apple App Review. Don't use it as your production configuration.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Share activation QR codes only with the authorized people performing the intended setup or review. Don't share them with outsiders or publish them in public documents, screenshots, or customer-visible locations.

To compare approval modes, QR codes, and activation policies, see [Choose a POS Register Approval Mode and Activation Method](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_register_approval_mode.htm&release=264.0.0&type=5 "Use Pre-Provisioned Mode for production iOS POS registers. Compare approval modes, merchant-level and store-level QR codes, and manual or automatic remote activation to match your deployment.").

## Enable POS Registers

1. In CMS, go to **Apps**.
2. Select the app configuration used by the devices that you're setting up.
3. Go to **Modules** | **POS**.
4. Turn on **Has POS Registers**.
5. Select **Save**.

Turning on **Has POS Registers** and choosing an approval mode are separate steps. Complete both.

If CMS reports **Default App Configuration required** when you generate a QR code, go to **Apps**, edit an app configuration, and mark it as the default. Then try again.

## Select the Approval Mode

1. Go to **Store Management** | **Store Settings** | **Store Register**.
2. Locate **POS Registration Approval Mode**.
3. Select **Pre-Provisioned** unless your setup requires **Self-Registered**.
    
    Self-Registered Mode eases quick setup for use cases such as sales demonstrations and Apple App Review.
4. Select **Save**, and then verify the saved value.

Always select the intended approval mode explicitly. This setting applies to the selected merchant, locale, and region configuration. It isn't a per-device exception.

Associate authentication and permissions are separate from register approval. A selected or entered Register ID is an identifier. It doesn't prove that an admin approved the installation.

## Prepare a Pre-Provisioned Register

1. Go to **Store Management** | **Registers**, and select the intended store.
2. Create the register by using one of these methods:
    - **Manual installation binding**: Get the Installation ID from the iOS app, and associate that ID with the CMS register.
    - **Remote registration**: Create the register in advance with **Remote Installation Registration** turned on. The installer scans the store-level QR code and selects the intended pending register.
3. Configure the peripherals that the register requires.
    
    Peripheral enforcement isn't strict in iOS. Use peripherals approved by your organization, and follow the setup instructions for your integration. For peripheral limitations and connection-error guidance, see [POS Registers End-User Documentation](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_registers_end_user_documentation.htm&release=264.0.0&type=5 "Resolve the messages that the iOS Point of Sale (POS) app shows when you register a device, wait for register activation, or connect a peripheral. Your Salesforce admin chooses the approval mode and assigns the store and Register ID.").

For production remote registration, leave **Automatically Set Register to Active on Remote Activation** turned off, and activate each register in CMS after you verify the enrolled device. To decide whether to turn on automatic activation, see [Choose a POS Register Approval Mode and Activation Method](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_register_approval_mode.htm&release=264.0.0&type=5 "Use Pre-Provisioned Mode for production iOS POS registers. Compare approval modes, merchant-level and store-level QR codes, and manual or automatic remote activation to match your deployment.").

For the complete procedure, see [Activate and Register an iOS POS Device](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_activate_register_ios_pos_device.htm&release=264.0.0&type=5 "Register an iOS Point of Sale (POS) device by using manual installation binding or store QR remote registration for production, or quick setup for sales demonstrations and Apple App Review. Each procedure assigns tasks to an admin and an installer.").

## Configure Register Identifiers

1. Go to **Store Management** | **Store Settings** | **Store Register**.
2. Add or edit the prefix, starting number, and ending number for store Register IDs.
3. Save the settings.

When the app offers a Register ID list, these settings define its prefix and number range. If the response contains no available IDs, the app offers text entry instead. These settings don't approve an installation or replace a provisioned register rule. Use the ID assigned by your admin. Don't reuse another checkout's ID without authorization.