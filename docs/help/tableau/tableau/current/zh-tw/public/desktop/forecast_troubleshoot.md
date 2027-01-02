---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be11f040bd6db8162eabdd4328828a5c1f4feec14a391c1cfb56b041c3e6c5b4
title: 預測疑難排解
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/forecast_troubleshoot.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/forecast_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47756eaa664b63f516fe977f6c65e682d4a82b983db8bd4aa6e283d160d17ddd
description: Troubleshoot forecasting issues, including null forecasts.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳至主要內容](#main-content)

# 預測疑難排解

本主題討論在 Tableau 中使用預測時可能產生的某些問題。

## 空預測

當您使用預測但用與預測不相容的方式修改檢視時，就會產生空預測結果。具有空預測的最明顯指示是檢視中不顯示任何預測資料，而是顯示 \[無預測\] 文字。將游標暫留在此訊息上可檢視 Tableau 為什麼無法建立預測：

![無法計算預測，因為未選取「用零填滿缺失值」選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/forecast_null_indicator2.png)

另一個指示是， \[標記\] 卡上的 \[預測指示器\] 欄位顯示實際值而不是估計值：

![藍色方塊代表預測指標中的實際資料。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/forecast_null_indicator.png)

若要診斷空預測的問題，請從 \[分析\] 功能表開啟 \[描述預測\] 對話方塊（**分析 >** **預測 >** 描述預測）以檢視錯誤訊息。然後，請參閱[解決預測錯誤](https://help.tableau.com/current/public/desktop/zh-tw/forecast_resolve_errors.htm)以瞭解建議的解決方案。

Tableau 還在 \[預測選項\] 對話方塊中顯示該錯誤訊息（**分析 >** **預測 >** 預測選項）。

由於不能為中間具有空日期值的時間系列計算預測，因此顯式或隱式篩選資料的動作可能觸發空預測。工具提示上的 \[只保留\] 和 \[排除\] 命令是可隱式篩選資料的動作範例 ― 某些情況下，在顯示某個預測時，將會移除這些命令。例如，如果您有從 2008 年直至 2012 年每個季度的銷售時間系列，並且您排除了 2010 年第二季度的銷售額值，則您會得到一個空預測，因為該時間系列是不規則的。然而，如果您排除 2008 年第一季度，那麼雖然縮短了該時間系列，但該時間系列仍然是規則的。因此，仍可進行有效預測。