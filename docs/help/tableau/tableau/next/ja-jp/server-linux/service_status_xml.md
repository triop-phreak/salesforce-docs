---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed18953f614a60a03f6bd8ec5c233d7635277a91197d603b391a22aadff73c2b
title: プロセス ステータスを XML として取得
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/service_status_xml.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/service_status_xml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b31af9a468670f6b36c5e2cbd3c57f76dd2b5000305bf3e70f4d262d186fa1eb
description: Get Tableau Server process status as machine-readable XML.
---
[メイン コンテンツに進む](#main-content)

# プロセス ステータスを XML として取得

機械で読み取り可能なバージョンのサーバー プロセス ステータス (XML 形式のステータス) を取得するには、次の URL を使用します。

http://my\_tableau\_server/admin/systeminfo.xml

コンピューターが読み取り可能なプロセス ステータスを表示するには、Tableau Server にサインインするか、[リモート アクセスを有効化する](https://help.tableau.com/v0.0/server-linux/ja-jp/service_remote.htm)必要があります。

サーバーは次のようなステータス レポートを返します。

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

## XML のステータス値

- <プロセス> ワーカー \- プロセスを実行中のノードおよびプロセスが使用中のポートの名前。
- status \- ノード上のプロセスのステータス。可能な値は次のとおりです: `Active`、`Passive`、`Unlicensed`、`Busy`、`Down`、`ReadOnly`、`ActiveSyncing`、`StatusNotAvailable`、`StatusNotAvailableSyncing`、`NotAvailable`、`DecommisionedReadOnly`、`DecomisioningReadOnly`、および `DecommissionFailedReadOnly`
- pendingTransfers - ノードが完全に同期する必要があるワークブックまたはデータ ソース抽出の数。これらはこのファイル ストア ノードにパブリッシュされた項目と、他のファイル ストア ノードにパブリッシュされ、このノードにコピーする必要がある項目を表します。
- failedTransfers - 前回の自動化ジョブの間にこのファイル ストア ノードに正常に転送されなかったワークブックまたはデータ ソースの数。自動化されたジョブは通常 15 分または 30 分毎に実行しますが、抽出の数や量が多い場合にはこれよりも時間がかかる場合があります。
    
    転送に失敗したからといって必ずしも Tableau Server に問題があるとは限りません。定期的な自動ジョブでは通常、以前の同期中に失敗したファイルを転送します。ファイル転送の失敗理由はログに記載されています。
- syncTimestamp - ファイルを同期および実行した前回の自動化ジョブの時間 (UTC)。