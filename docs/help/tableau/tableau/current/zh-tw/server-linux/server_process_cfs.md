---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ceb1e75968e9c6039cf9b510b544c3d2bb31483939cc2b0d0f0d8f820e114af
title: Tableau Server Client File Service
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_cfs.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_cfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 858c8291e6c82f693ab2603967c85b4066ea67ddc5b038d4fc3f2f40ffaf6474
description: Understand the Tableau Server Client File Service (CFS).
---
[跳至主要內容](#main-content)

# Tableau Server Client File Service

Client File Service (CFS) 會儲存並散佈 TSM 所需的檔案（例如憑證、自訂檔案等）。經由 Client File Service 管理的檔案，會先經過重新命名和混淆處理，之後再散佈到部署中。此過程也會將 Tableau 服務所需的檔案屬性參數化。因此，檔案不會對應至檔案系統上的單一檔案位置。確保您具有 CFS 管理的所有檔案的現成備份。

下列檔案是由 CFS 管理：

- SAML 憑證檔案
- SAML 金鑰檔案
- SAML IdP 中繼資料檔案
- OpenID.static.file
- Kerberos.keytab 檔案
- LDAP Kerberos Keytab 檔案
- LDAP Kerberos 組態檔
- 相互 SSL 憑證檔案
- 相互 SSL 撤銷檔案
- 自訂標頭標誌檔案
- 自訂登入標誌檔案
- 自訂精簡標誌檔案

下列檔案不是由 CFS 管理或散佈：

- 外部 SSL 檔案。外部 SSL 的憑證和金鑰檔案是由協調服務儲存及管理。您不需要手動散佈這些檔案。
- LDAP 外部身分存放區的 SSL 檔案。您必須將 SSL 憑證檔案手動散佈至叢集中的每個節點。請參閱[設定到 LDAP 外部身分存放區的加密通道](https://help.tableau.com/current/server-linux/zh-tw/config_encrypt_ldap.htm)。

Client File Service 的功能與商務服務所需的檔案存放區非常相似。預設情況下，CFS 只會安裝在 Tableau Server 安裝的起始節點。若要設定 CFS 以提供高可用性，我們建議您在部署協調服務的每個節點上設定 CFS 的執行個體。

在叢集中，如果正在執行唯一 CFS 執行個體的節點發生故障，則 CFS 管理的所有檔案都將遺失，將需要重新匯入憑證和自訂影像並變更所有相關設定來重新填充 CFS 這些文件。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Client File Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">在「狀態」頁面上無法查看 Client File Service 處理序的狀態。使用 TSM CLI 以檢視狀態。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Client File Service 處理序產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>clientfileservice</code> 中。如需詳細資訊，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

CFS 程序失敗時會發生什麼事？只要叢集中至少有一個可運作的 CFS 程序，就不會出現任何問題。控制器會將檔案傳輸要求重新導向至其他使用中的 CFS 程序。

只要電腦本身正常運作，Client File Service 程序就會自動重新啟動。