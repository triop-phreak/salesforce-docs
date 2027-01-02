---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2215546b0a8755912a555914becc6d61a9ee53cd6a8216529cf2fad841ffbf6d
title: 在動作名稱中使用欄位和篩選器值
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0bdc28094b413b9528f4c540e9fb7584260d9a538f0d5575017311ed12f2ebf8
description: Insert field, parameter, and filter values as variables in Tableau action names for context-aware menus.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 在動作名稱中使用欄位和篩選器值

除了在 URL 中使用欄位、參數和篩選器值外，還可以使用此資訊作為動作名稱中的變數。動作名稱會在使用功能表開啟動作時顯示在內容功能表中。在名稱中使用欄位和篩選器變數的用處在於可按照選取的標記執行動作。在顯示房地產資訊的檢視中，可以將 URL 動作命名為「顯示 <地址> 的衛星影像」。當以右鍵按一下（在 Mac 上，Control + 按一下）某個特定標記時，<地址> 標記將替換為與該標記關聯的位置值。

1. 在 \[新增動作\] 對話方塊中，開始鍵入動作的名稱。
2. 將游標置於要插入欄位或篩選器值的位置。
3. 按一下文字方塊右側的箭頭，選取要新增為變數的欄位或篩選器。該欄位或篩選器名稱將新增在尖括弧內。
    
    ![功能表會顯示 URL 動作的各種選項，其中醒目提示「出貨方式」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/parameter4.png)
    
    以下是從工具提示功能表完成執行動作的範例：
    
    ![帶有突出顯示的超連結的工具提示](/tableau/current/zh-tw/public/desktop/zh-tw/Img/action_name.png)