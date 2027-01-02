---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b86ea43d6af1bea6797326a7056322fc9186079db8d43f3fedc1e86ee75c1238
title: 管理设备上的 Tableau Mobile 数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/mobile/mobile-admin/admin_mobile_snapshots.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/zh-cn/admin_mobile_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9a302edfe700660e46457189ddcf777afb16a602fa5e2eabe07099b03245977
description: 当移动用户与 Tableau Server 或 Tableau Cloud 上的内容交互时，服务器将处理基础业务数据，Tableau Mobile 应用软件将对数据进行渲染以供显示。为了更快地显示内容，Tableau Mobile 会在用户设备上缓存以下内容：
---
[跳转到主要内容](#main-content)

# 管理设备上的 Tableau Mobile 数据

## 了解缓存的预览和元数据

当移动用户与 Tableau Server 或 Tableau Cloud 上的内容交互时，服务器将处理基础业务数据，Tableau Mobile 应用软件将对数据进行渲染以供显示。为了更快地显示内容，Tableau Mobile 会在用户设备上缓存以下内容：

- 设置为开始页面的工作簿和视图的预览、收藏夹工作簿和视图以及收藏集合中的工作簿和视图
- 有关收藏夹工作簿和视图的元数据，例如名称和与服务器上次同步的时间

此内容与其他敏感数据一起由 Tableau Mobile 加密。有关详细信息，请参见[移动设备上的数据加密](https://help.tableau.com/current/mobile/mobile-admin/zh-cn/admin_mobile_secure_communication.htm#encryption-at-rest)。

为了进一步进行保护，以下情况下都会完全删除本地存储的数据：

- 用户注销服务器或卸载 Tableau Mobile 应用程序。
- 您从 Tableau Server 或 Tableau Cloud 中删除用户帐户，并且用户尝试使用 Tableau Mobile 登录。

为了获得最大程度的控制，我们建议使用 MDM 或 MAM 系统来管理设备，这些系统使您能删除 Tableau Mobile 应用以及其所有脱机内容。

## 禁用站点的脱机预览

默认情况下，已为所有站点启用脱机预览。Tableau 管理员可以为特定站点禁用脱机预览，从而防止将工作簿和视图存储在用户的设备上。禁用脱机预览后，Tableau Mobile 会将预览显示为低分辨率缩略图图像，从而模糊处理有关数据的详细信息。

1. 在 Web 浏览器中，以管理员身份登录到服务器和站点。
2. 从导航窗格中，选择“设置”。
3. 在 Tableau Mobile 的设置下，取消选中“启用脱机预览”。

**注意：**个人用户也可以在[应用软件设置](https://help.tableau.com/current/mobile/mobile-user/zh-cn/tableau_mobile_get_started.htm#Change)中禁用脱机预览。

## 使用 Tableau Server 优化客户端呈现

如果您是 Tableau Server 管理员，则可以通过控制何时在服务器（而不是移动设备）上呈现视图来优化性能。选择取决于视图的复杂程度，而后者由标记数、行数、列数等因素确定。如果视图不太复杂，则移动设备呈现视图的速度较快。如果视图的复杂程度较高，则向 Tableau Server 发送请求的速度更快，并可利用服务器的更出色计算能力。

作为服务器管理员，您可以通过调整复杂程度阈值来配置何时在移动设备上进行客户端呈现。举例来说，如果您注意到视图在移动设备上显示缓慢，则可以降低移动设备的阈值。或者，您可以增加阈值来减少发送到 Tableau Server 的请求数。

默认情况下，移动设备的复杂程度阈值为 60。若要调整复杂程度阈值，请在 Tableau 服务管理器的命令行界面中输入以下内容：

`tsm configuration set -k vizqlserver.browser.render_threshold_mobile -v [new value]`

例如，若要将移动阈值更改为 40，您将输入以下命令：

`tsm configuration set -k vizqlserver.browser.render_threshold_mobile -v 40`

有关详细信息，请参见 Tableau Server 帮助中的以下主题：

- [配置客户端呈现](https://help.tableau.com/current/server/zh-cn/browser_rendering.htm)
- [TSM configuration set 选项](https://help.tableau.com/current/server/zh-cn/cli_configuration-set_tsm.htm)