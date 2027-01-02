---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4498c237efa8fae326650a9c44b814be7ff108b0768372b9f500340607927e4
title: 組建長條圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/buildexamples_histogram.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/buildexamples_histogram.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1110bc51e15720f9d4b334ff28b45e3a07766a977ed4cb21df18b82d57d9294d
description: Build a histogram to display the distribution of a continuous measure grouped into bins.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 組建長條圖

長條圖是一種顯示分佈形狀的圖表。長條圖看起來像橫條圖，但將連續度量的值分組為範圍（或資料桶）。

長條圖的基本組件如下所示：

- **標記類型**：自動
- **列架**：連續度量（透過計數或相異計數彙總）
- **欄架**：桶（連續或離散）。_**請注意**：此桶應根據「列」架上的連續度量建立。有關如何依據連續度量建立資料桶的詳情，請參閱[依據連續度量建立資料桶](https://help.tableau.com/current/public/desktop/zh-tw/calculations_bins.htm)。_

在 Tableau 中，您可以使用 \[顯示\] 來建立長條圖。

1. 連線到**範例 - 超級市場**資料來源（如有需要，可從 [Tableau Public 範例資料頁面](https://public.tableau.com/app/learn/sample-data)下載）。
2. 將 \[Quantity\] （數量）拖到 \[欄\] 上。
3. 按一下工具列上的 \[顯示\] ，然後選取長條圖圖表類型。當檢視包含單個度量並且沒有維度時，長條圖圖表類型在 \[顯示\] 中可用。
    
    ![帶有選取直方圖的顯示功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/histogram1.png)
    
    在 \[顯示\] 中按一下長條圖圖示之後，將會發生三件事：
    
    - 檢視將變更為使用連續的 x 軸 (1 - 14) 和連續的 y 軸 (0 - 5,000) 顯示分隔號形。
    - 放在 \[欄\] 架上的 \[數量\] 度量已彙總為 SUM，並且已被連續的 \[數量(級)\] 維度所取代。（ \[欄\] 架上的綠色欄位表示欄位為連續欄位。）
    - \[數量\] 度量移到 \[列\] 架，並且彙總從 SUM 變更為 CNT(Count)。
    
    ![顯示數量分佈的直方圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/histogram3_10.0.png)

\[Quantity\] （數量）度量捕獲特定訂單中的專案數。此長條圖表明大約 4,800 個訂單包含兩件商品（第二個條形），大約 2,400 個訂單包含 4 件商品（第三個條形），依此類推。桶大小為 1.77，因此橫條未與軸刻度對齊。（若要查看或變更資料桶大小，請在資料窗格中以滑鼠右鍵按一下資料桶並選取「編輯...」。）

![顯示資料桶大小的編輯資料桶對話方塊](/tableau/current/zh-tw/public/desktop/zh-tw/Img/histogram_binsize.png)

讓我們進一步觀察一下此檢視，並將 \[細分市場\] 新增至 \[色彩\] ，看是否可以檢測到客戶細分市場（客戶、公司或家庭辦公室）與每個訂單的產品數量之間的關係。

1. 將 \[Segment\] （細分市場）拖到 \[色彩\] 。
    
    ![依細分市場顯示數量分佈的堆疊長條圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/histogram4_10.0.png)
    
    色彩未顯示清晰的趨勢。讓我們顯示一下屬於每個段的每個條形的百分比。
2. 按住 Ctrl 鍵，並將 \[CNT(Quantity)\] 欄位從 \[列\] 架拖到 \[標籤\] 。
    
    按住 Ctrl 鍵將該欄位複製到新位置，而無需將其從原始位置移除。
3. 以右鍵按一下（在 Mac 上按住 Control 按一下） \[標記\] 卡上的 \[CNT(Quantity)\] （CNT(數量)）欄位，並選取 \[快速表計算\] \> \[總額百分比\] 。
    
    現在，每個條形的每個彩色部分顯示了其各自占總額的百分比。
    
    ![堆疊直方圖，按區段和桶顯示數量計數。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/histogram6_10.0.png)
    
    但是，我們想用條形來顯示百分比。
4. 再次以右鍵按一下 \[標記\] 卡上的 \[CNT(Quantity)\] （CNT(數量)）欄位，並選取 \[編輯表計算\] 。
5. 在 \[表計算\] 對話方塊中，將 \[計算依據\] 欄位的值變更為 \[儲存格\] 。
    
    ![表計算窗格，展示計算總數量計數百分比的過程。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/histogram7_10.0.png)

現在我們有了所需的檢視：

![按區段顯示數量計數的堆疊直方圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/histogram8_10.0.png)

仍然沒有證據表明，隨著訂單中商品數量的增加，按客戶細分市場列出的百分比顯示出任何趨勢。