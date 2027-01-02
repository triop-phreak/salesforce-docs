---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64761be9f6d42641a9c4b0ce2ed577bdcc0a3d387c9dc1023d964e9681207a7b
title: 升级 Tableau
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e021b677abee53f1575ca45fc1e2133e2df41b2983566784bfdaa0d10d90be0a
description: Steps to follow when upgrading Tableau Server monitored by RMT.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 升级 Tableau

升级由 Tableau Resource Monitoring Tool 监视的 Tableau Server 安装时，还需要执行一些附加步骤。

## 确保 Resource Monitoring Tool 支持新的 Tableau 版本

升级 Tableau 之前，您需要确保已安装的 Resource Monitoring Tool 版本支持所升级到的 Tableau 版本。

检查这一点的最快捷方式是登录到 Resource Monitoring Tool Web 界面，并导航到“_Admin_ | _Environments_”屏幕。编辑要升级的环境，并检查“_Tableau Version_”下拉列表，查看要升级到的版本。

## 停止代理

在升级 Tableau Server 时， 应停止 Resource Monitoring Tool 代理。在 Tableau Server 群集中的每台计算机执行以下步骤：

以 `tabrmt-master` 用户身份运行以下命令：

`sudo su --login tabrmt-master`

`rmtadmin stop --agent`

## 升级 Tableau

按照 Tableau Server 的正常过程进行操作。[Tableau Server 文档](https://help.tableau.com/current/server/zh-cn/upgrade.htm)中概述了此过程。

## 在 Resource Monitoring Tool 中更新 Tableau 版本

1. 登录到 Resource Monitoring Tool Web 界面。
2. 转到“_Admin_”| _Environments_
3. 编辑您升级的环境。
4. 修改“_Tableau Version_”进行匹配

## 重新启动代理

升级完成后，即可重新启动 Resource Monitoring Tool 代理。在 Tableau Server 群集中的每台计算机执行以下步骤：

以 `tabrmt-master` 用户身份运行以下命令：

`sudo su --login tabrmt-master`

`rmtadmin restart --agent`

## 谁可以执行此操作

为了升级 Resource Monitoring Tool，您必须具有以下所有各项：

- 要安装 Resource Monitoring Tool 的计算机上的用户的完全 sudo 访问权限。
- Tableau Server 管理员站点角色。
- Resource Monitoring Tool 管理员帐户。