---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 940c53dcfd7675dfe6c163b72337dc775345f5b1b58ce2b0252d547efba781e7
title: Tableau Server 集合服務
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_collections-service.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_collections-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d275ae8d4e9469c02dd1e8b4a9699858bfc49fce9c41f55967a38200fcf935b
description: Understand the Tableau Server Collections Service that powers collections and favorites.
---
[跳至主要內容](#main-content)

# Tableau Server 集合服務

Tableau Server 集合服務是 Tableau Server 版本 2021.2 中的新增功能。集合服務支援集合功能。它可提供有關集合的資訊，並與 內容探索服務連線，以取得有關集合和集合內項目的中繼資料。集合服務還支援我的最愛功能。

## 伺服器設定

集合服務會自動安裝在已安裝應用程式伺服器 (vizportal) 的第一個節點上。

### 多節點設定

為取得高可用性和更好的效能，建議在執行應用程式伺服器 (vizportal) 的每個節點上安裝一個集合服務執行個體。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Collections Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Collections Service 的狀態可以在「狀態頁面」與使用 <code> tsm status -v</code> 命令的命令列中檢視。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Collections Service處理序產生的記錄位於<code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>collections</code>中。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a></td></tr></tbody></table>

## 集合服務未正常執行時的影響

若集合服務停止，只要電腦本身正常運作，其會自動重新啟動。

### 集合服務的單個執行個體

若已設定集合服務的單個執行個體，並且該執行個體失敗，則集合和我的最愛將不可用。

### 集合服務的多個執行個體

若 Tableau Server 為多節點安裝，並已在多個節點上設定集合服務的執行個體，則單個執行個體失敗時，集合和我的最愛對某些使用者可能不可用。

## 記錄檔

集合服務會建立兩組記錄檔：

- `control_collections*.log`：這些記錄檔將包含有關服務啟動和啟用的資訊。
- `collections_*.log`：任何錯誤或問題都記錄在此處。

有關詳情，請參閱 [Tableau Server 記錄檔和記錄檔位置](https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm)。