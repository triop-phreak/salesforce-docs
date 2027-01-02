---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f5cb71c99a79dad176db3d6af837c6897b83ffe91f784b0592642b8044288d1
title: 設定用戶端檔服務
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/distrib_cfs.md
canonical_url: https://help.tableau.com/current/server/zh-tw/distrib_cfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a460e31e8d1f1b8d2a8ac595833c49cd7de437c723ba0ffb1b512a397122a768
description: Configure the Client File Service on additional nodes to manage shared files in a cluster.
---
[跳至主要內容](#main-content)

# 設定用戶端檔服務

用戶端檔案服務 (CFS) 管理多節點叢集中的大多數共用檔案。例如，驗證相關的憑證、金鑰和檔案（OpenID、相互 SSL、SAML 和 Kerberos）以及 CFS 管理的自訂檔案。

當您首次安裝 Tableau 服務管理器 (TSM) 和 Tableau Server 時，會在初始節點上設定 CFS 的單一執行個體。您可以並且應該在其他節點上設定其他執行個體。

在叢集中，如果正在執行唯一 CFS 執行個體的節點發生故障，則 CFS 管理的所有檔案都將遺失，將需要重新匯入憑證和自訂影像並變更所有相關設定來重新填充 CFS 這些文件。有關 CFS 管理的檔案清單，請參閱 [Tableau Server Client File Service](https://help.tableau.com/current/server/zh-tw/server_process_cfs.htm)。

請記住以下限制和建議：

- 任何 Tableau Server 安裝都至少必須有一個 CFS 執行個體。您無法移除 CFS 的所有執行個體。
- 我們建議您不要在任何一個節點上設定多個執行個體。額外的執行個體不會提供任何好處，並且會浪費資源。
- 我們建議您在部署協調服務的每個節點上設定一個 CFS 執行個體。這樣可以提供備援，並有助於在節點發生故障的情況下保護 Tableau Server 免受意外錯誤的影響。

本文介紹如何新增或移除 CFS 的執行個體 。您無法透過 Web UI 中設定 CFS。您必須使用 CLI 來新增或移除 CFS。該過程與您用於向節點中新增處理序的過程相同。

## 在附加節點上設定 CFS

1. 在初始節點上，以管理員身份開啟命令提示字元。
2. 尋找要新增 CFS 的節點的節點 ID：
    
    `tsm topology list-nodes -v`
3. 透過指定節點、處理序和單一執行個體，在節點上新增 CFS。
    
    例如，此命令將一個 CFS 執行個體新增到節點 2：
    
    `tsm topology set-process -n node2 -pr clientfileservice -c 1`
    
    如果嘗試將 CFS 執行個體新增到已設定 CFS 的節點，則會顯示錯誤訊息將讓您知道該節點上已存在執行個體。
    
    要將 CFS 新增到其他節點，請對每個節點重複此步驟。
4. 套用變更：
    
    `tsm pending-changes apply`