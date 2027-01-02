---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52b1d13a9cbf42625508973057a340411c88d9eeaf47cfe21feae69472bcb591
title: 打开或关闭产品更新
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/auto_update.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/auto_update.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a05f6d53f1e5cfe449239cb7cb5b8e8370174d71ddc3717bc6fc123516b0d99
description: Turn Tableau Desktop product updates off or on, or control maintenance updates as an administrator.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 打开或关闭产品更新

为了确保您始终具有最新功能和安全解决方法并更正问题，Tableau Desktop 纳入了产品更新功能。启动 Tableau Desktop 时，产品更新会提示您下载更新的 Tableau Desktop 维护版本（如果存在）。更新将立即下载并在您退出 Tableau 时安装。

您也可以选择推迟或跳过更新。如果这样做，您可以始终通过选择“帮助”\>“检查产品更新”来随时检查产品更新。

有关如何禁用或启用产品更新的详细信息，请参见 Tableau Desktop 和 Tableau Prep 部署指南中的[控制产品更新](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_product_updates_admin.htm)一文。

注意以下各项：

- 产品更新安装程序会下载到 Downloads/TableauAutoUpdate 文件夹中。如果 Downloads 文件夹不存在，则此安装程序会下载到 TEMP/TableauAutoUpdate 文件夹中。
- 如果您的“产品维护”已过期，则不会在您的计算机上下载和安装更新。有关详细信息，请参见[通过 Tableau 续订许可证](https://www.tableau.com/zh-cn/support/product-renewal-faqs)。
- 可能不会提示您进行产品更新。之所以可能是这样，有很多原因。有关详细信息，请参见 Tableau Desktop 和 Tableau Prep 部署指南内 [Tableau Desktop 安装故障排除](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_troubleshoot.htm)一文中的**“维护更新故障排除”**部分。

## 关闭产品更新

默认情况下，产品更新处于打开状态。您可以从“帮助”菜单中或在 Windows 上运行安装程序来关闭产品更新。

### 使用“帮助”菜单

选择“帮助”\>“设置和性能”\>“启用自动产品更新”，并清除复选框。

### 运行安装程序（仅限 Windows）

若要在 Windows 上关闭产品更新，请运行 Tableau Desktop 安装程序，然后单击“自定义”。在“自定义安装”对话框中，

1. 清除“检查 Tableau 产品更新”复选框。
2. 单击“安装”。

若要重新打开产品更新，请运行此安装程序，然后单击“自定义”并选中相应的复选框。

## 管理员将控制产品更新

作为管理员，您可以为用户打开或关闭产品更新。您也可以确定用户将更新到的 Tableau Desktop 版本。您可以确保用户更新到您选择的版本，而不是让用户更新到他们选择的版本（或者选择不更新）。有关详细信息，请参见 Tableau Desktop 和 Tableau Prep 部署指南中的[控制产品更新](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_product_updates_admin.htm)一文。