---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b87481c380c35583e4feb9153ad69b226101efc617d658876abaad482152beba
title: 執行動作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/actions_running.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/actions_running.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca383cca8c82d905dff36bcdc7d6042c75388f2c49de1b43d58909efdd352ee4
description: Choose how users trigger actions in Tableau using Hover, Select, or Menu interaction methods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 執行動作

根據動作的建立方式，可使用以下三種方法之一執行動作：

- 暫留 — 透過將游標放置在檢視的標記上執行動作。此選項適合在儀表板中反白顯示和篩選動作。
- 選取 — 透過按一下檢視中的標記執行動作。此選項適合所有類型的動作。
- 功能表 — 在 Tableau Desktop 上，以右鍵按一下（在 Mac 上，Control+按一下）檢視中選定的標記，然後在內容功能表中選取一個選項。在 Tableau Server 或 Tableau Cloud 上，以左鍵按一下（在 Mac 上按一下）檢視中選定的標記，以查看內容功能表。此選項適合篩選和 URL 動作。

<table class="TableStyle-Basic-NoBorder" style="text-align: left;border-top: none;border-bottom: none;border-left: none;border-right: none;mc-table-style: url('Resources/TableStyles/Basic-NoBorder.css');" cellspacing="0"><colgroup><col title="1" style="width: 26;" class="Column-Column1"><col title="2" style="width: 26;" class="Column-Column1"><col title="3" style="width: 49;" class="Column-Column1"></colgroup><tbody style="vertical-align: top;"><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><span class="uicontrol">暫留</span></td><td class="BodyE-Column1-Body1"><span class="uicontrol">選取</span></td><td class="BodyD-Column1-Body1"><span class="uicontrol">功能表</span></td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/actions2.png" style="text-align: center;" alt="具有兩個叢集的散點圖。"></td><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/actions4.png" style="text-align: center;" alt="具有兩個叢集並選取一個標記遊標的散點圖。"></td><td class="BodyA-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/actions1.png" style="text-align: center;" alt="包含產品名稱、運輸模式、利潤和品質的工具提示。"></td></tr></tbody></table>

連結不是對每個工作表和標記都始終可見。因為連結對應到資料來源中的特定欄位，所以連結只在使用這些對應欄位的工作表中才可見。例如，如果新增了同時使用 \[Latitude\] 和 \[Longitude\] 作為連結參數的超連結，則該連結只在檢視中使用 \[Latitude\] 和 \[Longitude\] 的工作表中才可見。另外，連結只在包含相關值的標記和標題中才可用。