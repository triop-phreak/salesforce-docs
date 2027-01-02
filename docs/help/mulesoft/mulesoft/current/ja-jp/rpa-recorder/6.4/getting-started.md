---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cbaf0f242841e5634d2ab9e1f0d2fc6907256489c3b703a72559d6f1e87a8e7a
title: RPA Recorder のインストールおよび起動
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-recorder/6.4/getting-started.md
canonical_url: https://docs.mulesoft.com/jp/rpa-recorder/6.4/getting-started
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f027de57c43ca3ccf4896e4bf7a4f54c5dcbfe03ed988df451de9af002cec954
description: MuleSoft Documentation Site
products:
  - RPA Recorder
release: "6.4"
latest: false
---
# RPA Recorder のインストールおよび起動

RPA Recorder をインストールするには、インストーラーを手動でダウンロードして実行するか、または RPA Manager からレコーダーを開始することで、RPA Recorder をダウンロードしてインストールするためのリンクを表示します。

## [](#rpa-recorder-をインストールする)RPA Recorder をインストールする

RPA Recorder の最新のインストーラーを RPA Manager の​**ホーム**​ページからダウンロードします。

レコーディング機能を開始したときに RPA Manager に表示されるメッセージから RPA Recorder をインストールすることもできます。

![RPA Recorder のダウンロードメッセージ](/mulesoft/current/ja-jp/rpa-recorder/6.4/_images/download-rpa-recorder-message.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">RPA Recorder をダウンロードする前に、RPA Manager でポップアップを有効にしてください。</td></tr></tbody></table>

## [](#rpa-recorder-を起動する)RPA Recorder を起動する

RPA Recorder は、​_スタンドアロン_​アプリケーションとして、または ​_RPA Manager_​ から起動できます。

- **スタンドアロン**
    
    **\[Start (開始)\]**​ メニューからアプリケーションを開くか、またはアプリケーションの実行ファイルを開いて RPA Recorder を起動します。RPA Recorder をスタンドアロンアプリケーションとして起動した場合は:
    
    - RPA Recorder は、RPA Manager のログイン情報を要求せずにレコーディングを開始します。
    - レコーディングを RPA Manager にアップロードすることはできず、ローカルに保存することしかできません。
- **RPA Manager**
    
    RPA Recorder を起動するには、RPA Manager で ​**\[BPMN を記録\]**​ アイコン (​![「BPMN を記録」 アイコン](/mulesoft/current/ja-jp/rpa-recorder/6.4/_images/record-bpmn-icon.png)​) をクリックします。RPA Recorder を RPA Manager から起動した場合は:
    
    - RPA Recorder は、ログインとレコーディングの開始に RPA Manager のログイン情報を必要とします。
    - レコーディングを RPA Manager にアップロードできます。

### [](#anypoint-を使用して-rpa-recorder-にログインする)Anypoint を使用して RPA Recorder にログインする

組織で Anypoint Identity Access Management (IAM) をサポートしている場合のログイン手順は、次のとおりです。

1. RPA Manager で \[Record BPMN (BPMN をレコーディング)\] アイコン (​![「Record BPMN (BPMN をレコーディング)」 アイコン](/mulesoft/current/ja-jp/rpa-recorder/6.4/_images/record-bpmn-icon.png)​) をクリックして RPA Recorder を開きます。
2. ユーザー認証用の MuleSoft Anypoint ログイン情報を入力します。

![RPA Recorder Anypoint のログイン画面](/mulesoft/current/ja-jp/rpa-recorder/6.4/_images/anypoint-login.png)

RPA Recorder からログアウトするには ​**\[Logout (ログアウト)\]**​ アイコン (​![「Logout (ログアウト)」 アイコン](/mulesoft/current/ja-jp/rpa-recorder/6.4/_images/logout-icon.png)​) をクリックします。

Unresolved include directive in modules/ROOT/pages/getting-started.adoc - include::rpa-home::partial$anypoint-sso.adoc\[\]

### [](#rpa-recorder-にログインする-レガシー)RPA Recorder にログインする (レガシー)

組織で Anypoint IAM をサポートしていない場合のログイン手順は、次のとおりです。

1. RPA Manager で \[Record BPMN (BPMN をレコーディング)\] アイコン (​![「Record BPMN (BPMN をレコーディング)」 アイコン](/mulesoft/current/ja-jp/rpa-recorder/6.4/_images/record-bpmn-icon.png)​) をクリックして RPA Recorder を開きます。
2. ユーザー認証用のログイン情報を入力します。

![RPA Recorder のレガシーログイン画面](/mulesoft/current/ja-jp/rpa-recorder/6.4/_images/rpa-recorder-login.png)

RPA Recorder からログアウトするには ​**\[Logout (ログアウト)\]**​ アイコン (​![「Logout (ログアウト)」 アイコン](/mulesoft/current/ja-jp/rpa-recorder/6.4/_images/logout-icon.png)​) をクリックします。

## [](#プロセスのレコーディングに関する考慮事項)プロセスのレコーディングに関する考慮事項

RPA Recorder でプロセスをレコーディングする場合には、キャプチャしたイベントの正確さと堅牢性ができるだけ高くなるように、以下のシナリオを考慮してください。

- **システム管理者として開始するアプリケーションをレコーディングする**
    
    - システム管理者としてアプリケーションを実行する必要があるプロセスをキャプチャする場合は、RPA Recorder をシステム管理者として実行する必要があります。そうしないと、RPA Recorder はアプリケーションからのイベントをキャプチャできません。
    - RPA Manager からシステム管理者として RPA Recorder を起動することはできないため、このプロセスは、実行ファイルまたはショートカットを右クリックして ​**\[管理者として実行\]**​ を選択することで、RPA Recorder をスタンドアロンモードで起動した場合にのみ有効です。
- **1 つの画面を使用してプロセスをレコーディングする**
    
    - 複数のモニターを使用している場合は、RPA Recorder に​**レコーディングツールバー**​が表示されている画面のみを使用してプロセス全体をキャプチャします。
    - レコーディング中の問題を防止するため、別の画面でアプリケーションを開いたり、画面間でウィンドウを移動したりしないでください。
- **レコーディング中にシステム設定を変更しない**
    
    - キャプチャしたイベントの正確さを保証するため、プロセスのレコーディング中はシステム設定 (特に解像度やスケーリングなどの表示設定) を変更しないでください。

## [](#関連情報)関連情報

- [ユーザーインターフェース](https://docs.mulesoft.com/jp/rpa-recorder/6.4/user-interface#settings)