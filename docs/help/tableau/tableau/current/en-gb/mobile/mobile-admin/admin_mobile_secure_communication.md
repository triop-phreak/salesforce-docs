---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69a252d083a183e6368c006ccf7a909de7f0ff7ccd7f4acfb8177ef937560376
title: Secure Communication and Data for Tableau Mobile
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/mobile/mobile-admin/admin_mobile_secure_communication.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/en-gb/admin_mobile_secure_communication.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e49c2bc46e5ebd9848c0c5156e93e7a7786f522ff03a51a913361cdb76b45ae
description: Before you deploy Tableau Mobile, make sure that your confidential data will be secure
---
[Skip to main content](#main-content)

# Secure Communication and Data for Tableau Mobile

Before you deploy Tableau Mobile, make sure that your confidential data will be secure.

## Configure Tableau Mobile app security policies

Starting in December 2022, you can adjust Tableau Cloud security policies for Tableau Mobile. These policies help you keep your data secure by checking to see if mobile devices are compromised and by limiting certain interactions with the app. For more information, see [Tableau Mobile App Security Settings](https://help.tableau.com/current/online/en-gb/mobile_security_settings-admin.htm) in the Tableau Cloud help.

The policies apply to only the standard version of Tableau Mobile, not the MAM versions of the app. If you have deployed an MAM app, use the [appconfig parameters](https://help.tableau.com/current/mobile/mobile-admin/en-gb/admin_mobile_ace.htm) specific to Tableau Mobile, in addition to your MAM system’s settings, to secure the app.

## Encrypt communication with SSL

As a first step, configure Tableau Server to use Secure Sockets Layer and an SSL certificate that your mobile devices trust. For details, see [Configure External SSL](https://help.tableau.com/current/server/en-gb/ssl_config.htm) in the Tableau Server help.

Certificates issued by major third-party authorities like VeriSign and GlobalSign are secure and trusted by mobile devices. But you can also use a certificate issued by your organisation’s internal, enterprise certificate authority. To establish trust between either type of certificate and your company's mobile devices, [see these options in the Tableau Knowledge Base](https://kb.tableau.com/articles/howto/connecting-tableau-mobile-to-tableau-server-using-ssl?lang=en-gb).

## Data encryption on mobile devices

After you've encrypted communication between Tableau Mobile and Tableau Server, you don't need to take any further steps to encrypt Tableau data on mobile devices. Starting in version 2022.425.6173, Tableau Mobile automatically encrypts authentication tokens, site and server information, and data and metadata stored for offline content. This means that even if a device is stolen, unauthorised users won't be able to access sensitive data.

Tableau Mobile doesn't encrypt data where there is no sensitive information being stored, such as user settings, tracking GUIDs and analytics and crash data. It also doesn't encrypt data temporarily stored on the device during the process of sharing content, because that data is removed as soon as the sharing process is complete.

## Connect mobile users to Tableau Server behind your firewall

The recommended method for securing access to your network depends on your use of mobile application management (MAM) or mobile device management (MDM).

- If you use MAM, set up a secure tunnel.
- If you use MDM, set up per-app VPN.
- If you don't manage devices, use standard VPN or a reverse proxy server.

### Connect using a secure tunnel

With the unique iOS apps, Tableau Mobile for BlackBerry and Tableau Mobile for Workspace ONE, users can connect to Tableau Server simply by logging in to the mobile app. To configure the necessary secure tunnel, see these resources from your MAM vendor:

- [Enable Secure Connect Plus](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/network-connections/setting-up-enterprise-connectivity/mca1418926684379) in BlackBerry Dynamics help.
- [Introduction to VMware Tunnel](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Tunnel_Linux/GUID-AWT-TUNNEL-INTRODUCTION.html) in Workspace ONE help.

### Connect using a virtual private network

With mobile devices, you can use a VPN either as a stand-alone solution or integrated into an MDM tool like Workspace ONE, MobileIron, XenMobile or Intune. These MDM tools let you create multiple VPN profiles with unique traffic rules you can apply to different device types and even individual apps. Per-app VPN provides maximum security.

The following resources from MDM vendors help you configure their global and per-app VPN options:

- Workspace ONE help for [iOS](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/2203/iOS_Platform/GUID-iOSProfileOverview.html#virtual-private-network-vpn-profile-for-ios) and [Android](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Android\(Legacy\)_Platform/GUID-AWT-ANDROIDPROFILEVPN.html)
- [MobileIron help](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/Configurations.htm) (Also see [Per-app VPN](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/Per-App_VPN_Configuration.htm).)
- [Citrix Endpoint Management help](https://docs.citrix.com/en-us/xenmobile/xenmobile-service/policies/vpn-policy.html) (formerly XenMobile)
- [Microsoft Intune help](https://docs.microsoft.com/en-gb/intune/vpn-settings-configure)

### Connect using a reverse proxy server

A reverse proxy server manages all traffic coming from the internet to Tableau Server. In conjunction with SSL, a reverse proxy authenticates traffic while concealing the IP address of the server from clients. For step-by-step setup, see Tableau Server Help for [Windows](https://help.tableau.com/current/server/en-gb/proxy.htm#reverse-proxy-server) or [Linux](https://help.tableau.com/current/server-linux/en-gb/proxy.htm#reverse-proxy-server), and pay special attention to the details required for mobile clients.

![A diagram illustrating the connection of a mobile device to a data source through a firewall, reverse proxy and Tableau Server.](/tableau/current/en-gb/mobile/mobile-admin/en-gb/Img/mobile_security.png)