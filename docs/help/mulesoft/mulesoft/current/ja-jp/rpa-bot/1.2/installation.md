---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 093adc5fec4034add537b04b5c860fccc23c6378ac5c9423b98838ce2c553a5f
title: RPA Bot のインストール
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-bot/1.2/installation.md
canonical_url: https://docs.mulesoft.com/jp/rpa-bot/1.2/installation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b50a4c486b055cf4433c801114f9d2a72b2698be7e3f92343954f152b1af061f
description: MuleSoft Documentation Site
products:
  - RPA Bot
release: "1.2"
latest: false
---
# RPA Bot のインストール

RPA Bot をインストールする前に、環境がハードウェアおよびソフトウェアの最小要件を満たしていることを確認してください。ボットをダウンロードしてインストールしたら、RPA Bot コンフィグレーターアプリケーションを実行して、その接続とデフォルト設定を定義します。

## [](#rpa-bot-をダウンロードしてインストールする)RPA Bot をダウンロードしてインストールする

RPA Bot をダウンロードしてインストールする手順は、次のとおりです。

管理者としてセットアップをインストールできない場合、\[User Account Control (ユーザーアカウント制御)\] 設定を ​**\[Never notify (通知しない)\]**​ に設定します。これを行わない場合、セキュアセッションを確立できず、自動化が失敗します。

1. RPA Manager の ​**\[ホーム\]**​ ページから最新の RPA Bot インストーラーをダウンロードします。
2. インストールを開始するには、セットアップファイルを右クリックし、​**\[管理者として実行\]**​ を選択します。
3. 次の詳細を入力します。
    
    - **RPA Manager connection protocol (RPA Manager 接続プロトコル)**
        
        RPA Bot が RPA Manager との接続に使用するプロトコル。
        
        ![RPA Bot インストーラーウィンドウ](/mulesoft/current/ja-jp/rpa-bot/1.2/_images/bot-install-https.png)
    - **RPA Manager connection address (RPA Manager 接続アドレス)**
        
        RPA Manager の接続先のサーバー名またはアドレス。これは、RPA Manager へのアクセスに使用する URL と同じです。例: `https://myInstance.rpa.mulesoft.com/`​。
        
        ![使用する RPA Manager のアドレスを求める RPA Bot インストーラーウィンドウ](/mulesoft/current/ja-jp/rpa-bot/1.2/_images/bot-install-rpa-manager.png)
    - **APIKey for the bot (ボットの APIKey)**
        
        このボットで使用する API キー。 RPA Manager で作成された任意の API キーを使用します。
        
        ![使用する APIKey を求める RPA Bot インストーラーウィンドウ](/mulesoft/current/ja-jp/rpa-bot/1.2/_images/bot-install-api-key.png)
        
        API キーがない場合は、作成の手順について、​[「API キーを管理する」](https://docs.mulesoft.com/jp/rpa-manager/botmanagement-support#manage-api-keys)​を参照してください。
4. 完了するまでインストールプロセスを続行し、システムを再起動します。

## [](#関連情報)関連情報

- [ハードウェアおよびソフトウェアの要件](https://docs.mulesoft.com/jp/rpa-bot/1.2/hardware-software-requirements)
- [RPA Bot の設定](https://docs.mulesoft.com/jp/rpa-bot/1.2/configuration)