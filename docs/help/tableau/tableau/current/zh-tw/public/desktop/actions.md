---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0da8bdc6555c837257efb761687f6e67ab1b92cb02795cf6127ca2065bfb3f79
title: 動作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/actions.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/actions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a696afb064134b8cbfe708c23206d9b61ad3ff489a983872a83274d8a5bb861
description: Add interactivity with filter, highlight, URL, parameter, and set actions that respond to user selections.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 動作

透過使用動作，為資料添加上下文新增內容和互動性。使用者可以透過選取或將滑鼠暫留在標記上，或選取工具提示功能表中的連結來與視覺效果互動。您設定的動作可以透過瀏覽和檢視變更來回應。

例如，在按社區顯示房屋銷售情況的儀表板中，動作可以顯示所選社區的相關資訊。在一個檢視中選取社區可以醒目提示地圖、篩選房屋清單以及開啟相關人口普查資料的網頁。如需有關資訊和範例，請參閱 Tableau Public 部落格的[儀表板窗格概略指南](https://public.tableau.com/zh-tw/s/blog/2015/06/rough-guide-dashboard-actions)。

## 動作類型

有多種類型的動作，每種類型都有不同的目的：

- **篩選器**。使用一個檢視中的資料來篩選另一個檢視中的資料。
- **反白顯示**。透過調暗所有其他標記來引起對感興趣標記的注意。
- **前往URL**。建立指向外部資源（例如網頁或檔案）的超連結。
- **轉到工作表**。簡化同一工作簿中對其他工作表、儀表板或故事的瀏覽。
- **變更參數**。讓使用者可以透過直接與視覺效果上的標記互動來變更參數值。
- **變更設定值**。讓使用者可以透過直接與視覺效果上的標記互動來變更集合中的值。

## 操作順序

Tableau 會依照特定順序執行動作：

1. 參數
2. 設定
3. 篩選器
4. 前往工作表
5. 醒目提示
6. 前往 URL

在每種類型中，動作均按字母順序執行。也就是說，若有兩個篩選器動作，則_「篩選器動作」_會在_「這是篩選器」_之前執行。

## 此區段的其他文章