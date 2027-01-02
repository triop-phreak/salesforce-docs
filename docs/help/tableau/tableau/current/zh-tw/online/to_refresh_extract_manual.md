---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 83c426a5845f89f91f68fd5093ed9f648051749369ba1d2e38ed08d4fe78048a
title: 手動啟動重新整理工作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_refresh_extract_manual.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_refresh_extract_manual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c444ded7271659928365f622182868f368e55a04ef428d26c944c0270f447773
description: Manually start an extract refresh task on Tableau Cloud or Bridge.
---
[跳至主要內容](#main-content)

# 手動啟動重新整理工作

您可以直接在 Tableau Cloud 上重新整理使用大部分雲端資料提供者託管的資料的擷取。您可以從 Tableau Bridge 中為在該處設定的資料來源執行重新整理。

如果資料來源排程了重新整理，則執行手動重新整理不會影響排程。

## 在 Tableau Cloud 上執行重新整理

1. 登入到向其發佈資料來源的 Tableau Cloud 網站。
2. 在「資料來源」頁面中，選取要重新整理的資料來源旁邊的「更多動作」圖示 (…)，然後從功能表中選取「重新整理擷取」。
    
    ![](/tableau/current/zh-tw/online/zh-tw/Img/data_source_refresh_manual_221x707.png)
3. 在「 立即重新整理擷取」下，按一下「 累加式重新整理 」或 「完整重新整理」。
    
    ![](/tableau/current/zh-tw/online/zh-tw/Img/data_source_refresh_now_617x132.png)

累加式重新整理

此選項僅獲取新資料並將其附加到擷取中，從而縮短下載時間。

完整重新整理

此選項會從頭開始重建整個擷取，這可能需要更長的時間，並且對資料庫來說成本很高。

**附註：**對於已排程了重新整理的資料來源，網站管理員也可以透過 \[工作\] \> \[擷取重新整理\] 頁面上的 \[動作\] 功能表啟動重新整理。

## 在 Tableau Bridge 用戶端上執行重新整理

從 Windows 系統匣中開啟 Tableau Bridge，並為資料來源選取 \[立即執行\] 圖示 (![](/tableau/current/zh-tw/online/zh-tw/Img/to_sync_runnow_icon.png))。