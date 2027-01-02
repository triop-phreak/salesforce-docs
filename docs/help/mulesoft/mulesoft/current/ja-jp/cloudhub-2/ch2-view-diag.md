---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6f8f0cb5f7023de6785077c22a0f20d55deb041cac1d261b9f23fb340541bedc
title: デプロイ済みアプリケーションの診断データの表示
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/ch2-view-diag.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/ch2-view-diag
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d2ca2af07a99e5e873820a169b893596f29c303b6e3f2f2e782bae60e749d883
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# デプロイ済みアプリケーションの診断データの表示

レプリカ内のすべてのスレッドのスナップショットであるスレッドダンプを実行できます。 スレッドダンプはサーバーの現在の状態を示し、デバッグとサポートに役立ちます。

CloudHub 2.0 は、スレッドダンプを 30 日間または最大 100 MB 保持します。

## [](#スレッドダンプを実行する)スレッドダンプを実行する

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">スレッドダンプを実行するには、アプリケーションが実行されている必要があります。</td></tr></tbody></table>

スレッドダンプを実行する手順は、次のとおりです。

1. Anypoint Platform から、​**\[Runtime Manager\]**​ > ​**\[Applications (アプリケーション)\]**​ を選択します。
2. アプリケーション名をクリックします。
3. ナビゲーションメニューで ​**\[Diagnostics (診断)\]**​ をクリックします。
4. **\[Run Thread Dump (スレッドダンプを実行)\]**​ をクリックし、ドロップダウンリストからスレッドダンプをトリガーするアクティブなレプリカを選択します。
    
    ![\[Diagnostics (診断)\] タブの \[Run Thread Dump (スレッドダンプを実行)\] ボタン](_images/ch2-thread-dump-run.png)
    
    CloudHub 2.0 によりスレッドダンプが実行され、最新のスレッドダンプがリストの一番上に表示されます。
    
    スレッドダンプをダウンロードする準備ができたときに、​**\[Download (ダウンロード)\]**​ ボタンが使用可能になります。

## [](#過去のスレッドダンプを表示してダウンロードする)過去のスレッドダンプを表示してダウンロードする

過去のスレッドダンプを表示する手順は、次のとおりです。

1. Anypoint Platform から、​**\[Runtime Manager\]**​ > ​**\[Applications (アプリケーション)\]**​ を選択します。
2. アプリケーション名をクリックします。
3. ナビゲーションメニューで ​**\[Diagnostics (診断)\]**​ をクリックします。
    
    このページには、過去のスレッドダンプが表示されます。
    
    ![\[Diagnostics (診断)\] タブのスレッドダンプ](_images/ch2-thread-dumps.png)
    
    - スレッドダンプに関連付けられたデプロイメントとレプリカのログを表示するには、​**\[Replica (レプリカ)\]**​ 列の ​**\[View Logs (ログを表示)\]**​ リンク (1) をクリックします。
    - スレッドダンプをダウンロードするには、​**\[Download (ダウンロード)\]**​ ボタン (2) をクリックします。

CloudHub 2.0 により、診断出力が 16 進形式でテキストファイルに保存されます (例: `5b181bef-b61c-524c-a0c8-698592977954_2022-07-20T15-06-27D`​)。診断ファイルを表示するには、テキストエディターを使用します。

## [](#関連情報)関連情報

- [デプロイ済みアプリケーションのログデータの表示](https://docs.mulesoft.com/jp/cloudhub-2/ch2-view-logs)