---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c964c32a59ca3bdf11f78a50daf0f9719ef4008b2e115b1fe7613e879d52b57a
title: 教學課程：開始使用 Tableau Desktop
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/guides/get-started-tutorial/get-started-tutorial-home.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-home.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff4fc7f0ebf71003650b6e9e25ce1a99786898dfdf13bfb9cb455fb4b3a09250
description: Overview of the Get Started with Tableau Desktop tutorial and its story.
---
[跳至主要內容](#main-content)

# 教學課程：開始使用 Tableau Desktop

##### 瞭解如何連線到資料、建立資料視覺效果、示範您的發現以及與其他人共用您的見解。

本教學課程將引導您瞭解 Tableau Desktop 的各項特性與功能。在學習本教學課程的過程中，您將在 Tableau 工作簿中建立多個視覺效果。您將採取的步驟以及工作將使用的工作簿基於在一家大型零售連鎖店總部工作的員工的故事。隨著您逐步提出關於您的公司及其業績的問題，故事隨之展開。

您將瞭解如何連線到 Tableau Desktop 中的資料；組建、呈現和共用某些有用的檢視；以及在操作過程中應用關鍵功能。完成這些步驟預計需要一到三個小時的時間。

## 背景故事...

假設您是一家大型零售連鎖店的員工。您的經理剛剛拿到季度銷售額報表，並且注意到，某些產品的銷售額似乎比其他產品更好，某些地區的利潤沒有她預期的那樣好。您的老闆對帳面利潤感興趣：您要負責檢視總銷售額和利潤，看看是否能找出對銷售額和利潤造成影響的因素。

她還要求您確定需要改進的領域，並將您的發現提供給團隊。團隊可以瀏覽您的結果並採取行動，以提高公司產品線的銷售額和盈利能力。

您將使用 Tableau Desktop 組建一個簡單的產品資料檢視，按地區建立產品銷售額和利潤的地圖，組建包含您的發現的儀表板，然後建立要呈現的故事。然後，您將在 Web 上分享您的發現，以便遠端團隊成員能夠檢視。

展開 **\[瞭解更多資訊\]** 部分可檢視背景和範例。嘗試一下：

深入瞭解：連線到資料

第一次請使用\[範例 - 超級市場\]資料來源。（我們將示範如何操作。）在您熟悉 Tableau Desktop 中的核心功能之後，請用您自己的資料嘗試執行這些步驟。

若需要下載超級市場資料集，可以從 [Tableau Public 範例資料](https://public.tableau.com/app/learn/sample-data)頁面存取。

<table class="table-list"><thead><tr><th><h2 is="heading-item" :level="2" id="步驟">步驟</h2></th><th></th></tr></thead><tbody><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-connect.htm" class="xref">步驟 1：連線到資料</a></h5><div class="mobile-hide">全面瞭解開始頁面以及如何連線到您的資料。</div></td><td class="table-list__link"><p><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-connect.htm" class="link">轉至步驟</a></p></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-drag.htm" class="xref">步驟 2：進行拖放以率先觀看</a></h5><div class="mobile-hide">開始瞭解 Tableau 工作區，學習 Tableau 的語言，並開始檢查您的資料。</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-drag.htm" class="link">轉至步驟</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-focus.htm" class="xref">步驟 3：關注結果</a></h5><div class="mobile-hide">問更深層次的問題，並使用其他工具來改進您的檢視以及深入瞭解您的資料。</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-focus.htm" class="link">轉至步驟</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-explore.htm" class="xref">步驟 4：透過地理方式瀏覽您的資料</a></h5><div class="mobile-hide">學習如何在地圖上繪製您的資料，看看是否能夠發現任何趨勢。</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-explore.htm" class="link">轉至步驟</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-drilldown.htm" class="xref">步驟 5：向下切入查詢至詳細資料</a></h5><div class="mobile-hide">向下切入查詢至資料詳細資料並瞭解如何建立 [前] 篩選器。</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-drilldown.htm" class="link">轉至步驟</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-build.htm" class="xref">步驟 6：組建儀表板以顯示您的見解</a></h5><div class="mobile-hide">瞭解如何組建儀表板並設定其格式以顯示您建立的視覺效果。</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-build.htm" class="link">轉至步驟</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-story.htm" class="xref">步驟 7：組建故事以進行展示</a></h5><div class="mobile-hide">瞭解如何組建故事並設定其格式以示範您的發現。</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-story.htm" class="link">轉至步驟</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-share.htm" class="xref">步驟 8：共用您的發現</a></h5><div class="mobile-hide">在 Tableau Server 或 Tableau Cloud 上與群組織共用您的發現，或者在 Tableau Public 上與他人共用。</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-share.htm" class="link">轉至步驟</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-next.htm" class="xref">學習資料庫</a></h5><div class="mobile-hide">現在，您是個資料明星，請用這些額外的資源不斷學習。</div></td><td class="table-list__link"><p><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-tw/get-started-tutorial-next.htm" class="link">轉到資料庫</a></p></td></tr></tbody></table>