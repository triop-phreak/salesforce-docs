---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0b196f9ae3906ec83add1ea4a0ea5c14caba6a20ab1833437d171c78dccb291
title: 向擷取中新增資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/extracting_addfromfile.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/extracting_addfromfile.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 662324de11ff21d61bb0968e96bfe8d8cb12ec20149152e30f2c8dac11b58f0c
description: Add new data to an existing extract from a file or another data source.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 向擷取中新增資料

可透過兩種方式向擷取新增新資料：從檔案或從資料來源。但是，若要新增新資料，您必須先連線到資料並建立新資料來源，並且檔或資料來源中的列必須與擷取中的列相符。

## 從檔新增資料

您可以從基於檔案的資料來源向擷取新增新資料。擷取的檔案類型與要新增的資料的檔案類型相同時，使用此選項。或者，可以從擷取 (.hyper) 檔案中新增資料。例如，您可能有為每天執行的工作而組建的文字檔。要將每天的資訊新增到其原始資料來源同樣為文字檔的擷取，請使用 \[從檔追加資料\] 命令。

1. 在 \[資料\] 功能表上，選取資料來源，然後選取 **\[擷取\]** \> \[從檔追加資料\] 。
2. 瀏覽到包含新資料的檔案，然後選取該檔案。
    
    **附註：** 預設情況下，使用擷取的原始資料來源的檔案格式。要從 Tableau 資料擷取中新增資料，請按一下檔案格式下拉式清單，然後選取 **Hyper 擷取 (\*.hyper)**。
3. 完成後，按一下 \[確定\]。

## 從資料來源新增資料

您也可以從另一個已在工作簿中開啟的資料來源向擷取新增新資料。當您想要新增的資料來源中的資料與擷取之前的擷取資料來源相符時，請使用此選項。例如，您依據包含過去十年資料的 SQL Server 資料庫建立了擷取。但是，該資料的保留版本存儲在其他 SQL Server 資料庫中。可以使用 \[從資料來源追加資料\] 命令向擷取新增新資料。

**附註：** 在向擷取新增資料之前應在資料來源中指定聯接或自訂 SQL。

1. 在 \[資料\] 功能表上，選取資料來源，然後選取 \[擷取\] \> \[從資料來源追加資料\] 。
2. 在對話方塊中，選取要追加的資料來源。
3. 完成後，按一下 \[確定\]。

使用任一選項都會將新列新增到擷取。要檢視所新增的列數的摘要，請在 \[資料\] 功能表中選取資料來源，然後選取 \[擷取\] \> \[歷史記錄\] 。

**附註：**重新整理此擷取時，該資料將會替換為原始資料中的資料。