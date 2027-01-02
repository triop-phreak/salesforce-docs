---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82c3ce6293c4545e5f962e53aeb9095d6e8262b0983baa6af5efa617c85ed7df
title: Hyper 假脱机事件
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server/zh-cn/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be8feb6fbc27a621f2e6da413aa0242ccf106b0f18906df677856ea1439d2c07
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# Hyper 假脱机事件

当 Hyper 查询假脱机到磁盘时，_Hyper 假脱机_事件将被记录为警告。通常，当没有足够的可用内存并且 Tableau Server 数据引擎进程通过临时写入磁盘而转移到假脱机时，就会发生这种情况。[Tableau Server 数据引擎](https://help.tableau.com/current/server/zh-cn/data_engine2_intro.htm)主题在内存使用部分中对此进行了更详细的描述。

## 谁可以执行此操作

具有**服务器/环境管理**角色的Resource Monitoring Tool管理员或Resource Monitoring Tool用户。