---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 84db94dd4f47d7a04fdefe942cd581e85cb7f07585cbb8f262e1f9c0a6659ff4
title: Tableau 企业架构调查
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/blueprint/bp_enterprise_architecture.md
canonical_url: https://help.tableau.com/current/blueprint/zh-cn/bp_enterprise_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b6756ee619c2da1aa8055d49876e3cc1a44f65c6463cbdaae84a6037c248867
description: Blueprint survey to help IT identify platforms and applications that will connect to Tableau.
---
[跳转到主要内容](#main-content)

# Tableau 企业架构调查

> [!TIP]
> 
> 此内容是T ableau Blueprint 的一部分，这是一个成熟度框架，允许您放大并改进组织使用数据来推动影响的方式。若要开始您的旅程，请参加我们的[评估](https://www.tableau.com/zh-cn/learn/webinars/tableaus-blueprint-self-assessment)。

企业架构调查可帮助 IT 确定将连接到 Tableau 的平台和应用程序。在产品评估期间，很可能已经考虑了一些关于 Tableau 如何适应您的现有技术投资的问题。但在进行企业范围的部署之前，有益的做法是首先更加仔细地研究每个系统的拥有者，并协调好将 Tableau 完全集成到企业架构中所需的资源。即使当前已经完成部署，这项调查也可以帮助您找出短板或下一步可以集成的项目。更多信息，请参阅 [Tableau 部署](https://help.tableau.com/current/blueprint/zh-cn/bp_deployment.htm)。

为匹配的部署类型（Tableau Server、Tableau Cloud 或 CRM Analytics）收集有关企业架构的以下信息：

## Tableau Server

硬件

- 您将在何处部署 - 本地、公共云或托管？
- 您的企业标准版本/规格是什么？（核心、VM、RAM）
- 企业服务器使用哪种操作系统？

可用性

- Tableau Server 是否为关键技术，是否需要高可用性？
- 恢复时间目标 (RTO) 是多少？
- 恢复点目标 (RPO) 是多少？

安全性

- 采用了怎样的企业身份验证协议？（Active Directory、LDAP、SAML）
- 与 Tableau Server 相关的服务帐户的安全策略是什么？

网络

- 是否需要 SSL？
- 您的 http/https 网关端口策略是什么？
- 有端口限制吗？
- 是否允许从服务器访问 Internet？
- 用户是否会从外部访问服务器？

运营

- 您的企业软件管理工具是什么？（服务器、客户端、移动）
- 您的企业监控工具是什么？（SCOM、Splunk 等）
- 服务器需要多少个环境？（dev、UAT、prod）
- 备份/还原有哪些流程？

许可

- 许可证的类型是什么（基于角色的订阅、核心、嵌入式）？
- 您是要分发客户端软件密钥，还是利用基于登录的许可证管理方法来管理许可证密钥？
- 许可证资产如何分配？
- 如何购买额外的许可证？
- 是否有退款模型？

客户端软件

- 如何部署客户端软件 - Desktop、Prep Builder？
- 如何升级客户端软件 - Desktop、Prep Builder？

移动

- 哪些人是移动分析的受众，主要的用户场景是什么？
- 人们会在哪些地方需要数据？（办公室、现场、家庭办公室）
- 如果用户不在同一网络中，他们如何访问 Tableau Server？
- 用户是否需要在不连接互联网或内部网络的情况下脱机访问数据？
- 人们会使用公司的设备、个人设备 (BYOD)，还是同时使用这两类设备？
- 您支持哪些类型的移动设备（手机、平板电脑）？
- 您支持哪些移动操作系统？
- 数据有多敏感？

分析服务

- 您是否会整合外部服务（R Server、Python、MATLAB、WMS）？

自动化与可扩充性

- 有哪些自动化和定制要求？（需要 API）

数据

- 数据源包括哪些数据库技术（本地和云）？
- 将使用哪些基于文件的数据源？（网络文件夹访问）
- 数据库服务帐户、用户帐户有哪些安全策略？
- 您有怎样的数据安全分级体系？（秘密、保密、内部、公开等）
- 您是否有任何仅限于某个地理区域的数据？
- 是否需要遵守外部和/或政府法规？
- 是否有行级安全要求？

## Tableau Cloud

安全性

- 您的首选身份验证协议是哪种？（SAML、Google、TableauID）
- 您是否会使用云 SSO 提供程序（Azure AD、AD FS、OneLogin、PingOne、Okta、Salesforce）？
- 您如何执行用户和组配置？（Cloud SSO、REST API、手动）
- 服务帐户的安全策略是什么？（数据源、Tableau Bridge）

网络

- 数据源连接是否需要 SSL？（Tableau Cloud 默认使用 SSL）
- 您的 http/https 网关端口策略是什么？
- 有端口限制吗？
- 是否允许从内部服务器访问 Internet？

许可

- 您是要分发客户端软件密钥，还是利用基于登录的许可证管理方法来管理许可证密钥？
- 许可证资产如何分配？
- 如何购买额外的许可证？
- 有退款模式吗？

客户端软件

- 如何部署客户端软件 - Desktop、Prep Builder？（手动、静默、自助）
- 客户端软件将如何更新？（手动、静默、自助）
- Tableau Bridge 将如何部署和管理？（如果需要，建议采用集中式方法）

云应用程序集成

- 有哪些品牌宣传和定制要求？
- 有哪些 API 自动化要求？
- 您有哪些站点监控要求？（trust.tableau.com、站点状态管理视图、“在线管理见解”中的自定义报告）

移动

- 您的移动设备管理解决方案是什么？
- 哪些人是移动分析的受众，主要的用户场景是什么？
- 人们会在哪些地方需要数据？现场、家庭办公室，或者两者都有？
- 用户是否需要在不连接互联网或内部网络的情况下脱机访问数据？
- 人们会使用公司的设备、个人设备 (BYOD)，还是同时使用这两类设备？
- 您支持哪些类型的移动设备（手机、平板电脑）？
- 您支持哪些移动操作系统？

数据

- 要访问哪些云数据源？
- 要访问哪些本地数据源？（数据库、虚拟专用环境、应用程序、文件）
- 是否会使用 Tableau Bridge 将数据移至 Tableau Cloud？
- 数据库服务帐户、用户帐户有哪些安全策略？
- 是否会嵌入凭据？凭据是服务帐户还是数据管家帐户？
- 对于内部数据，您的组织需要什么样的数据安全措施、注意事项和/或公司政策？
- 是否需要遵守外部和/或政府法规？
- 您是否有任何需要存储在某个地理区域中的数据（销售地区、地理数据存储限制等）？
- 是否有行级安全要求？

## CRM Analytics

安全性

- 是否已将所有 CRM Analytics 用户添加到 Salesforce 组织？
- 您是否计划实施任何与 Salesforce 相关的安全功能，例如 SSO 或两个身份验证步骤？
- 您如何执行用户和组配置？（Cloud SSO、REST API、手动）
- 针对如何创建连接器和/或利用 ETL 工具处理本地数据，您有怎样的安全策略？

网络

- 数据源连接（连接器）是否需要任何特定的安全措施？
- 是否需要将任何 IP 地址添加到允许访问列表中？

许可

- 您将如何配置和激活许可证 (PSL)？
- 您是否有任何 CRM Analytics 社区专用的许可证？
- 如何购买额外的许可证？
- 您是否需要计划未来购买额外的数据行？
- 云应用程序集成
- 有哪些品牌宣传和定制要求？
- 有哪些 API 自动化要求？
- 您是否打算使用 Predictions API 对 Salesforce 之外的数据进行评分？
- 您的数据监控需求是什么（trust.salesforce.com、数据管理器下的作业、通知和警报、自定义仪表板）？

移动

- 您的移动设备管理解决方案是什么？
- 哪些人是移动分析的受众，主要的用户场景是什么？
- 人们会在哪些地方需要数据？现场、家庭办公室，或者两者都有？
- 用户是否需要在不连接互联网或内部网络的情况下脱机访问数据？
- 人们会使用公司的设备、个人设备 (BYOD)，还是同时使用这两类设备？
- 您支持哪些类型的移动设备（手机、平板电脑）？
- 您支持哪些移动操作系统？
- 有哪些品牌宣传和定制要求？
- 有哪些 API 自动化要求？
- 您是否打算使用 Predictions API 对 Salesforce 之外的数据进行评分？
- 您的数据监控需求是什么（trust.salesforce.com、数据管理器下的作业、通知和警报、自定义仪表板）？

数据

- 要访问哪些云数据源？
- 将访问哪些本地数据源以及如何访问（ETL 工具、API 等）？
- 您将采用哪些同步策略（增量或完全刷新、筛选器、单个或多个本地组织连接或实时连接器）？
- 数据库服务帐户和用户帐户有哪些安全策略？
- 有怎样的刷新率和编排要求？
- 连接器的凭据是服务帐户还是数据管家帐户？
- 您是否有任何快照要求（存储历史数据），预期的数量与提供的可用行数是多少？
- 您将如何规划数据量（数据集中的记录数）监测和清理？
- 对于内部数据，您的组织需要什么样的数据安全措施、注意事项和/或公司政策？
- 是否需要遵守外部和/或政府法规？
- 您是否有任何需要存储在某个地理区域中的数据（销售地区、地理数据存储限制等）？
- 是否有行级安全要求？