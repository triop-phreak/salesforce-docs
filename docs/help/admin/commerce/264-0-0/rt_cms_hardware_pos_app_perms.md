---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bce97ba388bc389a29957104180ee271dd22bee384408517dc1d0b56b1c8fa1c
title: Check Point of Sale App Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_pos_app_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_pos_app_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac632a492caf5e8db588614873e030d7af27fec02c9ebe39b35a7b1b7fdfbbf1
description: Check the status of the Point of Sale (POS) app permissions. Review a list of all the permissions required by the app to fully function and are prompted to approve any permission that is not authorized.
products:
  - Commerce
release: "264"
---
# Check Point of Sale App Permissions

Check the status of the Point of Sale (POS) app permissions. Review a list of all the permissions required by the app to fully function and are prompted to approve any permission that is not authorized.

## Prerequisites

- Modern POS App build: 7.15.5
- Platform Support: iPhone & iPad
- Offline Support: yes

## Setup and Configure the Point of Sale CMS

Setting up the CMS requires you to turn on a deep link. To do this, go to **the Hamburger Menu** layouts and add a entry with the **App permissions** deep link.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Note: Normally, the deep link will be added to a hamburger menu.

## View POS App End User Documentation

View a list of permissions the app needs and the status after deep link setup to make sure the store associates can use the app as planned. The app checks if permissions are granted, denied, or have other issues.

![The POS App with a lit of user permissions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_pos_app_permissions.png)

### Camera

Camera permission may be authorized, denied, or not determined. If it's not authorized, then the app will prompt the user to go to settings and authorize access. The camera's permission is mainly used to scan any barcode.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Note: Changing the app setting for the camera restarts the app

![Camera Permission in the POS app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_pos_camera.png)

### Bluetooth

Bluetooth permission may have different statuses. The permission may be authorized, denied, or not determined. Additionally, the device's setting may be turned on or turned off, and it may be not supported at all by the device. This information will appear in the Bluetooth row. Bluetooth is used by the app in order to connect to peripherals such as payment readers or printers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Note: Changing the app setting for Bluetooth connection will restart the app.

![Bluetooth permissions in the POS app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_bluetooth_pos.png)

### Location

Location permission may be authorized, denied, authorized while the app is in use, or not determined. The app prompts the user to accept permission if it's at least partially granted. Location permission is used in different cases, such as finding the nearest stores.

![Bluetooth permissions in POS app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_location_permission_pos_app.png)

### Mobile Data

Mobile data may be authorized, denied, or not determined. In case it's authorized, it may also be turned off in the device's settings, or not reachable at all. This information will appear in the Mobile data row. If not authorized in the app permissions, the associate will be prompted to go to settings and turn it on.

![Mobile data permissions in the POS app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_pos_mobile_data_perms.png)

### Local Network

Local network may be granted or not. It’s used to connect to devices on the same local network. If not granted, the app will show a message to turn it on in settings.

![Local area network permissions in POS app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_lan_permissions.png)

### Known Issues and Restrictions

- Local network permission is only available on devices with an iOS version of 14 or higher.
- Bluetooth check has been removed from the Device Manager screen.
- Users are prompted on initial launch to provide their grant permission. On subsequent launches, users are automatically notified if the POS isn't authorized for the specific permission.