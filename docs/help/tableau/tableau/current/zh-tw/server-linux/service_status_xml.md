---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 993e3a6d0671a2fd1069767fb3d975ab10fedbcc946a4862b8cb60db0a61653c
title: 以 XML 形式獲取處理序狀態
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/service_status_xml.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/service_status_xml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d39fe128e67136c1e79402c0fce8cf51e2ab7d86530496c1a12491d7b75dfa1
description: Get Tableau Server process status as machine-readable XML.
---
[跳至主要內容](#main-content)

# 以 XML 形式獲取處理序狀態

若要獲取伺服器處理序狀態的電腦可讀版本（即採用 XML 格式的狀態版本），請使用以下 URL：

http://my\_tableau\_server/admin/systeminfo.xml

您必須登入到 Tableau Server 才能檢視電腦可讀的處理序狀態，或[啟用了遠端存取](https://help.tableau.com/current/server-linux/zh-tw/service_remote.htm)。

伺服器將返回類似於如下的狀態報告：

<systeminfo xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <machines>
    <machine name="my\_tableau\_server">
    <repository worker="my\_tableau\_server:8060" status="Active" preferred="false"/>
    <dataengine worker="my\_tableau\_server:27042" status="Active"/>
    <applicationserver worker="my\_tableau\_server:8600" status="Active"/>
    <apiserver worker="my\_tableau\_server:8000" status="Active"/>
    <vizqlserver worker="my\_tableau\_server:9100" status="Active"/>
    <dataserver worker="my\_tableau\_server:9700" status="Active"/>
    <backgrounder worker="my\_tableau\_server:8250" status="Active"/>
    <gateway worker="my\_tableau\_server:80" status="Active"/>
    <searchandbrowse worker="my\_tableau\_server:11000" status="Active"/>
    <cacheserver worker="my\_tableau\_server:6379" status="Active"/>
    <filestore worker="my\_tableau\_server:9345" status="Active" pendingTransfers="0" failedTransfers="0" syncTimestamp="2015-02-27T20:30:48.564Z"/>
    <clustercontroller worker="my\_tableau\_server:12012" status="Active"/>
    <coordination worker="my\_tableau\_server:12000" status="Active"/>
    </machine>
  </machines>
  <service status="Active"/>
</systeminfo>

## XML 中的狀態值

- <處理序> worker - 執行處理序的節點的名稱以及處理序正在使用的埠。
- status - 節點上處理序的狀態。可能的值包括：`Active`、`Passive`、`Unlicensed`、`Busy`、`Down`、`ReadOnly`、`ActiveSyncing`、`StatusNotAvailable`、`StatusNotAvailableSyncing`、`NotAvailable`、`DecommisionedReadOnly`、`DecomisioningReadOnly` 和 `DecommissionFailedReadOnly`
- pendingTransfers - 節點進行完全同步所需的工作簿或資料來源擷取的計數。這些表示已發佈到此檔案存儲節點的項，以及發佈到其他檔案存儲節點並需要複製到此節點的項。
- failedTransfers - 在上次自動化作業過程中未成功傳輸到此檔案存儲節點的工作簿或資料來源的計數。自動化作業通常每隔大約 15 到 30 分鐘執行一次，但在傳輸大量擷取或大型擷取時可能要花費較長時間。
    
    失敗的傳輸並不一定表明 Tableau Server 存在問題。重複性自動化作業通常將傳輸在上次同步過程中失敗的檔案。記錄中列出了檔案傳輸失敗的原因。
- syncTimestamp - 上一個自動化作業執行和同步檔案的時間（UTC 格式）。