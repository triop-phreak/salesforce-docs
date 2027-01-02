---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6709722a9fd0747cbf3d44f8fb3228db4e3861b7ff5793108e0623390966ffb6
title: 在 Tableau Pulse 中追蹤指標和管理追蹤者
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/pulse_manage_followers.md
canonical_url: https://help.tableau.com/current/online/zh-tw/pulse_manage_followers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 05a744ef614a4e1c8a22da83cd0fd3f00720966003ebe0cfdf6c5430c5e22aa1
description: How to add and remove followers for metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 在 Tableau Pulse 中追蹤指標和管理追蹤者

可以透過追蹤來確保瞭解 Tableau Pulse 指標。追蹤者是具體針對每個指標，而不是一個指標定義。如此一來，就可以追蹤局限於您的角色的指標，並且僅獲得相關的見解。每當篩選一個指標時，如果該特定篩選器對應的指標尚不存在，則會建立一個新的指標。追蹤者數量不會從之前查看的指標延續下來，因此需要專注於新的指標。有關建立指標的詳情，請參閱[建立指標](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#create-metrics)。

## 追蹤指標

1. 開啟要追蹤的指標。
2. 選取追蹤。也可以從指標卡中選取「更多動作」功能表 (...)，然後選擇「追蹤」。

會在 Tableau Pulse 首頁和摘要中看到此指標。有關設定摘要的詳情，請參閱[管理 Tableau Pulse 摘要](https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm#manage-digest)。

追蹤兩個或更多指標時，Tableau Pulse 會在摘要和 Tableau Pulse 首頁上提供見解摘要，幫助快速取得指標的最新更新。要顯示這些摘要，Tableau 管理員必須開啟見解摘要的站台設定。有關詳情，請參閱[啟用指標見解摘要](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#pulse-insight-summaries)。

## 取消追蹤指標

1. 開啟不想再追蹤的指標。
2. 選取正在追蹤。也可以從指標卡中選取「更多動作」功能表 (...)，然後選擇「取消追蹤」。

取消追蹤某個指標時，該指標將不再顯示在 Tableau Pulse 首頁或摘要中。若您作為使用者群組的一部分追蹤某個指標，則無法單獨取消追蹤該指標。必須從追蹤者清單中移除群組。有關詳情，請參閱[移除追蹤者](#remove)。

## 新增追蹤者

可以將其他使用者或群組新增為指標的追蹤者。

1. 開啟想要新增追蹤者的指標。
2. 選取追蹤者按鈕。
3. 在搜尋方塊中，輸入要新增的使用者或群組的名稱。
4. 選取新增。

若將使用者作為群組的一部分新增至指標中，那些使用者將無法單獨移除自己。若希望使用者能夠控制他們所追蹤的指標，請將他們新增為個人。

## 移除追蹤者

1. 開啟要從中移除追蹤者的指標。
2. 選取追蹤者按鈕。
3. 在追蹤者名稱旁邊，選取移除。

追蹤者從指標中移除時不會收到通知，因此移除追蹤者群組時要小心。如果群組中的使用者從 Tableau Pulse 接收的摘要超過他們想要的數量，他們可以關閉管道的摘要或透過調整其喜好設定來降低摘要頻率。使用者還可以關閉個別指標的通知。有關詳情，請參閱[管理 Tableau Pulse 摘要](https://help.tableau.com/current/online/zh-tw/pulse_explore_metrics.htm#manage-digest)和[為指標關閉通知](https://help.tableau.com/current/online/zh-tw/pulse_alerts.htm#turn-off)。