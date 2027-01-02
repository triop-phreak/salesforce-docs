---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0ce6a5f71eac711f7880f77643d6488e2711dce6789e389bceef4fcb3f245ec
title: 许可概述
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/license_server_overview.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/license_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30d899f9a0f1ff73077d9265e8cf54ad60a6742aacac365bc4b05a67d1430295
description: Overview of Tableau Server licensing, activation, and deactivation.
---
[跳转到主要内容](#main-content)

# 许可概述

Tableau Server 部署中的一个重要管理角色是 Tableau 门户管理员。门户管理员管理 Tableau 部署的许可和关联密钥。作为门户管理员，您的第一步是在 [Tableau 客户门户](http://customer.tableausoftware.com/)上购买许可证。 购买许可证时，门户将返回对应的产品密钥。若要续订许可证，请访问 [Tableau 续订](https://www.tableau.com/zh-cn/support/renew)网页。

Tableau 有许多产品（Desktop、Server、Prep Builder 等）。每个 Tableau 产品都要求您使用在 Tableau 客户门户上购买和存储的产品密钥更新 Tableau 软件来激活许可证。作为负责激活 Tableau 许可证的管理员，了解许可证和密钥之间的关系非常重要。请参见[了解许可证模式和产品密钥](https://help.tableau.com/current/server-linux/zh-cn/license_product_keys.htm)。

## 激活

激活是将 Tableau 产品密钥上载并保存到 Tableau Server 的过程。此操作通过 Tableau 服务管理器 (TSM) 完成。TSM 是一种对本地操作系统和文件系统进行更改的工具，因此需要本地计算机的管理访问权限。TSM 管理员需要与 Tableau Server 管理员不同的权限和访问权限，后者是 Tableau Server 任务的日常操作（例如添加用户、站点；管理项目和权限等）的管理角色。有关各种 Tableau Server 管理角色的详细信息，请参见[管理角色](https://help.tableau.com/current/server-linux/zh-cn/admin.htm#Admin)。

以下主题介绍如何连接到 TSM：

- [登录到 Tableau 服务管理器 Web UI](https://help.tableau.com/current/server-linux/zh-cn/sign_in_tsm.htm)
- [tsm 命令行参考](https://help.tableau.com/current/server-linux/zh-cn/tsm.htm)

### 联机激活

如果您的 Tableau Server 安装能够与 Internet 通信，我们建议您使用默认的联机激活方法。

- 若要了解如何在安装过程中进行激活，请参见[激活并注册 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/activate.htm)。
- 若要了解如何在刷新订阅后激活产品密钥，请参见[刷新产品密钥的过期日期和属性](https://help.tableau.com/current/server-linux/zh-cn/license_refresh.htm)。
- 若要了解如何在添加购买的新功能或用户许可证后激活产品密钥，请参见[将容量添加到 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/capacity_add.htm)。

### 脱机激活

如果 Tableau Server 在脱机环境中运行，无法访问 Internet 上的 Tableau 许可证服务器，则必须根据 Tableau 脱机激活过程激活许可证：

- 若要了解如何脱机激活，请参见[脱机激活 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/activate_off.htm)。
- 若要了解如何停用您使用脱机激活激活的产品密钥，请参见[脱机停用 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/deactivate_off.htm)。

### 激活丢失

某些情况下，在激活许可证后，许可证激活可能会出现故障。这些故障可能由于与本地进程的连接失败而发生，或者在 VM 或硬件配置发生更改时发生。例如，代理更改、端口阻塞、网络更改或更改计算机硬件可能会导致许可激活出现故障。如果 Tableau Server 无法验证许可证，则操作可能会中断，服务器将处于“未许可”状态。

若要查看产品密钥和 Tableau Server 许可证状态，请运行 `tsm licenses list` 和 `tsm status -v`。

根据未经验证的产品密钥，Tableau Server 可能会处于降级状态，直至产品密钥处于有效状态。请参见[许可疑难解答](https://help.tableau.com/current/server-linux/zh-cn/unlicensed.htm)。

### 停用

您可以在最多三个环境中激活同一 Tableau Server 产品密钥。这样，您将能够（例如，在沙盒或 QA 环境中）测试 Tableau Server，并在生产中使用 Tableau。若要最大程度地利用激活，您应在从计算机中移除 Tableau Server 或关闭 VM 时停用产品密钥，除非您将在同一台计算机上重新安装 Tableau。这样做可让您在不同的计算机上使用激活。举例来说，如果将 Tableau Server 从一台计算机转移到另一台计算机，请停用产品密钥，然后从原始计算机中移除 Tableau。在新计算机上安装 Tableau 时，可以在该计算机上激活密钥，而不会产生冲突。如果要移除 Tableau Server 以在同一台计算机上重新安装它，则无需停用密钥。Tableau 将在重新安装时使用密钥，除非使用“-l”选项执行了 obliterate 命令

请参见[停用产品密钥](https://help.tableau.com/current/server-linux/zh-cn/license_deactivate.htm)。

### Tableau Server 许可和虚拟机 (VM)

如果在 VM 上（本地或云）上运行 Tableau Server，请注意与许可相关的复杂情况。如果只是在 VM 上升级 Tableau Server，则无需执行与许可相关的任何额外操作。如果计划克隆 VM 以创建要升级的新的生产环境或测试环境，则需要在克隆之前停用任何 Tableau Server 许可证。如果不执行此操作，新的 VM 环境最终可能会获得不受信任的许可证，并且任何升级或启动 Tableau Server 的尝试都将失败。尝试在新 VM 上激活产品密钥时，您最终也可能达到许可证的最大激活次数。

为了避免在 VM 上出现许可问题，请先停用所有 Tableau 许可证，然后再克隆 VM 或允许永久关闭 VM。

## 基于登录名的许可证管理

基于登录名的许可证管理可帮助您在 Tableau Server 和 Tableau Cloud 上为具有 Creator 角色的用户管理许可。具有 Explorer 或 Viewer（查看者）角色的用户无法使用此功能。如果将基于角色的订阅与 Tableau Server 或 Tableau Cloud 结合使用，您可以使用基于登录名的许可证管理来简化许可证管理，从而不再需要单独的 Tableau Desktop 和 Tableau Prep Builder 产品密钥。您只需管理本地 Tableau Server 的一个或多个产品密钥，或者，对于 Tableau Cloud，您根本无需管理任何产品密钥。

请参见[基于登录名的许可证管理](https://help.tableau.com/current/server-linux/zh-cn/license_lblm.htm)。

## 添加用户

访问 Tableau Server 上的资源的每个用户都必须获得许可。

- 若要了解用户角色和许可，请参见[了解许可证模式和产品密钥](https://help.tableau.com/current/server-linux/zh-cn/license_product_keys.htm)。
- 若要了解如何添加用户，请参见[将用户添加到 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/users_add.htm)。
- 若要了解如何在添加购买的新用户许可证后激活产品密钥，请参见[将容量添加到 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/capacity_add.htm)。