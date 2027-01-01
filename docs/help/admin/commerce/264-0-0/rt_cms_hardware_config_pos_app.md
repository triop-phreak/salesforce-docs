---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d198b34e14a1e0b564fa87cc421334e48acb78f7496b052250e008e96fa968a
title: Configure POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_config_pos_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_pos_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e27b78af9c73974b92c752b82c283773547ebfb5cb0e6e14a4a3617b24b5510
description: Set up your Point of Sale (POS) application and register to start processong transations efficiently. Check the app permissions, configure the hardware, and set up the netwrok topology for the app and the hardware.
products:
  - Commerce
release: "264"
---
# Configure POS App

Set up your Point of Sale (POS) application and register to start processong transations efficiently. Check the app permissions, configure the hardware, and set up the netwrok topology for the app and the hardware.

- **[Activating the Point of Sale App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_activate_retail_cloud_pos_app.htm&release=264.0.0&type=5)**  
    Scan a QR code to turn on the POS app on your device for the first time. Make sure you have CMS environment access and a POS device with the TestFlight app installed.
- **[Check Point of Sale App Permissions](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_pos_app_perms.htm&release=264.0.0&type=5)**  
    Check the status of the Point of Sale (POS) app permissions. Review a list of all the permissions required by the app to fully function and are prompted to approve any permission that is not authorized.
- **[Configure Current Register Hardware](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_register_hardware.htm&release=264.0.0&type=5)**  
    Check the current register hardware configuration in the Point of Sale (POS) app. View the current configuration for each device connected to the register, device details, and the configuration source.
- **[Hardware Topology Setup](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_topology_setup.htm&release=264.0.0&type=5)**  
    Point of Sale's Printer and Payment Terminal Topology allows you to determine whether the application is paired with a printer or payment terminal one-to-one (1:1) for an extended period of functionality or whether it's one-to-many (1:N) where it is prompted each time to select the device to use.
- **[Network Topology for POS and Hardware](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_network_topology.htm&release=264.0.0&type=5)**  
    Integrate Point of Sale with supported peripherals by understanding the necessary network calls and communication protocols. Ensures communication among your iPad, iPhone, and devices like card readers, printers, scanners, and cash drawers.
- **[Best Practices for Wi-Fi and 3G/LTE Setup on the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_best_wifi_lte_practices.htm&release=264.0.0&type=5)**  
    Confirm compatibility with Store LAN peripherals so your Cellular iPad connects, regardless of the network. Select LTE as the backup network mode to provide a failover mechanism for continuous connectivity if Wi-Fi fails.
- **[Activate and Register Point of Sale App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_activate_pos_app.htm&release=264.0.0&type=5)**  
    Activate your iOS device and register it as an in-store Point of Sale (POS) register. First, install the POS app by using your organization's approved distribution method.
- **[Access API Keys for POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_api_keys_for_pos.htm&release=264.0.0&type=5)**  
    Increase security by using Point of Sale CMS to generate brand and environment-specific Activation QR Codes. Simplify the process of managing API keys for different Point of Sale (POS) app brands and environments.
- **[Distribute, Activate, and Deploy Point of Sale App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_deploy_pos.htm&release=264.0.0&type=5)**  
    Distribute the Point of Sale (POS) app to testers or the store through production custom apps, UAT via TestFlight, or production enterprise IPA.
- **[Start the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_pos_app_startup.htm&release=264.0.0&type=5)**  
    Configure your system to get the Point of Sale (POS) app to work. ​​Grant permissions to make certain the app functions completely, turn on features like scanning QR codes and connecting to devices via Device Manager.
- **[Using Production TestFlight IPAs](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_production_testflight_ipas.htm&release=264.0.0&type=5)**  
    Sign IPAs with your own credentials in Point of Sale before distributing them to stores. Use an MDM provider to share the application or use TestFlight to test with both internal and external users.
- **[Request Tap To Pay Entitlement](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_tap_to_pay_entitlement.htm&release=264.0.0&type=5)**  
    Configure Tap to Pay on iPhone for your custom apps. Request an entitlement from Apple to use iPhones as payment terminals with the Point of Sale Platform.
- **[Configure TestFlight on Your Point of Sale Device](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_setup_testflight.htm&release=264.0.0&type=5)**  
    Test Point of Sale (POS) on Apple devices by using TestFlight. Sign up for the POS beta program with the public TestFlight link, and then install the app on your device.
- **[Migrating to Point of Sale Release App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_migrate_to_release_app.htm&release=264.0.0&type=5)**  
    Migrate from the UAT app to the Point of Sale (POS) Release app. Confirm that you have received a TestFlight invite to access the new app.