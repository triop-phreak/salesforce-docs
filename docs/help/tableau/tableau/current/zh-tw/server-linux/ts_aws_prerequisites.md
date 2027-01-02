---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3e931d52ebfc8b3c51777c4e01707c432144d3ccfeb1c9e145529ae3f170686
title: 開始之前需要的內容：
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59619b301ee701b0070f3abef7ac66414a73817d373966136489c59a9ac2c2af
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 開始之前需要的內容：

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的[部署](https://help.tableau.com/current/server-linux/zh-tw/install.htm) 部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

在 AWS 上部署 Tableau Server 之前，您必須具有以下內容：

- AWS 帳戶。
- Amazon EC2 金鑰對。
    
    有關詳情，請參閱 AWS 網站上《_適用於 Linux 執行個體的 Amazon EC2 使用者指南_》中的 [Amazon EC2 金鑰對](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html)。
- Tableau Server 授權。
    
    - 對於獨立 Tableau Server 部署，您必須[聯絡銷售人員](https://www.tableau.com/zh-tw/about/contact#contact_sales)以獲取產品金鑰。
    - 對於基於叢集的部署，您需要以使用者為基礎的的授權（其涵蓋 Tableau Server 的所有授權使用者）、核心授權（至少 16 個核心）或 Tableau Server 訂閱授權。若要獲得產品金鑰，請[聯絡銷售人員](https://www.tableau.com/zh-tw/about/contact#contact_sales)。
    
    有關 Tableau Server 授權選項的詳情，請參閱[授權概觀](https://help.tableau.com/current/server-linux/zh-tw/license_server_overview.htm)。
- （可選）由 Amazon Route 53 管理的網域。
- （可選）在您要部署 Tableau Server 的區域中由 AWS 憑證管理器管理的 SSL certificate 。
- Amazon EC2 執行個體上的儲存體（推薦使用通用的 SSD (gp2)）。
- （可選）如果您不使用 ELB 或 Amazon Route53，則為彈性 IP 位址。