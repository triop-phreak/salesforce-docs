---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbae25014b3657940602c90548f0bda85b93d4fa84df69dd6d382a9d5dbecddb
title: 安裝和設定 Tableau Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/install_config_top.md
canonical_url: https://help.tableau.com/current/server/zh-tw/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8cb8d693ac0d616f9a839353dff1b19fe4c143c3790f761d7174f476be7402b8
description: Install and configure Tableau Server, including the initial node setup.
---
[跳至主要內容](#main-content)

# 安裝和設定 Tableau Server

此頁面底部引用的主題介紹安裝和設定 Tableau Server 的步驟。如果要安裝分散式部署（叢集），請使用本主題中的步驟安裝初始節點。然後，若要安裝其他節點，請參閱[分散式和高可用性 Tableau Server 安裝](https://help.tableau.com/current/server/zh-tw/distrib_ha.htm)。

執行安裝之後，您隨後必須透過啟動授權、註冊 Tableau Server 和設定包括驗證在內的各種設定來繼續進行設定。

## 您安裝或升級的版本為何？

從 Windows 版 Tableau Server 2019.4.0 開始，會使用新的安裝程式來安裝和升級 Tableau Server。若要安裝或升級**到**版本 2019.3.x 或更早版本，請參閱 2019.3 Server 指示說明。

## 其他安裝方法

您可以使用一些其他方法來安裝 Tableau Server。

- 如果要使用快速開始過程在非生產環境中安裝 Tableau Server，請參閱[快速啟動安裝](https://help.tableau.com/current/server/zh-tw/jumpstart.htm)。
- 此安裝部分中包括的主題介紹如何使用互動式安裝程式來安裝 Windows 版 Tableau Server。如果要使用命令列安裝 Tableau Server，請參閱[Tableau Server 的自動安裝](https://help.tableau.com/current/server/zh-tw/automated_install_windows.htm)。
- 如果在無 Internet 連線的環境中安裝 Tableau Server，請參閱[在斷開連線（無網路連線）的環境中安裝 Tableau Server](https://help.tableau.com/current/server/zh-tw/install_air_gapped.htm)。
- 您也可以將 Tableau Server 安裝到各種雲端平台上。請參閱[在公共雲端服務中自我裝載 Tableau Server](https://help.tableau.com/current/server/zh-tw/ts_tableau_server_cloud_overview.htm)。

## 驗證伺服器部署計劃

在致力於在組織中安裝新的 Tableau Server 部署之前，請務必仔細評估您的選項。對於大多數組織而言，與自我裝載 Tableau Server 相比，Tableau Cloud 可提供更可靠、效能更高且更具成本效益的分析解決方案。有關 Tableau Cloud 對組織之可行性的資訊，請查看此部落格文章：[我應將我的分析遷移到雲端嗎？](https://www.tableau.com/zh-tw/blog/should-i-move-my-analytics-cloud)

是否已經在執行 Tableau Server 並想要移轉到 Tableau Cloud？請參閱 [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)。

## 開始之前

若要安裝 Tableau Server，您的電腦必須滿足硬體需求。如果您的電腦滿足最低要求，但不滿足推薦的最低要求，您將收到資訊性訊息。在這種情況下，您的電腦硬體可以應對 Tableau 的試用安裝，但不足以用於生產環境。有關詳情，請參閱[安裝之前...](https://help.tableau.com/current/server/zh-tw/requ.htm)。

## 安裝步驟

以下步驟描述如何在單一電腦上安裝 Tableau Server。使用這些步驟在單一伺服器部署中安裝 Tableau Server。使用這些步驟在多節點 Tableau Server 部署中安裝初始節點。按順序執行步驟。

1. [安裝 TSM](https://help.tableau.com/current/server/zh-tw/setup.htm)
2. [啟用並註冊 Tableau Server](https://help.tableau.com/current/server/zh-tw/activate.htm)
3. [設定初始節點設定](https://help.tableau.com/current/server/zh-tw/config_general.htm)
4. [新增管理員帳戶](https://help.tableau.com/current/server/zh-tw/startup.htm)

## 此區段的其他文章