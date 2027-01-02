---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 091a18641b16b5ba214d19f7177394bcc6539bd62cbb5606098de8c7fc926261
title: 基於儀表板的自訂入口網站
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/portal_dashboard.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/portal_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6bf1b5ee19d67755b79c14e1f8a37f217e4b3fc256c860741e5f177285c739c6
description: Build a dashboard-based custom portal to create a branded content experience.
---
[跳至主要內容](#main-content)

# 基於儀表板的自訂入口網站

**附註：**本概觀的靈感來源於 Tableau Visionary Mark Jackson 的作品。有關相關過程的詳情，請[查閱 Mark 的部落格](http://ugamarkj.blogspot.sg/2013/12/customizing-tableau-server-experience.html)。

[標準 Tableau Cloud 或 Tableau Server 介面](https://help.tableau.com/current/pro/desktop/zh-tw/navigating.htm)對許多組織而言都很適合，但如果您想要建立帶有公司品牌的體驗，但沒有 API 開發人員技能，請考慮基於 Tableau 儀表板建立一個自訂入口網站。利用自訂入口網站，您可以特定部門或工作角色的相關內容進行組織，甚至能夠包含可說明使用者與資料更全面交互的訓練。隨著 Tableau 內容量的增長，自訂入口網站可將使用者直接引導到其所需的資料，同時使他們能夠立即存取相關的檢視和 Tableau Server 搜尋，從而能更輕鬆地進一步加以探索。

## 畫出入口網站設計草圖

從 Tableau 外部開始，在紙張或線框圖應用程式中畫出草圖。考慮組織的結構，以及適用於每組使用者的 Tableau 檢視數。您是否只需要直接指向內容的一層巡覽？或者，您是否可能需要先建立為單獨的使用者組或報告類型提供巡覽連結的主頁面，然後再建立包含相關儀表板和檢視的第二層頁面？

![圖表，說明醫務人員、設施及其關聯資料之間的相互關聯性。](/tableau/current/zh-tw/server-linux/zh-tw/Img/portal_sketch.png)

在獲得主要利益相干方和資料使用者的認可後，您即可進入下一階段。

## 收集徽標和巡覽元素的影像

在細化初始版面設計時開始考慮影像事宜，然後從美工圖案或授權品牌圖形庫中收集，或者在像 Photoshop 或 SnagIt 這樣的應用程式中從頭開始建立影像。如果打算建立常用圖表類型的巡覽縮圖，PowerPoint 也可能是一個很好的來源。

![健康集團入口網站標誌。](/tableau/current/zh-tw/server-linux/zh-tw/Img/portal_logo.png)

## 設定文字、影像和選定工作表在儀表板上的配置

建立一個包含入口網站儀表板的工作簿，使用[平鋪配置](https://help.tableau.com/current/pro/desktop/zh-tw/dashboards_organize_floatingandtiled.htm#Tiled_vs._Floating_Layouts)能夠以可預測性更強的方式實現元素在不同裝置上的定位和縮放。然後開始新增文字和影像物件，以及想要在入口網站最前面反白顯示的資料檢視的任何工作表。為了細化這些儀表板元素之間的間隔，請插入空白物件並調整其大小。有關詳情，請參閱[建立儀表板](https://help.tableau.com/current/pro/desktop/zh-tw/dashboards_create.htm#Add_objects)。

**提示：**對於顯示最受歡迎內容或最近建立內容的動態元素，請包括基於[自訂管理檢視](https://help.tableau.com/current/server/zh-tw/adminview_postgres.htm)的工作表。

## 將儀表板元素連結到內容

如果入口網站中有第二層巡覽，請使用[篩選器動作](https://help.tableau.com/current/pro/desktop/zh-tw/actions_filter.htm)從主要巡覽指向輔助儀表板。若要建立直接開啟資料檢視的連結，請以右鍵按一下影像物件並選取 \[設定 URL\] （在下面的範例中，每個帶色彩的箭頭和伴隨文字都是一個連結到檢視 URL 的影像。）您甚至可以指向包含預載入資料來源的空檢視，從而鼓勵使用者在 Web 製作工作區中建立新 Tableau 內容。

**提示：**若要新增文字物件超連結，請包括完整的 URL（例如 `http://www.tableau.com`）。

![顯示健康集團資料入口網站的網頁，提供探索地理資料和建立自訂檢視的功能。](/tableau/current/zh-tw/server-linux/zh-tw/Img/portal_final.png)

## 發佈、測試和細化入口網站

將工作簿發佈到伺服器，並將儀表板 URL 分發給使用者。如同資料分析本身一樣，入口網站設計是一個週期性的過程。現在，您的入口網站已公開發佈，請開始收集使用者回饋，以便能夠繼續改進體驗。

**提示：**最後一道工序是隱藏 Tableau 工具列，使入口網站具有自訂外觀。在儀表板 URL 末尾的問號後，新增 `:embed=y&amp;:toolbar=n`