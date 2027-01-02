---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 52a7eae41835f44516b16f14688179f4d68a0cca32bbfe24cfc83976c12df961
title: RPA Bot のインストール
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-bot/1.0/installation.md
canonical_url: https://docs.mulesoft.com/jp/rpa-bot/1.0/installation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3ce40b6bc35f4d13322aea62d640fc792718c2f53216455debb72c1ccf06cc51
description: MuleSoft Documentation Site
products:
  - RPA Bot
release: "1.0"
latest: false
---
# RPA Bot のインストール

RPA Bot をインストールする前に、環境がハードウェアおよびソフトウェアの最小要件を満たしていることを確認してください。ボットをダウンロードしてインストールしたら、RPA Bot コンフィグレーターアプリケーションを実行して、その接続とデフォルト設定を定義します。

## [](#rpa-bot-をダウンロードしてインストールする)RPA Bot をダウンロードしてインストールする

RPA Bot をダウンロードしてインストールする手順は、次のとおりです。

システム管理者としてセットアップをインストールできない場合、\[User Account Control (ユーザーアカウント制御)\] 設定を \*\[Never notify (通知しない)\] に設定する必要があります。これを行わない場合、セキュアセッションを確立できず、自動化が中断します。

1. RPA Manager の ​**\[Home (ホーム)\]**​ ページから最新の RPA Bot インストーラーをダウンロードします。
2. セットアップファイルを右クリックし、​**\[Run as administrator (管理者として実行)\]**​ を選択してインストールを開始します。
3. インストール時に次の詳細を指定します。
    
    - **RPA Manager connection protocol (RPA Manager 接続プロトコル)**
        
        RPA Bot が RPA Manager との接続に使用するプロトコル。
        
        ![RPA Bot インストーラーウィンドウ](/mulesoft/current/ja-jp/rpa-bot/1.0/_images/bot-install-https.png)
    - **RPA Manager connection address (RPA Manager 接続アドレス)**
        
        RPA Manager の接続先のサーバー名またはアドレス。これは、RPA Manager へのアクセスに使用する URL と同じです。例: `https://myInstance.rpa.mulesoft.com/`​。
        
        ![使用する RPA Manager のアドレスを求める RPA Bot インストーラーウィンドウ](/mulesoft/current/ja-jp/rpa-bot/1.0/_images/bot-install-rpa-manager.png)
    - **APIKey for the bot (ボットの APIKey)**
        
        このボットで使用する APIKey。 RPA Manager で作成されたいずれかの APIKey を使用します。
        
        ![使用する APIKey を求める RPA Bot インストーラーウィンドウ](/mulesoft/current/ja-jp/rpa-bot/1.0/_images/bot-install-api-key.png)
        
        APIKey がない場合は、作成の手順について、​[「API キーを管理する」](https://docs.mulesoft.com/jp/rpa-manager/botmanagement-support#manage-api-keys)​を参照してください。
4. 完了するまでインストールプロセスを続行し、システムを再起動します。

## [](#関連情報)関連情報

- [ハードウェアおよびソフトウェアの要件](https://docs.mulesoft.com/jp/rpa-bot/1.0/hardware-software-requirements)
- [RPA Bot の設定](https://docs.mulesoft.com/jp/rpa-bot/1.0/configuration)