---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ac4aac3b30cd5e2926c928e6536b00e2ed08cc7fc1fef4e1e8df506709906f06
title: 未加工データのダウンロード
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/raw-data.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/raw-data
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 37f26fc124b8b38f073ddd6c0014df140599f37befed8dc7572dc53e7408592f
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# 未加工データのダウンロード

[![](https://docs.mulesoft.com/mulesoft/current/ja-jp/_/img/icons/info.svg)](/jp/monitoring/#billing)

Anypoint Monitoring を使用して、ハイブリッド、CloudHub、または Runtime Fabric デプロイメントで実行されている Mule アプリケーションに関して収集されたアーカイブ済みログデータ (未加工データ) をダウンロードできます。このデータは、セキュリティ、コンプライアンス、またはその他の目的で保管されているデータを調査または収集する必要がある場合に役立ちます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ログデータは定期的にアーカイブされています。</td></tr></tbody></table>

未加工データをダウンロードする手順は、次のとおりです。

1. **\[Environment (環境)\]**​ と ​**\[Resource (リソース)\]**​ を選択します。
    
    リソースは、CloudHub、ハイブリッド、Runtime Fabric デプロイメントで実行されている Mule アプリケーションです。
2. ダウンロードするデータの日付を指定します (​`08/31/2018`​ など)。
3. 調査するログデータを見つけてダウンロードします。

特定の日付のデータを使用できない場合、その日にアプリケーションが実行されなかったか、会社にログまたはアーカイブサービスのサブスクリプションがなかったか、その時点ではアプリケーションが存在しなかった可能性があります。

## [](#関連情報)関連情報

[Anypoint Monitoring のログ](https://docs.mulesoft.com/jp/monitoring/logs)