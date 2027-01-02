---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c0c57e4adfebba13d4bf6b360e92b8de04ea3d4727a60d8cd3be193991d78ab
title: Tableau Mobile 的安全通信和数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/mobile/mobile-admin/admin_mobile_secure_communication.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/zh-cn/admin_mobile_secure_communication.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4fe9ebb283c1834d68e356f62aaea2502c4e87fc3dfc2eaf686b0ed648f02288
description: 在部署 Tableau Mobile 之前，请确保机密数据是安全的。
---
[跳转到主要内容](#main-content)

# Tableau Mobile 的安全通信和数据

在部署 Tableau Mobile 之前，请确保机密数据是安全的。

## 配置 Tableau Mobile 应用程序安全策略

从 2022 年 12 月开始，您可以为 Tableau Mobile 调整 Tableau Cloud 安全策略。这些策略通过检查移动设备是否受到威胁以及限制与应用程序的某些交互来帮助您确保数据安全。有关详细信息，请参见 Tableau Cloud 帮助中的 [Tableau Mobile 应用程序安全设置](https://help.tableau.com/current/online/zh-cn/mobile_security_settings-admin.htm)。

这些策略仅适用于 Tableau Mobile 的标准版本，不适用于应用程序的 MAM 版本。如果您已经部署了 MAM 应用程序，除了您的 MAM 系统设置之外，还可以使用特定于 Tableau Mobile 的 [appconfig 参数](https://help.tableau.com/current/mobile/mobile-admin/zh-cn/admin_mobile_ace.htm)来保护该应用程序。

## 使用 SSL 为通信加密

第一步请将 Tableau Server 配置为使用安全套接字层以及您的移动设备信任的 SSL 证书。有关详细信息，请参见 Tableau Server 帮助中的[配置外部 SSL](https://help.tableau.com/current/server/zh-cn/ssl_config.htm)。

主流第三方颁发机构（如 VeriSign 和 GlobalSign）颁发的证书是安全的，受移动设备信任。但您也可以使用组织内部的企业证书颁发机构所颁发的证书。若要在任一种类型的证书和公司的移动设备之间建立信任，[请参见 Tableau 知识库中的相关选项](https://kb.tableau.com/articles/howto/connecting-tableau-mobile-to-tableau-server-using-ssl?lang=zh-cn)。

## 移动设备上的数据加密

加密 Tableau Mobile 和 Tableau Server 之间的通信后，您无需采取任何进一步的步骤来加密移动设备上的 Tableau 数据。从版本 2022.425.6173 开始，Tableau Mobile 会自动加密身份验证令牌、站点和服务器信息，以及为离线内容存储的数据和元数据。这意味着即使设备被盗，未经授权的用户也无法访问敏感数据。

Tableau Mobile 不会加密未存储敏感信息的数据，例如用户设置、跟踪 GUID 以及分析和崩溃数据。它也不会在共享内容的过程中对临时存储在设备上的数据进行加密，因为共享过程完成后会立即移除该数据。

## 将移动用户连接到防火墙后面的 Tableau Server

建议用于保护网络访问安全的方法取决于您使用的是移动应用程序管理 (MAM) 还是移动设备管理 (MDM)。

- 如果使用 MAM，请设置安全隧道。
- 如果使用 MDM，请设置每应用程序型 VPN。
- 如果您不管理设备，请使用标准 VPN 或反向代理服务器。

### 使用安全隧道进行连接

借助独特的 iOS 应用 Tableau Mobile for BlackBerry 和 Tableau Mobile for Workspace ONE，用户只需登录到移动应用即可连接到 Tableau Server。若要配置必要的安全隧道，请查看 MAM 供应商提供的以下资源：

- BlackBerry Dynamics 帮助中的[启用 Secure Connect Plus](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/network-connections/setting-up-enterprise-connectivity/mca1418926684379) 。
- Workspace ONE 帮助中的[VMware Tunnel 简介](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Tunnel_Linux/GUID-AWT-TUNNEL-INTRODUCTION.html)。

### 使用虚拟专用网络进行连接

对于移动设备，您可以将 VPN 用作独立解决方案，或者集成到像 Workspace ONE、MobileIron、XenMobile 或 InTune 这样的 MDM 工具中。这些 MDM 工具使您能创建多个具有独特流量规则（可应用于不同的设备类型，甚至单独的应用）的 VPN 配置文件。每应用程序型 VPN 可提供最大安全性。

MDM 供应商提供的以下资源可帮助您配置其全局和每应用程序型 VPN 选项：

- 适用于 [iOS](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/2203/iOS_Platform/GUID-iOSProfileOverview.html#virtual-private-network-vpn-profile-for-ios) 和 [Android](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Android\(Legacy\)_Platform/GUID-AWT-ANDROIDPROFILEVPN.html) 的 Workspace ONE 帮助
- [MobileIron 帮助](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/Configurations.htm)（另请参见 [Per-app VPN（每应用程序型 VPN）](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/Per-App_VPN_Configuration.htm)。）
- [Citrix Endpoint Management 帮助](https://docs.citrix.com/en-us/xenmobile/xenmobile-service/policies/vpn-policy.html)（以前称为 XenMobile）
- [Microsoft Intune 帮助](https://docs.microsoft.com/en-us/intune/vpn-settings-configure)

### 使用反向代理服务器进行连接

反向代理服务器管理从 Internet 到 Tableau Server 的所有流量。与 SSL 结合使用时，反向代理可对流量进行身份验证，同时向客户端隐藏服务器的 IP 地址。有关逐步设置，请参见适用于 [Windows](https://help.tableau.com/current/server/zh-cn/proxy.htm#reverse-proxy-server) 或 [Linux](https://help.tableau.com/current/server-linux/zh-cn/proxy.htm#reverse-proxy-server) 的 Tableau Server 帮助，并特别注意移动客户端所需的详细信息。

![该图展示了移动设备通过防火墙、反向代理和 Tableau Server 连接到数据源的过程。](/tableau/current/zh-cn/mobile/mobile-admin/zh-cn/Img/mobile_security.png)