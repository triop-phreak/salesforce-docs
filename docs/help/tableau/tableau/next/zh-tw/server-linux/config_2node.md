---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1ba2bcc2cbb4fc724a535cb65e84cfb333af9fb3ca07e72ea31d62293cff4cd
title: 在雙節點叢集上安裝 Tableau Server
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/config_2node.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/config_2node.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04e7427dd7c5b0889f7658140e15c20d6dbdcc424e0907653b48512845becd00
description: Install Tableau Server on a two-node cluster to spread work across machines for performance.
---
[跳至主要內容](#main-content)

# 在雙節點叢集上安裝 Tableau Server

在雙節點叢集上安裝 Tableau Server 時，您可以將伺服器處理序安裝在一個或兩個節點上。雙節點叢集可以改善 Tableau Server 的效能，因為工作會分配到多個機器上。

請注意下列關於雙節點叢集的事項：

- 雙節點叢集不提供容錯移轉或高可用性支援。
- 您無法在雙節點叢集上安裝一個以上的存放庫執行個體，並且存放庫必須位於初始節點上。

如果您需要容錯移轉或高可用性，或想要第二個存放庫執行個體，必須在至少三台電腦的叢集上安裝 Tableau Server。在包含至少三個節點的叢集中，您可以設定兩個提供叢集容錯移轉功能的存放庫執行個體。