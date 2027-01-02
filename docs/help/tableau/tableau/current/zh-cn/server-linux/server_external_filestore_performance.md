---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3dce4ca6ba29ee1c18bc91d91fdec2c21208cb6409708930c98f221bfaad7c7
title: 外部文件存储的性能注意事项
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_external_filestore_performance.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_external_filestore_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b3c4e4e494243851219e2ae35891672729ba2947afec4f119ba798018e399db
description: Understand performance considerations for External File Store on Tableau Server.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 外部文件存储的性能注意事项

本主题列出了在拥有外部文件存储时必须考虑的因素，以确保具有最佳性能。

在文件存储是在 Tableau Server 外部配置的这种情况下，您将在网络共享上存储数据提取。这意味着 Tableau Server 将通过网络访问此数据。为了确保最佳性能，我们建议：

- 使用企业级存储系统确保可靠性和高数据访问性能。
- 存储系统支持足够的读取 IOPS：
    - 使用固态驱动器。如果使用旋转型磁盘是唯一选项，请使用最快和尽可能多的旋转型磁盘。
- 网络基础结构支持以下各项：
    
    - 至少 10 GB 以太网，用于支持 Tableau Server 和存储系统之间的高速数据传输。
    - Tableau Server 和存储系统之间的存储延迟不超过 10 毫秒。
    
    上面的建议是根据 Tableau 团队所做的测试提出的。您的要求和性能可能会有所不同。我们强烈建议您创建自己的基准，以评估性能并确定资源要求。
    
    创建基准时，将Tableau Server 的整体性能（包含工作簿加载时间）视为关键指标之一。这与此配置特别相关，因为外部文件存储主要影响基于数据提取的工作簿。
    
    您可以使用 [Tabjolt](https://github.com/tableau/tabjolt) 来完成基准。

## 谁可以执行此操作

Tableau Server 管理员监视 Tableau Server 性能。但是，有一些网络、硬件和存储注意事项可能需要访问权限才能对这些资源进行配置更改。如果您无法访问这些资源，也可以选择与网络管理员合作进行任何更改。