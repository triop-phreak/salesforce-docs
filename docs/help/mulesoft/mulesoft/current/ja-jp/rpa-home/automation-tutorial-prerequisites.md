---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 455584b7c3c87b4b15f19c993b9fdbdd775d101a139d5ceca5dec79c126df093
title: ステップ 1.自動化を作成するための前提条件
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/automation-tutorial-prerequisites.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/automation-tutorial-prerequisites
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c849f708e4e1915d3d600221cbe3a9bd59f00fdb7aec24a869ef7987b3881923
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
# ステップ 1.自動化を作成するための前提条件

自動化の作成を開始する前に、必要なツールとアクセス権があることを確認してください。

- **ユーザーアカウントと権限**​
    
    - RPA Manager にアクセスするユーザーアカウント
        
        RPA Manager ユーザーを持っていない場合は、組織のシステム管理者に次の権限があるログイン情報をセットアップするよう要求します。
        
        - 自動化モジュールにアクセスする十分な権限
        - さまざまなプロジェクトフェーズを管理する十分な権限
        - **「Project Management (プロジェクト管理)」**​権限
        - **「Builder Usage (Builder の使用)」**​権限
            
            [User Management](https://docs.mulesoft.com/jp/rpa-manager/usermanagement-overview)​ モジュールでは、ユーザー権限を設定できます。
    - MuleSoft Composer にアクセスするユーザーアカウント
        
        Composer ユーザーを持っていない場合は、組織のシステム管理者にログイン情報をセットアップするよう要求します。
    - MuleSoft Composer と MuleSoft RPA を接続するための RPA API キー
        
        手順は、​[「ユーザーの API キーを作成する」](https://docs.mulesoft.com/jp/rpa-manager/usermanagement-connect#create-an-api-key-for-a-user)​を参照してください。
    - MuleSoft RPA で使用するために \[Access Management (アクセス管理)\] で設定された接続アプリケーション
        
        接続アプリケーションを作成して設定する手順は、​[「\[Access Management (アクセス管理)](https://docs.mulesoft.com/jp/rpa-home/publish-process-automation-exchange#configure-connected-app-rpa) で接続アプリケーションを設定する」\]​を参照してください。
- **システムにインストールされた RPA アプリケーション**
    
    - RPA Builder が環境内でインストールおよび設定済み
        
        インストールおよび設定の手順については、​[「RPA Builder のインストールおよび設定」](https://docs.mulesoft.com/rpa-builder/latest/install-and-configure)​を参照してください。
    - RPA Recorder が環境内でインストールおよび設定済み
        
        インストールおよび設定の手順については、​[「RPA Recorder のインストールおよび起動」](https://docs.mulesoft.com/rpa-recorder/latest/getting-started)​を参照してください。
    - RPA Bot が環境内でインストールおよび設定済み
        
        インストールおよび設定の手順については、​[「RPA Bot のインストール」](https://docs.mulesoft.com/rpa-bot/latest/installation)​および​[「RPA Bot の設定」](https://docs.mulesoft.com/rpa-bot/latest/configuration)​を参照してください。
        
        - 必ず、RPA Bot Configurator ツールで ​[\[Secure Session (セキュアセッション)](https://docs.mulesoft.com/rpa-bot/latest/configuration#secure-session)\]​ を設定してください。

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">ブラウザーウィンドウを 2 つ開いて、片方で手順を参照しながら、他方で作業を実行しましょう。</td></tr></tbody></table>

## [](#次のステップ)次のステップ

必要なアプリケーションおよびログイン情報を使用して環境をセットアップしたら、自動化のプロセスの評価を開始する準備は完了です。

[「ステップ 2: 自動化のプロセスの評価」](https://docs.mulesoft.com/jp/rpa-home/automation-tutorial-evaluate)​に進む

## [](#関連情報)関連情報

- [ユーザー管理](https://docs.mulesoft.com/jp/rpa-manager/usermanagement-overview)
- [ハードウェアおよびソフトウェアの要件](https://docs.mulesoft.com/jp/rpa-home/hardware-software-requirements)