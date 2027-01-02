---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3411dda643501f35aa77613eaff58d44d095b0beb2280e1eea009f5b2c60a9b
title: Tableau 维护
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/blueprint/bp_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/zh-cn/bp_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62a781049c2b9338adb59bc639a82eb28b4a9b8e662be6c052c9a2c0abf2d1b8
description: Blueprint overview of regular maintenance activities that keep a Tableau deployment running smoothly.
---
[跳转到主要内容](#main-content)

# Tableau 维护

> [!TIP]
> 
> 此内容是T ableau Blueprint 的一部分，这是一个成熟度框架，允许您放大并改进组织使用数据来推动影响的方式。若要开始您的旅程，请参加我们的[评估](https://www.tableau.com/zh-cn/learn/webinars/tableaus-blueprint-self-assessment)。

随着分析在整个组织得到越来越广泛的使用，Tableau 将成为数据驱动型业务决策过程中的关键工具。定期开展维护活动可确保您部署的 Tableau 始终以最佳状态运行。很多维护方面的决策都需要通过监视数据来推动。

对于 Tableau Server，您需要实施一些变更管理流程，以便为分析技术的更广泛使用提供支持，具体包括性能调整、负载测试和容量规划。对于 Tableau Server 和 Tableau Cloud，则需要规划并执行升级，同时还要进行沟通、开展培训并制定支持计划，以便顺利改用新版 Tableau。

## Tableau Server

Tableau Server 管理员将负责检查 Server 的状态、分析和监视 Server 活动、管理计划的任务，以及开展其他维护活动。下表列出了 Tableau Server 的各项维护活动：

<table class="table--plain"><thead><tr><th><p>任务</p></th><th><p>描述</p></th><th><p>使用的工具</p></th><th><p>频率</p></th></tr></thead><tbody><tr><td><p>Active Directory 同步</p></td><td><p>同步 Active Directory 组</p></td><td><p>Tableau Server 设置</p></td><td><p>每天</p></td></tr><tr><td><p>备份生产环境</p></td><td><p>在 Tableau Server 群集外部的位置创建内容和设置的副本；保留时间为七天</p></td><td><p>TSM CLI</p></td><td><p>每天</p></td></tr><tr><td><p>将生产还原到测试环境</p></td><td><p>将测试环境设置为与生产环境的当前状态相同</p></td><td><p>TSM CLI</p></td><td><p>负载测试前，测试升级或参与测试计划</p></td></tr><tr><td><p>数据库维护/</p><p>日志文件清理</p></td><td><p>从 Tableau Server PostgreSQL 数据库中的表 http_requests 中删除并归档 Tableau Server 日志文件、临时文件和行</p></td><td><p>TSM CLI</p></td><td><p>每月</p><p>&nbsp;</p></td></tr><tr><td><p>负载测试/<br>容量规划</p></td><td><p>结合您的环境、数据、工作负载和使用特征了解 Tableau Server 的容量</p></td><td><p>TabJolt（仅限 Windows）</p></td><td><p>每季度</p></td></tr><tr><td><p>资源管理</p></td><td><p>归档过去 180 天内无人访问的陈旧内容</p></td><td><p>管理视图</p></td><td><p>每年两次到四次，升级前进行</p></td></tr><tr><td><p>升级</p></td><td><p>用于评估新版本并计划/执行升级的流程</p></td><td><p>TSM CLI</p></td><td><p>支持者和项目团队同意的节奏</p></td></tr></tbody></table>

## Tableau Cloud

Tableau Cloud 的优势之一在于它是一款 SaaS（软件即服务）分析平台，因此由 Tableau 进行维护。所以，您只需要完成一些最基本的维护活动：

<table class="table--plain"><colgroup><col style="width: 135px;"><col style="width: 460px;"><col style="width: 83px;"><col></colgroup><thead><tr><th><p>任务</p></th><th><p>描述</p></th><th><p>使用的工具</p></th><th><p>频率</p></th></tr></thead><tbody><tr><td><p>陈旧内容管理</p></td><td><p>归档过去 180 天内无人访问的陈旧内容</p></td><td><p>管理视图</p></td><td><p>每年两次到四次</p></td></tr><tr><td><p>客户端升级</p></td><td><p>用于评估新版本并规划/执行客户端升级的流程</p></td><td><p>客户端测试</p></td><td><p>按照版本发布时间表进行</p></td></tr></tbody></table>

## 此部分中的其他文章