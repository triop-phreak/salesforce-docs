---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4cb9560e5eb0547a10bfb196ef999f88ba9645ce7aa0e4620451f68fac68f761
title: 空間使用情況統計資料
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server/adminview_space.md
canonical_url: https://help.tableau.com/v0.0/server/zh-tw/adminview_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 062776a2a1dcb7e248a77042847b00e50d526037e8cba2c33e5abce08e6e5d98
description: Use the Stats for Space Usage view to identify which content uses the most disk space by user and project.
---
[跳至主要內容](#main-content)

# 空間使用情況統計資料

「空間使用情況統計資料」檢視可以幫助您確定哪些 Tableau 內容在伺服器上使用的磁碟空間最多。磁碟空間使用情況按使用者、專案和 Tableau 內容（工作簿、資料來源、流程輸出或虛擬連線）的大小顯示，並向下四捨五入至最接近的數字。

請注意，虛擬連線需要 資料管理。有關詳情，請參閱[關於 資料管理](https://help.tableau.com/v0.0/server/zh-tw/dm_overview.htm)。

要開啟此檢視，請按一下左側巡覽中的站台狀態，然後在儀表板下，按一下空間使用情況統計資料。

![管理檢視中的長條圖顯示站台空間利用率，依使用者、專案、工作簿和資料來源分類。](/tableau/next/zh-tw/server/zh-tw/Img/adminview_space.png)

根據使用的空間量，使用「最小大小」篩選器來控制顯示哪些 Tableau 內容。

三個橫條圖為您提供有關 Tableau Server 上的空間使用情況的資訊：

- 哪些使用者使用的空間最多 - 這會顯示其擁有的資料來源和工作簿使用最多空間的使用者。按一下使用者名以篩選該使用者接下來的兩個圖形。按一下使用者的資料來源條形或工作簿條形以針對該使用者篩選該物件類型接下來的兩個圖形。按一下所選使用者或條形以清除選取。
- 哪些專案使用的空間最多 - 這會顯示其具有的資料來源和工作簿使用最多空間的專案。若在「哪些使用者使用的空間最多」圖表中選取使用者或物件類型，則會顯示特定於所選內容的資訊。
- 哪些工作簿、資料來源、流程和虛擬連線使用的空間最多\- 這會顯示哪些 Tableau 內容使用的空間最多。條形將根據自上次重新整理以來的時間長度進行顏色編碼。

將游標移到任何條形上可顯示使用情況詳細資料：

![按站台組織使用者，管理檢視中的條形圖顯示了各自的空間利用率。](/tableau/next/zh-tw/server/zh-tw/Img/adminview_space_usage02.png)

按一下某個條形將其選定，並根據該選取更新檢視的其他區域。