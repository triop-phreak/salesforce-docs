---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a43822b886d2c353b90cff9010184703b597c105b7b8d0d2b742ef7fda673485
title: Tableau 使用者參與和採用的衡量
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_measure_user_engagement.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_measure_user_engagement.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca906be9cc8a51f008fb8e6b60e7305ceafd55be97013dc613a31cff3ce362e5
description: Blueprint guidance on measuring user engagement and adoption to keep content discoverable and relevant.
---
[跳至主要內容](#main-content)

# Tableau 使用者參與和採用的衡量

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

由於 Tableau 已在組織中廣泛部署到所有技能程度的使用者，因此管理員需要確保正在建立和使用的內容可供探索、最新而且與您的受眾有關。為此，管理員應衡量使用者的參與和採用。

衡量有助於您進行大規模執行和發展的部署。這有助於您瞭解使用者的行為，包括建立和使用內容和品質的使用者行為，所發行的儀表板和資料來源的相關性，以及使用認證與沙箱內容的行為。如果並未取用內容，則可以識別內容，並採取適當的後續步驟來加以達成或刪除。

最佳做法建議：

將 Tableau 使用者參與度和採用資料的測量與 [Tableau 監視](https://help.tableau.com/current/blueprint/zh-tw/bp_monitoring.htm)資料結合，透過將這些見解帶入[內部 Tableau 活動](https://help.tableau.com/current/blueprint/zh-tw/bp_internal_tableau_activities.htm)（例如管理員、使用者和推動者群組會議）來樹立新的行為榜樣，並加速實現您變得更具有資料驅動性的目標。

例如，若您發現已發行資料來源數量有限，而且這些資料來源都沒有得到認證，則您就可以在下次的使用者群組會議上新增關於識別使用案例、按目標對象規模優先發行，以及使用組織的最佳做法檢查表，培養新的資料策劃技能。

瞭解資料來源與工作簿內容、使用者以及系統效能、可擴展性和大小之間的關係是瞭解目前使用情況和未來成長的可靠方法。Tableau Server 管理員和 Tableau 站台管理員/專案負責人或 Tableau Cloud 站台管理員和專案負責人之間需公開溝通，才能為平台上的新使用者和使用案例做好規劃。試想：

- 使用者的團隊或群組擁有一組已知的資料來源，可以辨識這些資料來源並準備為已發佈資料來源或嵌入到工作簿中。
- 已發佈資料來源以及嵌入式資料來源用於填入儀表板。
- 儀表板有特定的受眾或應檢視這些儀表板的使用者群組。
- 針對 Tableau Server 來說，使用者參與度會促進伺服器可擴充性和調整大小的決策來定義硬體需求，這些需求會與預算規劃和採購要求相符。由於 Tableau Cloud 是託管分析解決方案，因此擴充作業是由 Tableau 管理。

![圖表說明資料來源、儀表板、使用者存取和伺服器大小之間的關係。](/tableau/current/zh-tw/blueprint/zh-tw/Img/bp_measure_user_engagement_691x194.png)

## 此區段的其他文章