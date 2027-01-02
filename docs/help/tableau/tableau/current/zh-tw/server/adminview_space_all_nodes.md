---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae6dad21df254aeb92db5da1eb0ece8a67a1e885889141583df8ffe8ba3200b4
title: 伺服器磁碟空間
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/adminview_space_all_nodes.md
canonical_url: https://help.tableau.com/current/server/zh-tw/adminview_space_all_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 614b6538c38c82bb4a3162fb5f1bf7ea3ea01d9079ccd409745d3e6da84ae2df
description: Use the Server Disk Space view to monitor disk space in use across Tableau Server nodes.
---
[跳至主要內容](#main-content)

# 伺服器磁碟空間

**附註：**只有伺服器管理員才能使用此檢視。要存取多站台部署上的伺服器檢視，請按一下站台功能表，並選取**管理所有站台**。有關如何巡覽到管理檢視的資訊，請參閱[管理檢視](https://help.tableau.com/current/server/zh-tw/adminview.htm) 。

使用 \[伺服器磁碟空間\] 檢視查看在執行 Tableau Server 的一個或多個電腦上使用的磁碟空間量，其中磁碟空間僅指安裝 Tableau Server 的分區。您也可以使用此檢視來識別磁碟空間使用情況的突然變化。

此檢視將磁碟空間使用量報告為十進位 GB 值。如果 Tableau Server 電腦的作業系統使用二進位 GB 報告該值,則數量可能會有所不同。

對於分散式安裝，此檢視顯示了關於叢集中的每台電腦的資訊。

![顯示最近的磁碟空間使用情況的長條圖，而折線圖顯示過去一個月五個不同伺服器的可用磁碟空間使用情況（以 GB 為單位）。](/tableau/current/zh-tw/server/zh-tw/Img/adminview_space_all_nodes.png)

\[伺服器磁碟空間\] 檢視包括兩個圖形：

- **最近磁碟空間使用量如何？**— 該圖形以千百萬位元組和百分比形式顯示了過去 30 天的磁碟空間使用量。磁碟空間僅指安裝 Tableau Server 的分區。
- **上個月的可用磁碟空間趨勢如何？**— 此圖形顯示了上個月磁碟空間使用量的變化。將指標停留在一條線上，以檢視此時刻確切的可用磁碟空間量。

當 Tableau Server 磁碟空間不足時，您可以刪除檔案來釋放空間。

有關詳情，請參閱[Tableau Server 節點上的磁碟空間使用情況疑難排解](https://help.tableau.com/current/server/zh-tw/trouble_disk_space.htm)

**提示：**您可以讓 Tableau Server 在可用磁碟空間低於指定閾值時通知您。有關詳情，請參閱[設定伺服器事件通知](https://help.tableau.com/current/server/zh-tw/email.htm)。