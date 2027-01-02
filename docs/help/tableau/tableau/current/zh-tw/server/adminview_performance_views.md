---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60041b0b5cce65dbf3b703987082dfd087406775119e7b80b3984d1ee2fa7de6
title: 檢視效能
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/adminview_performance_views.md
canonical_url: https://help.tableau.com/current/server/zh-tw/adminview_performance_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1233c54b9a3c34eacb3e089dc24b54c33c77d4b14c3e516e90ebbdce670d5ec7
description: Use the Performance of Views admin view to see view load times and concurrent session counts.
---
[跳至主要內容](#main-content)

# 檢視效能

**附註：**只有伺服器管理員才能使用此檢視。要存取多站台部署上的伺服器檢視，請按一下站台功能表，並選取**管理所有站台**。有關如何巡覽到管理檢視的資訊，請參閱[管理檢視](https://help.tableau.com/current/server/zh-tw/adminview.htm) 。

\[檢視性能\] 管理檢視顯示檢視載入所花費的時間，以及伺服器上一次執行的會話數。

**重要資訊：**若要從較舊版本的 Tableau Server 升級到版本 2025.1.x 或更高版本，請注意，檢視顯示的計算方式會導致載入時間似乎明顯增加。這並不反映檢視效能的實際變更，而是由於圖表的顯示方式發生變更所致。

![顯示過去一週檢視載入時間的時間序列圖表，說明會話計數的長條圖，描繪各個檢視的水平長條圖。](/tableau/current/zh-tw/server/zh-tw/Img/adminview_performance_of_views.png)

您可以將會話數中的峰值與緩慢載入時間中的峰值進行比較，確定一天中高使用者流量拖慢伺服器性能的時段。您也可以按載入時間查看單獨的檢視，瞭解哪些檢視的載入時間最長。有關如何優化伺服器的資訊，請參閱[針對使用者流量進行優化](https://help.tableau.com/current/server/zh-tw/perf_optimize_user_traffic.htm)。

某些檢視不管什麼時候查看都會花費很長時間載入。可以使用 \[載入時間統計資料\] 管理檢視來確定哪些工作簿需要優化。可以透過下面的一些簡單方式來優化工作簿：

- 在每個檢視中顯示較少的資訊。
- 分解檢視。
- 減少篩選器的數量。
- 使用擷取。