---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17537b0dfeaebe00ce0bb97ecaab85de133095523daa671d78911bd733dde681
title: Tableau Server Cache Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_cache-server.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_cache-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4302e8bd64b4b6e8da1ce7e66e5794aecf3727b1c84349c16db38d2d045b197b
description: Understand the Tableau Server Cache Server process for query caching.
---
[跳至主要內容](#main-content)

# Tableau Server Cache Server

Cache Server 提供共用的外部查詢快取。它是保留先前查詢之資訊的機碼/值組，可用於加速日後的要求。若要使 Cache Server 具有高度可用性，請在叢集的多個節點上設定一個或多個 Cache Server 程序。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Cache Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在 [狀態] 頁面上查看 Cache Server  處理序的狀態。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Cache Server  處理序產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>cacheserver</code> 中。如需詳細資訊，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

Cache Server 程序關閉時會發生什麼事？相對而言，結果並無大礙。Tableau Server 仍然可以運作，不過，由於沒有提供快取的結果，執行動作可能需要更長的時間。在重新執行查詢時，重新啟動的 Cache Server 會重新填寫資料，從而為使用者加快執行速度。實際上，Cache Server 的可用性並未受到影響；不過，會對不同使用者效能案例造成影響。

若要降低對使用者效能的影響，請在叢集中執行多個此類型的程序。我們建議您最多安裝六個快取伺服器執行個體，將每個節點限制為不超過兩個。我們的測試表明，在 Tableau Server 安裝中安裝總共六個以上的快取伺服器執行個體不會帶來任何改進，並且可能會對效能產生負面影響。

失敗的 Cache Server 程序會自動重新啟動；只要電腦本身很健康，Cache Server 就會重新啟動。