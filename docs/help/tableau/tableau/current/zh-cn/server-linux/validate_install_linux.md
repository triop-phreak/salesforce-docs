---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e3a6dc3c0dface5436c36ed7cbdc50e047967ae00b79d24ec1b71be9a0e2ed1
title: 验证安装
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0762f510e20e843be49cfbf7aff0030fc5f74c2127dec5f06f9cdda1422570d1
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[跳转到主要内容](#main-content)

# 验证安装

若要验证 Tableau Server 是否已安装并正常运行以及查看内置管理视图，您必须安装 PostgreSQL 驱动程序。

## 先决条件

在继续执行本主题中的过程之前，请完成[安装和配置 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/install_config_top.htm)中概述的以下先决条件：

- [安装和初始化 TSM](https://help.tableau.com/current/server-linux/zh-cn/setup.htm)
- [激活并注册 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/activate.htm)
- [配置初始节点设置](https://help.tableau.com/current/server-linux/zh-cn/config_general.htm)
- [添加管理员帐户](https://help.tableau.com/current/server-linux/zh-cn/startup.htm)

## 安装 PostgresSQL 驱动程序并验证安装

验证安装：

1. 从[驱动程序下载页面](https://www.tableau.com/zh-cn/support/drivers)下载 PostgreSQL 驱动程序。
2. 将 .jar 文件复制到此文件夹（您可能必须手动创建）： `/opt/tableau/tableau_driver/jdbc`。
3. 重新启动 TSM：
    
    `tsm restart`
4. 要验证安装的驱动程序，请导航到 Tableau Server 中的[管理视图](https://help.tableau.com/current/server-linux/zh-cn/adminview.htm) 。