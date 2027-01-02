---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60a8d02f3cd6f641a9a3607165a04415113534be9d763b2da27de784c6ae224f
title: 流程執行的效能
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview_performance_flows.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview_performance_flows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e5771ae9c741aaaaed6ca1b564cc3d5da916a885f755373e472bccdae89eeace
description: Use the Performance of Flow Runs view to see run history and scheduling for all flows on a site.
---
[跳至主要內容](#main-content)

# 流程執行的效能

使用此檢視可查看網站上所有流程的效能歷程記錄。您可以依據流程名稱、輸出步驟名稱、流程擁有者、執行類型（排程和臨機操作），以及流程執行開始的時間來篩選。有關可用於流程的其他管理檢視的資訊，請參閱[監視流程健康情況和效能](https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_monitor_flow.htm)。

![顯示隨時間變化的串流效能的管理檢視。圖表上的每個點對應一個具體流程執行，顯示流程名稱、匯出步驟、流程擁有者、執行類型以及開始和結束時間。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_conductor_admin_views_flow_performance.png)

以下是一些您可以使用此檢視回答的問題：

- **目前排定了哪些流程工作？**– 若要執行這項動作，請使用 \[開始時間\] 篩選器，並選取您要查看的時間範圍。例如，若要查看在接下來的 3 小時內排程的流程工作，請選取 **\[小時\]** -> **\[下一步\]** -> ，並輸入 **3**。
- **流程工作的持續時間是多久？**\- 若要回答此問題，請按一下檢視中的標記，您應該會看到包括工作工期的詳細資料。

**多少流程是臨時執行，而多少流程是排定執行？**\- 若要回答此問題，請使用**執行類型**篩選器並選取**臨機操作**或**已排定**。

**附註**：此版本中沒有這個功能並且將不會實際篩選資料。

除了上述問題之外，以下是一些您可能會收集的見解範例：

- 最常執行的流程有最多的標記。
- 若要查看目前同時執行的流量數目，請將滑鼠懸停在顯示 **\[進行中\]** 或 **\[擱置並選取\]** **\[僅保留\]** 的標記上方，以篩選所有目前正在執行的流程執行。
- 若要查看特定時間範圍內同時執行的流程數量，請選取 **\[開始時間\]** 篩選的範圍。例如，您可以選取 **\[接下來三小時\]**，以查看在接下來三小時內執行的流程。