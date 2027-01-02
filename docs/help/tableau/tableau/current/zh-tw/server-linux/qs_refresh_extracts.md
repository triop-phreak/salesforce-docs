---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f426b1a95e05d52c3dd02973b74fc20aa1ff92900ac46654cbf026aac978f0aa
title: 快速開始：按排程重新整理資料擷取
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/qs_refresh_extracts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/qs_refresh_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95a929aaee648018c15f479e17ca7ec7f9551e844524f3e7a1190d0c327bbe89
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[跳至主要內容](#main-content)

# 快速開始：按排程重新整理資料擷取

對於連線到擷取的已發佈工作簿，您可以將伺服器設定為按重複性排程重新整理擷取，以便所有連線到這些擷取的工作簿始終顯示最新資料。

若要排程重新整理，您需要有管理員或資料所有者權限。

**附註：** 本主題適用於發佈到 Tableau Server 的擷取。對於 Tableau Cloud，重新整理擷取的方式取決於擷取連線到的基礎資料。有關詳情，請參閱[使資料保持最新](https://help.tableau.com/current/online/zh-tw/to_keep_data_fresh.htm)。

## 1 在伺服器上設定排程

登入到伺服器，轉到 \[排程\] 頁面，並按一下 **\[新建排程\]** 。

![排程的資料擷取重新整理清單。](/tableau/current/zh-tw/server-linux/zh-tw/Img/refresh_extracts1.png)

Tableau 提供了一些重新整理排程。您可以建立所需的其他排程。

## 2 啟用排程的擷取重新整理和失敗電子郵件

作為伺服器或網站管理員，您可以啟用排程以及擷取重新整理失敗時的電子郵件通知。

選取 \[設定\] ，然後轉到 \[常規\] 頁面。

- 在 \[電子郵件通知\] 下，選取 \[排程重新整理失敗時向資料來源和工作簿的所有者傳送電子郵件\] 。
- 在 \[內嵌認證\] 下，將兩個核取方塊都選中以允許發佈者嵌入認證和排程擷取重新整理。
    
    ![含電子郵件通知和嵌入憑證核取方塊的一般設定。](/tableau/current/zh-tw/server-linux/zh-tw/Img/refresh_extracts2.png)

## 3 發佈包含擷取的工作簿

在 Tableau Desktop 中，選取 **\[伺服器\]** \> **\[發佈工作簿\]** 。如果尚未登入到伺服器，請登入。在 **\[將工作簿發佈到 Tableau Server\]** 對話方塊中，按一下 **\[排程與驗證\]** 。在 **\[擷取排程\]** 下，從清單中選取排程。

![用於將工作簿發佈到 Tableau Server 的表單，其中包含設定重新整理排程的選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/refresh_extracts3.png)

如果原始資料需要驗證，則還需要選取您希望使用者如何存取該資料。

## 4 監視重新整理效能

可透過在 **\[狀態\]** 頁面上檢視 **\[擷取背景工作\]** 來監視排程工作。

![伺服器狀態項目清單，包括用於資料擷取的背景工作。](/tableau/current/zh-tw/server-linux/zh-tw/Img/refresh_extracts4.png)