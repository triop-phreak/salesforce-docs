---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01e9a865b250f433c420948a3f7e0769cfdd17057fa16065e46de755e5d0be1c
title: Activate and Register Point of Sale App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_activate_pos_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_activate_pos_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a292e18163c7129f0212d0432be1bcc9f054a8834244a547de9b56e1166a3d2
description: Activate your iOS device and register it as an in-store Point of Sale (POS) register. First, install the POS app by using your organization's approved distribution method.
products:
  - Commerce
release: "264"
---
# Activate and Register Point of Sale App

Activate your iOS device and register it as an in-store Point of Sale (POS) register. First, install the POS app by using your organization's approved distribution method.

Prerequisites:

- CMS Access
- iOS Device (iPad)
- Point of Sale app installed on your iOS device through your organization's approved distribution method
- If you distribute the app through TestFlight, the TestFlight app and a TestFlight account

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note For the iOS registration procedures, including manual installation binding, store QR remote registration, and quick setup for sales demonstrations, see [Activate and Register an iOS POS Device](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_activate_register_ios_pos_device.htm&release=264.0.0&type=5 "Register an iOS Point of Sale (POS) device by using manual installation binding or store QR remote registration for production, or quick setup for sales demonstrations and Apple App Review. Each procedure assigns tasks to an admin and an installer."). That article is the complete procedure. Use this article only for the environment-specific steps.

1. On your iOS device, install the latest build by using your organization's approved distribution method. For example, if you use TestFlight, download the build from TestFlight. After the build appears on your device's home screen, open the POS app.
2. Scan the remote registration QR code using your device’s camera. To access the QR code, in CMS, go to **Store Management** | **Activate App**. You can choose to scan by merchant environment or by a specific store. A login screen with the Salesforce logo opens. ![The QR code to scan to activate the POS app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_store_management_activate_app.png)
3. Rapidly tap the upper right-hand corner of the screen until a menu pops up.
4. Make note of the Installation Device ID right below Switch configuration. This registration identifier links the installation to its register in CMS. Keep it readily available because you need it to verify the register configuration in CMS.![The installation device ID under Switch Configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_switch_config.png)
5. In CMS, go to the Registers page through either of these options: ![The register creation icon in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_register_pos_app.png) 
    - **Store Management** | **Stores**. Search for your store and select the register icon.
    - **Store Management** | **Stores** | **Registers**.
6. Click **Create**. Set your Register ID to whatever you like, but make sure that it's unique and easily identifiable.
7. Select a register installation option:
    - To install manually, enter or select your Installation Device ID and then turn on **Register is Activated**. This is the recommended production approach.
    - To use remote registration, turn on **Remote Installation Registration** to populate the registration Installation ID. Leave **Automatically Set Register to Active on Remote Activation** off unless your organization has approved automatic activation at enrollment. Then activate the register in CMS after enrollment.
8. Set Cash Drawer Mode and Till Management to the values that your deployment requires. For example, if the register doesn't use a physical cash drawer, set Cash Drawer Mode to **Disconnected Cash Drawer** (appears as **EXTERNAL\_CASH\_MODE**). If the Point of Sale backend manages the till, set Till Management to **Automated** (appears as **AUTO**). You can leave everything else as is.
9. If your environment-specific instructions require it, reset the POS app on your iOS device, and then scan the remote registration QR code again. You can find this QR code on the Registers page in Store Management.
10. If your environment-specific instructions call for a staging environment, rapidly tap the upper right-hand corner of the Salesforce login page to open the menu. Flip the switch to **STAGE**, enter the token from your App Config, and select **Apply**. The app token is listed under the App Config in CMS, under **Apps** | **All**. You're prompted to scan the QR code again.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)
    
    Note If you switch a register from one region to another, relaunch the app.
11. If you have created Store Associate credentials, enter them here.

- **[Activate and Register an iOS POS Device](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_activate_register_ios_pos_device.htm&release=264.0.0&type=5)**  
    Register an iOS Point of Sale (POS) device by using manual installation binding or store QR remote registration for production, or quick setup for sales demonstrations and Apple App Review. Each procedure assigns tasks to an admin and an installer.