---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2e62099d92371e3f4aabc57862450866211790faf22af552edbe89ea0a6af94a
title: Anypoint Studio を使用した A2A Connector 0.1.0-BETA の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/a2a-connector/0.1/a2a-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/a2a-connector/0.1/a2a-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7e9b9a27ecfe4aea15d9b656d260b08c2c68e501a3c6502cdac8fa779336b9db
description: MuleSoft Documentation Site
products:
  - A2A Connector
release: "0.1"
latest: false
---
# Anypoint Studio を使用した A2A Connector 0.1.0-BETA の設定

Unresolved include directive in modules/ROOT/pages/a2a-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

## [](#create-mule-project)Mule プロジェクトを作成する

Unresolved include directive in modules/ROOT/pages/a2a-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

Unresolved include directive in modules/ROOT/pages/a2a-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

## [](#configure-source)ソースの設定

Unresolved include directive in modules/ROOT/pages/a2a-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\] 次のソースのいずれかを A2A Connector で使用するように設定できます。

- **Task Listener**
    
    このソースは HTTP リスナーの拡張です。メッセージや API コールなど、エージェントに向けられた受信タスクをリスンします。
    
    Unresolved include directive in modules/ROOT/pages/a2a-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

Unresolved include directive in modules/ROOT/pages/a2a-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

## [](#add-connector-operation)フローにコネクタの操作を追加する

Unresolved include directive in modules/ROOT/pages/a2a-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

## [](#configure-global-element)コネクタのグローバル要素を設定する

Unresolved include directive in modules/ROOT/pages/a2a-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

Unresolved include directive in modules/ROOT/pages/a2a-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

Unresolved include directive in modules/ROOT/pages/a2a-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

1. **\[General (一般)\]**​ タブの ​**\[Connection (接続)\]**​ で、設定する認証方式を選択します。
    
    - [Expression or Bean Reference (式または bean 参照)](#expression-or-bean-ref)
    - [基本認証](#basic_authentication)
    - [Digest (ダイジェスト)](#digest)
    - [NTLM](#ntlm)

Unresolved include directive in modules/ROOT/pages/a2a-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

### [](#expression-or-bean-ref)Expression or Bean Reference (式または bean 参照)

DataWeave 式または bean 参照を使用して、認証を定義します。

**\[Global Element Properties (グローバル要素のプロパティ)\]**​ 画面に認証情報を入力します。

1. **\[General (一般)\] > \[Authentication (認証)\] > \[Expression or Bean reference (式または bean 参照)\]**​ を選択して、DataWeave 式を入力します。
2. **\[OK\]**​ をクリックします。

### [](#basic_authentication)基本認証

基本認証は、クライアントがユーザー名とパスワードを HTTP 認証ヘッダー内のプレーンテキスト (Base64 でエンコード) で送信するシンプルな (安全性が低い) 認証スキームです。

**\[Global Element Properties (グローバル要素のプロパティ)\]**​ 画面に基本認証情報を入力します。

1. **\[General (一般)\] > \[Authentication (認証)\] > \[Basic authentication (基本認証)\]**​ を選択して、次の項目に入力するか設定します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">ユーザーアクション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Username (ユーザー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>セッションの初期化に使用するユーザー名。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザーの認証に使用するパスワード。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Preemptive (プリエンプティブ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>true に設定すると、クライアントはサーバーがクライアントにチャレンジ (401 未承認) するのを待たずに、認証ログイン情報 (ユーザー名とパスワード) をサーバーへの初期 HTTP 要求と共に送信します。</p>
</div></div></td>
</tr>
</tbody>
</table>
2. **\[OK\]**​ をクリックします。

### [](#digest)Digest (ダイジェスト)

ダイジェストは、チャレンジレスポンスメカニズムを使用してパスワードをプレーンテキストで送信することを回避する、HTTP 認証スキームです。

**\[Global Element Properties (グローバル要素のプロパティ)\]**​ 画面にダイジェスト認証情報を入力します。

1. **\[General (一般)\] > \[Authentication (認証)\] > \[Digest authentication (ダイジェスト認証)\]**​ を選択して、次の項目に入力するか設定します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">ユーザーアクション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Username (ユーザー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>セッションの初期化に使用するユーザー名。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザーの認証に使用するパスワード。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Preemptive (プリエンプティブ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>true に設定すると、クライアントはサーバーがクライアントにチャレンジ (401 未承認) するのを待たずに、認証ログイン情報 (ユーザー名とパスワード) をサーバーへの初期 HTTP 要求と共に送信します。</p>
</div></div></td>
</tr>
</tbody>
</table>
2. **\[OK\]**​ をクリックします。

### [](#ntlm)NTLM

NTLM 認証は、主に Windows 環境で使用される Microsoft 認証プロトコルです。チャレンジレスポンスメカニズムを使用し、ネットワーク認証で一般的に使用されます。

**\[Global Element Properties (グローバル要素のプロパティ)\]**​ 画面に NTLM 認証情報を入力します。

1. **\[General (一般)\] > \[Authentication (認証)\] > \[Ntlm authentication (NTLM 認証)\]**​ を選択して、次の項目に入力するか設定します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">ユーザーアクション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Domain (ドメイン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロキシドメインの名前。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Workstation (ワークステーション)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロキシワークステーションの名前。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Username (ユーザー名)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>セッションの初期化に使用するユーザー名。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Password (パスワード)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザーの認証に使用するパスワード。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Preemptive (プリエンプティブ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>true に設定すると、クライアントはサーバーがクライアントにチャレンジ (401 未承認) するのを待たずに、認証ログイン情報 (ユーザー名とパスワード) をサーバーへの初期 HTTP 要求と共に送信します。</p>
</div></div></td>
</tr>
</tbody>
</table>
2. **\[OK\]**​ をクリックします。

## [](#configure-other-fields)その他のコネクタ項目の設定

Unresolved include directive in modules/ROOT/pages/a2a-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

## [](#view-app-log)アプリケーションログの表示

Unresolved include directive in modules/ROOT/pages/a2a-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]

## [](#関連情報)関連情報

Unresolved include directive in modules/ROOT/pages/a2a-connector-studio.adoc - include::connectors::partial$t-studio-partial.adoc\[\]