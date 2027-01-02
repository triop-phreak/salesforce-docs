---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 156fdf7f9fcaffa3f865c86df5705ef745a16b56e83a1df4aec3cccfb8701c39
title: 設定擷取的網站時區
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/online/zh-tw/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a569e94ba9bf48b575d9ce9e711019950890d649c1ce1b99b46e0b4c5b3538ad
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 變更時間設定

使用 Tableau Cloud 時，可能會進行兩項與時間相關的設定。

## 設定用於擷取的站台時區

在網站中，以擷取為基礎的資料來源會以國際標準時間 (UTC) 作為預設時區。網站管理員可以設定不同的時區。

若要設定擷取的網站時區：

1. 以管理員身分登入到 Tableau。
2. 在您要設定的網站上，按一下 `Settings`。
3. 在 `Site Time Zone for Extracts` 區段中選取時區，然後按一下 `Save`。

在計算欄位中，NOW() 或 TODAY() 之類的函數會查看時區。有關擷取的詳情，請參閱 Tableau Desktop 說明中的[擷取您的資料](https://help.tableau.com/current/pro/desktop/zh-tw/extracting_data.htm)。

時區設定除了用於以擷取為基礎的資料來源以外，也會對內部擷取產生影響。例如，Tableau 連線到以檔案為基礎的資料來源（如文字檔案）時，會在內部自動建立擷取。同樣，Tableau 使用內部擷取整合來自不同來源的資料時也會發生這種情況。

時區設定也會影響相對日期篩選器標題的呈現方式。

**附註：** 在瀏覽器中檢視工作簿時，相對日期篩選器說明（例如，「過去 7 天」）將使用您的當地時區顯示。但是，匯出的檔案（「下載」>「影像」或「下載」>「PDF」）會在 Tableau Cloud Pod 上渲染，該 Pod 使用 Pod 的時區。這可能會導致匯出的篩選條件說明與瀏覽器檢視最多相差一天。這僅影響說明文字，並且您的基礎資料保持準確。若要在瀏覽器和匯出的檢視中保持一致的說明，請使用**「日期範圍」**使用固定的開始和結束日期進行篩選。

## 讓您的計算機時鐘與 UTC 同步

您的整個 Tableau Cloud 站台中顯示的時間戳記採用用於部署您站台容器的國際標準時間 (UTC)。為確保您計算機上的時間與您站台使用的時間相符，可以使用以下建議之一將計算機的系統時鐘與 UTC 同步：

- 如果您的計算機部署在 Amazon Web Services (AWS) 中，則可以使用網路時間通訊協定 (NTP) 資源與計算機的系統時鐘同步，如[AWS 站台上的使用 Amazon 時間同步服務保持時間](https://aws.amazon.com/blogs/aws/keeping-time-with-amazon-time-sync-service/)博客文章中所述。
- 如果您的計算機部署在 AWS 以外，則可以使用美國國家標準與技術研究院 (NIST) 時間伺服器之一同步計算機的系統時鐘，如 NIST 網站中[內置的工具透過網際網路設定計算機時鐘中所述](https://www.nist.gov/pml/time-and-frequency-division/time-distribution/internet-time-service-its)。