---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6b9205ba5247c72a401ac2127da6daa3d099ad396d12a247e258d7c87025d572
title: RPA Recorder のインストールおよび起動
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-recorder/6.0/getting-started.md
canonical_url: https://docs.mulesoft.com/jp/rpa-recorder/6.0/getting-started
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1d0824cb8fe177330c4b208545b09974ecfd4dc6760aa9e0a297a6e81ef998e5
description: MuleSoft Documentation Site
products:
  - RPA Recorder
release: "6.0"
latest: false
---
# RPA Recorder のインストールおよび起動

RPA Recorder をインストールするには、インストーラーを手動でダウンロードして実行するか、または RPA Manager からレコーダーを開始することで、RPA Recorder をダウンロードしてインストールするためのリンクを表示します。

## [](#rpa-recorder-をインストールする)RPA Recorder をインストールする

RPA Recorder の最新のインストーラーを RPA Manager の​**ホーム**​ページからダウンロードします。

レコーディング機能を開始したときに RPA Manager に表示されるメッセージから RPA Recorder をインストールすることもできます。

![RPA Recorder のダウンロードメッセージ](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/download-rpa-recorder-message.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">RPA Recorder をダウンロードする前に、RPA Manager でポップアップを有効にしてください。</td></tr></tbody></table>

## [](#rpa-recorder-を起動する)RPA Recorder を起動する

RPA Recorder は、​_スタンドアロン_​アプリケーションとして、または ​_RPA Manager_​ から起動できます。

- **スタンドアロン**
    
    **\[Start (開始)\]**​ メニューからアプリケーションを開くか、またはアプリケーションの実行ファイルを開いて RPA Recorder を起動します。RPA Recorder をスタンドアロンアプリケーションとして起動した場合は:
    
    - RPA Recorder は、RPA Manager のログイン情報を要求せずにレコーディングを開始します。
    - レコーディングを RPA Manager にアップロードすることはできず、ローカルに保存することしかできません。
- **RPA Manager**
    
    RPA Manager で ​**\[Record BPMN (BPMN をレコーディング)\]**​ アイコン (​![「Record BPMN (BPMN をレコーディング)」 アイコン](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/record-bpmn-icon.png)​) をクリックします。RPA Recorder を RPA Manager から起動した場合は:
    
    - RPA Recorder は、ログインとレコーディングの開始に RPA Manager のログイン情報を必要とします。
    - レコーディングを RPA Manager にアップロードできます。

### [](#rpa-recorder-へのログイン)RPA Recorder へのログイン

RPA Manager で \[Record BPMN (BPMN をレコーディング)\] アイコン (​![「Record BPMN (BPMN をレコーディング)」 アイコン](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/record-bpmn-icon.png)​) をクリックして RPA Recorder を起動してから:

1. RPA Recorder を開きます。
2. ユーザー認証用のログイン情報を入力します。

![RPA ログアウト画面](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/rpa-logout-screen.png)

RPA Recorder からログアウトするには ​**\[Logout (ログアウト)\]**​ アイコン (​![「Logout (ログアウト)」 アイコン](/mulesoft/current/ja-jp/rpa-recorder/6.0/_images/logout-icon.png)​) をクリックします。

## [](#関連情報)関連情報

- [ユーザーインターフェース](https://docs.mulesoft.com/jp/rpa-recorder/6.0/user-interface#settings)