---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8479cce708b69f837cf4f8db99b1d292d860e44f1c8543a1929d537070280fc6
title: Amazon S3
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_amazons3.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_amazons3.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2587080a4cea90686dcdc0cd27e202fc69e76d1364c5d9365049938c2a91215
description: Connect Tableau to the driverless Amazon S3 connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[跳至主要內容](#main-content)

# Amazon S3

本文介紹如何將 Tableau 連線無驅動程式 Amazon S3 連接器並設定資料來源。

## 開始前

開始前，請收集以下連線資訊：

- 您的 S3 貯體的 AWS 區域。
- S3 貯體名稱。
- 您的 S3 貯體的 AWS IAM 存取金輪（金輪 ID 和秘密存取金輪）。

### 權限

確保 AWS IAM 使用者具有對 S3 儲存貯體的讀取權限。

### 推薦設定

以下建議有助於提高效能：

- 用戶端在 AWS 環境中執行（例如，Tableau Server 安裝在 EC2 執行個體中或使用 Tableau Cloud）。
- 同一區域的存取效能優於跨區域儲存貯體支援。跨區域儲存貯體可能會因資料出口費用而產生額外成本。

### 進行連線並設定資料來源

1. 啟用 Tableau，然後在**「連線」**下，從**其他****連接器**清單中選取 **Amazon S3**。
2. 選取**「安裝並重新啟動 Tableau」**以安裝該連接器。
3. Tableau 重新啟動後，移至**「連線」**，然後從已安裝連接器清單中選取**「Amazon S3 」**。
4. 輸入您的貯體區域、貯體名稱、存取金輪 ID 和秘密存取金輪。
5. 選取**「登入」**。
6. 在貯體的內容中選取要連線的檔案。
7. 選取**「連線」。**

### 設定資料來源

完成以下步驟以設定資料來源。

1. （可選）在頁面頂部選取預設資料來源名稱。
2. 輸入在 Tableau 中使用的唯一資料來源名稱。
3. 將要連線的一個或多個檔案從左窗格拖到畫布中。
4. 要開始分析，請選取「工作表 1」索引標籤。

### 聯集資料

您可以聯集 S3 貯體中的檔案。有關聯集的詳情，請參閱[聯集資料](https://help.tableau.com/current/pro/desktop/zh-tw/union.htm)。

**萬用字元聯集**

要對子資料夾中的檔案執行萬用字元聯集，根資料夾或儲存貯體必須在聯集中至少包含一個與子資料夾中檔案結構相符的檔案。該檔案是建立聯集聯合時連線到的第一個檔案。

萬用字元聯集適用於 CSV 檔案，但不支援 Excel 檔案。

### 已知問題和限制

以下部分介紹了可能影響您使用 Amazon S3 連接器的成功程度的已知問題與限制。

**附註：**Tableau Prep Web 製作或虛擬連線當前不支援此連接器。

**驗證已知問題和限制**

- 僅支援不使用工作階段權杖的 Amazon IAM 使用者密碼金鑰/存取金鑰驗證。

**發佈已知問題和限制**

- 工作簿和資料來源必須使用「嵌入密碼」驗證選項進行發佈。目前不支援「提示使用者」。

**聯集已知問題和限制**

- 僅 Tableau Desktop 支援萬用字元聯集。
- Web 製作僅驅動程式使用者定義的手動聯集（拖動檔案）。
- 萬用字元聯集不支援 Excel 檔案。

**檔案類型已知問題和限制**

- 目前支援 Parquet、.csv、壓縮的 .gz 和 Excel 檔案。
- 根據設計，所有資料均以字串格式匯入。
- 僅支援 UTF-8 編碼。
- 無法在單一連線中跨多種檔案類型進行聯集或聯結（例如，Parquet 和 .csv 在一起時）。
- 目前僅支援逗號分隔的 .csv 檔案。
- 檔案大小限制為 15GB。
- 聯結或聯集的累積結果集不能超過 15gb。
- 由於連接器中 Excel 檔案解析器的效能問題，Excel 檔案目前不能超過約 100 mb。

**其他 Parquet 檔案已知問題和限制**

- Parquet 檔案必須採用我們 [超級 API 文檔](https://tableau.github.io/hyper-db/docs/sql/external/formats/#external-format-parquet)中描述的格式。
- 不支援巢狀行及因此產生的巢狀類型「藍圖」與「清單」。
- 不支援 BSON、UUID 和 ENUM 類型。
- 不支援沒有任何邏輯或轉換類型的物理類型 FIXED\_LEN\_BYTE\_ARRAY。
- DECIMAL 類型最多僅支援 8 位字元（18 個十進制數字）。如果需要超過 18 位十進制數字，請考慮使用 double。
- 不支援 TIME\_MILLIS 和 TIME\_NANOS 類型。考慮使用 TIME\_MICROS 取代。
- 不支援已棄用的 BIT\_PACKED 編碼。最近的 Parquet 檔案不應使用此編碼，因為它已棄用超過五年。
- 不支援 DELTA\_LENGTH\_BYTE\_ARRAY 編碼和最近的 BYTE\_STREAM\_SPLIT 編碼，因為它們不是由任何庫編寫的。
- 支援的壓縮包括 SNAPPY、GZIP、ZSTD 和 LZ4\_RAW。

**連線到中國區域中的資料**

從 Amazon S3 連接器版本 2.1.4 開始，可以連線到 AWS 中國區域中的資料，但有以下限制：

- Tableau Desktop、Tableau Server 和 Tableau Cloud 可以無限制地連線到 Excel 檔案。
- 無法在 Tableau Desktop 和 Tableau Cloud 中存取 CSV 和 Parquet 檔案。
- 可以使用以下 TSM 命令設定 Tableau Server，以存取 CSV 和 Parquet 檔案：
    
    tsm configuration set -k hyper.external\_allow\_custom\_endpoints -v 1 --force-keys

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。

- [最佳化 Amazon Redshift 和 Tableau Software 部署以提高效能](https://www.tableau.com/zh-tw/asset/optimize-tableau-amazon-redshift-deployment-whitepaper) - Tableau 白皮書（需要註冊或登入）
- [使用 Amazon Redshift 探索巨量資料分析](https://www.tableau.com/zh-tw/learn/webinars/webinar-explore-big-data-analytics-amazon-redshift) - Tableau 隨需網路研討會（需要註冊或登入）