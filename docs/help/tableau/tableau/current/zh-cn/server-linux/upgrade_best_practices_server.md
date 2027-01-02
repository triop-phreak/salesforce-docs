---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47803ce6bea348fad860b93cee314199c1c19c7ed538d53597f7a67e86959524
title: 更新 Tableau Server 计算机的最佳做法
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f3a1905ec038ce888983e5981be254ee8a461591fbcec1cf28e095da0633077
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[跳转到主要内容](#main-content)

# 更新 Tableau Server 计算机的最佳做法

本主题提供在运行 Tableau Server 的计算机上执行次要版本升级或修补的步骤。

**重要信息：**任何主要版本的操作系统或 Linux 系统内核升级（例如：RHEL 7.x 至 RHEL 8.x）必须遵循蓝/绿指南。**不要直接在已经运行 Tableau Server 的计算机上进行主要版本升级。**即使您按照以下步骤操作，Tableau Server 在启动时也会处于不稳定状态。  
  
**在运行 Tableau Server 的计算机上直接执行主要作系统版本升级将导致您的 Tableau Server 安装不受支持。**  
  
有关蓝/绿升级的详细信息s，请参见[使用蓝/绿方法升级 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/server-upgrade-blue-green.htm)。

若要对运行 Tableau Server 的计算机的操作系统或 Linux 内核进行次要版本更新或修补，请执行以下操作：

1. 使用 TSM 停止 Tableau Server：
    
    在命令提示符下，键入： `tsm stop` 并等到所有服务完全停止。
2. 通过运行 `stop-administrative-services` 脚本来停止 TSM 管理服务，默认情况下为：
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/stop-administrative-services`
3. 按照 IT 团队或操作系统供应商的指示为群集中的所有节点修补操作系统。
4. 如果修补程序需要重新启动操作系统，请确保 Tableau Server 群集中的所有主机均已完成重新启动，然后再重新启动 Tableau Server。
5. 使用 TSM 启动 Tableau Server：
    
    在命令提示符下，键入： `tsm start` 并等到所有服务完全启动。