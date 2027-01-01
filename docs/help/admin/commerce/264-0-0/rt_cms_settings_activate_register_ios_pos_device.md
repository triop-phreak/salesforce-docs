---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd1a59d5a753de76671cb175958879ffa62c5582a4dc19885a0477f01c6c54fe
title: Activate and Register an iOS POS Device
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_activate_register_ios_pos_device.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_activate_register_ios_pos_device.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 503a40760cb3370bd0f977971ac4768b72751b038ad3a3ced6e69e42b04d33c0
description: Register an iOS Point of Sale (POS) device by using manual installation binding or store QR remote registration for production, or quick setup for sales demonstrations and Apple App Review. Each procedure assigns tasks to an admin and an installer.
products:
  - Commerce
release: "264"
---
# Activate and Register an iOS POS Device

Register an iOS Point of Sale (POS) device by using manual installation binding or store QR remote registration for production, or quick setup for sales demonstrations and Apple App Review. Each procedure assigns tasks to an admin and an installer.

Before you begin:

- Install the iOS POS app by using your organization's approved distribution method.
- Connect the device to the network for activation and registration.
- For store QR remote registration, use iOS POS 11.3.1 or later with CMS and backend support for remote registration.
- Get the correct activation QR code and the intended environment, store, and Register ID from your admin.
- Have authorized associate credentials ready for sign-in when requested.
- Admins: Turn on **Has POS Registers** and explicitly configure the approval mode before setup. For remote registration, prepare remote-pending register records for the destination store.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Keep activation QR codes private. Share them only with the authorized people carrying out the intended setup or review. Don't share them with outsiders or publish them.

Use Pre-Provisioned Mode for production. The recommended remote-registration procedure includes admin activation after enrollment. To choose between procedures, see [Choose a POS Register Approval Mode and Activation Method](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_register_approval_mode.htm&release=264.0.0&type=5 "Use Pre-Provisioned Mode for production iOS POS registers. Compare approval modes, merchant-level and store-level QR codes, and manual or automatic remote activation to match your deployment.").

If the app displays an error or a message during setup, see [POS Registers End-User Documentation](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_registers_end_user_documentation.htm&release=264.0.0&type=5 "Resolve the messages that the iOS Point of Sale (POS) app shows when you register a device, wait for register activation, or connect a peripheral. Your Salesforce admin chooses the approval mode and assigns the store and Register ID.").

## Register a Production Device by Using Manual Installation Binding

Use this procedure when an admin associates an Installation ID from the app with a CMS register.

1. **Admin:** Confirm Pre-Provisioned Mode, and provide the correct merchant and environment QR code.
2. **Installer:** Open the POS app, scan the supplied merchant-level activation code, and allow the configuration download to finish. Follow any environment-specific prompts. When the app offers **Login**, select it to continue to the registration check.
3. **Installer:** When the registration screen displays an Installation ID, copy it and send it to the admin with the intended store and Register ID.
4. **Admin:** In CMS, go to **Store Management** | **Registers**, select the store, and select **Create**.
5. **Admin:** Leave **Remote Installation Registration** off. Enter or select the Installation ID that the installer supplied. Set the intended Register ID and store. Configure the applicable restrictions and operational settings, turn on **Register Is Activated**, and then save.
6. **Installer:** In the app, select **Retry** after the admin confirms that setup is complete.
7. **Installer:** Verify the final store and Register ID. Continue, and sign in when prompted.

Don't substitute another device's Installation ID. If the displayed assignment is incorrect, stop and ask the admin to correct it.

## Register a Production Device by Using Store QR Remote Registration

Use this procedure when register records are prepared before installation and an authorized installer enrolls each device at its destination store.

1. **Admin:** Confirm Pre-Provisioned Mode. In **Store Management** | **Registers**, select the destination store, and create a register record for each intended checkout.
2. **Admin:** Turn on **Remote Installation Registration**. CMS populates an Installation ID for the prepared record. Assign its Register ID, and configure the required restrictions, peripherals, and operational settings.
3. **Admin:** For the recommended manual activation policy, leave **Automatically Set Register to Active on Remote Activation** off. Save, and confirm that the record is available for remote registration.
4. **Admin:** Get the store-level QR code from the selected store's register setup, or from **Store Management** | **Activate App** | **By Store**. Give the installer the code and the assigned Register ID.
5. **Installer:** Open the iOS POS app, scan the store-level QR code, and allow the configuration download to finish. When the app offers **Login**, select it to continue to register selection.
6. **Installer:** Verify the environment and store. Select the assigned pending register, and confirm enrollment.
7. **Installer:** If the app displays **Register Inactive**, contact the admin with the enrolled Register ID and store.
8. **Admin and installer:** Compare the environment, Store ID, and Register ID on the device's Register Inactive screen with the intended CMS record. The installer confirms that these values appear on the device being set up.
9. **Admin:** Edit that register in CMS, turn on **Register Is Activated**, and save.
10. **Installer:** Select **Retry**, verify the final store and Register ID, and continue to sign-in when prompted.

**Automatic activation alternative:** If your organization approves activation at enrollment, the admin can turn on **Automatically Set Register to Active on Remote Activation** before saving the prepared record. After successful enrollment, the separate admin activation step isn't required.

Remote registration status and permission to operate are separate. Under the manual activation policy, a remotely enrolled register remains inactive until an admin activates it. The remote Installation ID is a CMS-generated registration identifier that the app adopts. It isn't a hardware serial number or independent proof of the device's identity.

## Set Up a Device for a Sales Demonstration or Apple App Review

Use this procedure only when your organization approved a quick-setup demonstration or review configuration. Self-Registered Mode provides less enrollment control and isn't the recommended production setup.

1. **Admin:** Turn on registers, and explicitly select Self-Registered Mode for the sales demonstration or Apple App Review setup that needs self-registration.
2. **Admin:** Give the presenter or authorized reviewer the merchant and environment activation QR code, the assigned Register ID or selection instructions, and the approved sign-in instructions.
3. **Installer or reviewer:** Open the app, scan the merchant-level code, allow the configuration to load, and follow your existing setup instructions. When the app offers **Login**, select it to continue.
4. **Installer or reviewer:** If prompted for a Register ID, select or enter the provided ID, and then confirm.
5. **Installer or reviewer:** Verify the intended configuration and the store and register details before you continue.