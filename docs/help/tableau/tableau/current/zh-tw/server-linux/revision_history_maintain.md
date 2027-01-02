---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d64d068c52c8788efa3b8a01d35656ce734f55b0fdf5b27c04145f86c079ca72
title: 允許使用者儲存修訂歷史記錄
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/revision_history_maintain.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/revision_history_maintain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7429adc2c7cbb28bf4908928cdaa2ccdb40111ed1f3195d3c2754b205544695
description: Allow users to save revision history and configure the number of revisions.
---
[跳至主要內容](#main-content)

# 允許使用者儲存修訂歷史記錄

修訂歷史記錄使您的使用者能夠查看工作簿和資料來源（內容資源）在一段時間內的變化情況。每次有人儲存（發佈）內容資源時，Tableau Server 會建立新版本，該版本將成為當前版本。它使上一個版本成為修訂歷史記錄清單中的最近修訂。修訂歷史記錄使您能在知道有舊版本可用的情況下放心地體驗其內容。

## 說明

- 此資訊適用於 Tableau Server，供想要允許發佈者使用修訂的伺服器管理員使用。
- 在 Tableau Cloud 上，工作簿和資料來源修訂歷程記錄會在所有網站上啟用。使用者可儲存最多 10 條修訂。
- 有關處理內容修訂本身的資訊，包括潛在問題，請參閱 Tableau 說明的 \[使用者/分析人員\] 部分中的[處理內容修訂](https://help.tableau.com/current/pro/desktop/zh-tw/qs_revision_history.htm "在新瀏覽器索引標籤中開啟連結的主題。")。

## 使用者處理修訂歷史記錄所需的使用權限

若要存取修訂歷史記錄，使用者必須具有 \[Creator\] 或 \[Explorer（可發佈）\] 網站角色，另外還要具有下列使用權限，具體情況視內容類別型而定：

- 專案：檢視和儲存
- 專案中的工作簿：查看、儲存以及下載工作簿/另存為
- 專案中的流程：查看、儲存以及下載流程/發佈為
- 項目中的資料來源：檢視、儲存和下載資料來源

如果是專案中的虛擬連線，則必須具有 Creator 站台角色以及檢視和覆寫權限。（虛擬連線需要資料管理。有關詳細資訊，請參閱[關於 資料管理](https://help.tableau.com/current/server-linux/zh-tw/dm_overview.htm)。)

## 啟用修訂歷史記錄並設定允許的修訂數目

預設情況下修訂歷史記錄在網站層級設定，並處於啟用狀態，並且每個內容資源的修訂數目限制為 25。

1. 以伺服器管理員身分登入到網站，然後按一下 \[設定\] 。
2. 在 \[修訂歷史記錄\] 下，選取 \[儲存修訂歷史記錄\] ，然後輸入要為每個內容資源允許的最大修訂數目。
3. 按一下 \[Save\] （儲存）。

當您減小修訂數目時，會儲存最近的修訂。例如，如果將限制設定為 15，則會儲存 15 個最新版本的工作簿或資料來源。

**附註：** 在伺服器上執行後臺清理過程之前，內容資源的修訂歷史記錄清單可能不會顯示對限制所做的變更。

## 清除所有修訂

伺服器管理員可以從網站刪除已發佈工作簿和資料來源所有以前的修訂。系統會始終保留每個已發佈工作簿和資料來源的最近版本。

1. 以伺服器管理員身分登入到網站，然後按一下 \[設定\] 。
2. 在 \[修訂歷史記錄\] 下面，按一下 \[清除修訂歷史記錄\] 。
3. 按一下 \[Save\] （儲存）。

## 預覽和復原工作簿的安全性

當使用者針對工作簿修訂選取 \[還原\] 或 \[預覽\] 時，會在使用者的瀏覽器和伺服器之間交換使用者密碼。Tableau Server使用公開金鑰/私密金鑰加密來加密這些密碼。若要確保這些公開金鑰由 Tableau Server 提供，您必須將伺服器設定為使用 SSL (https)。有關詳情，請參閱[SSL（安全通訊端層）](https://help.tableau.com/current/server-linux/zh-tw/ssl.htm)。

## 另請參閱

Tableau 說明的 \[使用者/分析人員\] 部分中的[潛在修訂歷史記錄問題](https://help.tableau.com/current/pro/desktop/zh-tw/qs_revision_history.htm#more-notes)。