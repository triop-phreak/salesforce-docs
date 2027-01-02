---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff8c357fd5299d3682b7344119d749df55117c28a9911c926ecc723eff15aaf6
title: 關於 Advanced Management
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/itm_intro.md
canonical_url: https://help.tableau.com/current/online/zh-tw/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 313d25f260622e1a3a28b2c2a4fcec7ebe4f7b59c5b157c1faf809428c7d1ab0
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 关于 Tableau Cloud 中的 Tableau Advanced Management

**重要提示：**從 2024 年 9 月 16 日開始，進階管理將不再作為獨立的附加元件選項出售。Advanced Management 功能僅在您先前已購買 Advanced Management 功能，或已購買以下特定授權版本後可用：Tableau Enterprise、Tableau Cloud+ 或 Tableau+ Bundle（適用於 Tableau Cloud），或 Tableau Enterprise 或 Tableau Server+（適用於 Tableau Server）。

Tableau Advanced Management 是一組功能，旨在為您的 Tableau Cloud 部署提供加強的安全性、可管理性和延展性功能。

## Advanced Management 授權

Advanced Management 作為 Tableau Enterprise、Tableau Cloud+ 或 Tableau+ 的一部分按部署獲得授權。

- Advanced Management 只能與 Tableau Cloud 部署搭配使用。有關如何為現有 Tableau Cloud 部署購買 Advanced Management 的詳情，請聯絡客戶經理。
- 若為部署移除或停用 Advanced Management，則將無法再使用與 Advanced Management 關聯的功能。

## 功能表

下表列出 Advanced Management 中包含的功能：

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>功能</th><th>描述</th><th>功能使用要求</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> 為您在  <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> 部署中提供一種可在 Tableau 專案之間複製或遷移內容的簡單方法。<p>詳情請參閱<a href="https://help.tableau.com/current/online/zh-tw/cmt-intro.htm" class="xref">關於 Tableau Content Migration Tool</a>。</p></td><td><ul><li>必須在支援.NET 4.6.1（Windows 7　或更新版本、Windows Server 2008R2　或更新版本）的　Microsoft Windows　版本上安裝 <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> 。</li></ul></td></tr><tr><td>活動記錄</td><td>活動記錄檔會記錄租用戶和站台層級的事件，以供進一步稽核和分析。根據您要檢閱的事件，可以使用 Tableau Cloud Manager (TCM) REST API 或 Amazon Simple Storage Service (S3) 存取記錄檔資料。資料會在 15 分鐘內更新，最長保留 365 天。<p>詳情請參閱<a href="https://help.tableau.com/current/online/zh-tw/activity_log_overview.htm" class="xref">活動記錄檔</a>。</p></td><td><ul><li><p>TCM REST API：需要具有雲端管理員角色的 Tableau 使用者以及能夠進行 API 呼叫的用戶端。有關更多資訊，請參閱 <a href="https://help.tableau.com/current/api/cloud-manager/zh-tw/index.html" target="_blank">TCM REST API 概觀</a>。</p></li><li><p>Amazon S3：需要 Amazon Web Services (AWS) 帳戶、用於接收資料的 Amazon S3 儲存貯體以及 AWS 金鑰管理服務金鑰。有關詳細資訊，請參閱<a href="https://help.tableau.com/current/online/zh-tw/activity_log_setup.htm" class="xref">設定活動記錄</a>。</p></li></ul></td></tr><tr><td>管理員洞察資料保留</td><td>管理員洞察資料來源最多可保留 365 天的站台資料。<p>有關詳情，請參閱<a href="https://help.tableau.com/current/online/zh-tw/adminview_insights.htm" class="xref">使用管理員洞察建立自訂檢視</a>。</p></td><td>&nbsp;</td></tr><tr><td>客戶自管加密金輪</td><td>您可以使用客戶自管加密金輪額外安全等級，方法是允許使用客戶自管具體站台金輪加密您的站台資料擷取。更多資訊請參見<a href="https://help.tableau.com/current/online/zh-tw/to_customer_managed_encryption_keys.htm" class="xref">客戶自管加密金輪</a>。</td><td>&nbsp;</td></tr><tr><td>增加站台容量</td><td>借助 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 可獲得授權站台的以下容量增加：<ul><li>存放區高達 5 Terabyte (TB)</li><li>檔案大小建議為 25 Gigabyte (GB)</li></ul><p>有關站台容量的更多資訊，請參閱 <a href="https://help.tableau.com/current/online/zh-tw/to_site_capacity.htm" class="xref">Tableau Cloud 容量</a>。</p></td><td>&nbsp;</td></tr></tbody></table>

## 此區段的其他文章