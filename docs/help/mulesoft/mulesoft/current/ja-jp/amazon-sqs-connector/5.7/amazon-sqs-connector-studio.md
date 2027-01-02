---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5cb45bf8b2d13840bc39eed3ce7e35cb891b57ad1c48c6539f27e1efd899377d
title: Amazon SQS Connector 5.7 Studio 設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-sqs-connector/5.7/amazon-sqs-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/amazon-sqs-connector/5.7/amazon-sqs-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 730af5a12b2789cbca336e720f8f5a2b93c4120a1dc33dd9cf6b75743fe813a7
description: MuleSoft Documentation Site
products:
  - Amazon SQS Connector
release: "5.7"
latest: false
---
# Amazon SQS Connector 5.7 Studio 設定

Anypoint Studio でコネクタを設定する手順は、次のとおりです。

1. コネクタをインストールします。
2. コネクタの入力元を設定します。
3. コネクタを設定します。

## [](#コネクタをインストールする)コネクタをインストールする

コネクタをインストールして Studio プロジェクトに追加します。Anypoint Studio には、コネクタをインストールする 2 つの方法があります。

- Studio タスクバーで Exchange アプリケーションを使用する。
- \[Mule Palette (Mule パレット)\] ビューで Exchange アイコンを使用する。

### [](#studio-タスクバーからコネクタをインストールする)Studio タスクバーからコネクタをインストールする

1. Studio で Mule プロジェクトを作成します。
2. Studio タスクバーの左上にある Exchange アイコン ​**(X)**​ をクリックします。
3. Exchange で、​**\[Login (ログイン)\]**​ をクリックし、Anypoint Platform のユーザー名とパスワードを指定します。
4. Exchange で、「​`Amazon SQS`​」を検索します。
5. **\[Amazon SQS\]**​ を選択します。
6. **\[Add to project (プロジェクトに追加)\]**​ をクリックします。
7. 画面の指示に従ってコネクタをインストールします。

### [](#mule-palette-mule-パレット-ビューからコネクタをインストールする)\[Mule Palette (Mule パレット)\] ビューからコネクタをインストールする

1. Studio で Mule プロジェクトを作成します。
2. \[Mule Palette (Mule パレット)\] ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「​`Amazon SQS`​」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、そのコネクタ名をクリックします。
5. **\[Add (追加)\]**​ をクリックします。
6. **\[Finish (完了)\]**​ をクリックします。

## [](#入力元の設定)入力元の設定

HTTP リスナーやスケジューラーをして、コネクタの入力元 (コネクタ操作など) を設定します。

クラスターモードで Receive Messages 入力元を使用しており、プライマリノードのみでメッセージを受信する場合は、​**\[Receive messages\]**​ タブの ​`[Advanced (詳細)]`​ サブタブの ​`[Primary node only (プライマリノードのみ)]`​ チェックボックスをオンにします。詳細は、​[「クラスターモードでのメッセージの受信」](https://docs.mulesoft.com/jp/amazon-sqs-connector/5.7/amazon-sqs-connector-config-topics#node-behavior)​を参照してください。

## [](#コネクタの設定)コネクタの設定

Mule アプリケーションで Amazon SQS Connector を使用するには、アプリケーションのすべての Amazon SQS Connector で使用できるグローバル要素を設定します。

1. コネクタの操作を Studio キャンバスにドラッグします。
2. コネクタのグローバル要素を作成するには、キャンバスの下部にある ​**\[Global Elements (グローバル要素)\]**​ タブをクリックし、​**\[Create (作成)\]**​ をクリックします。
3. **\[Choose Global Type (グローバル種別の選択)\]**​ ウィンドウで、​**\[Connector Configuration (コネクタ設定)\]**​ を展開し、​**\[Amazon SQS Configuration (Amazon SQS 設定)\]**​ を選択します。
    
    ![コネクタのグローバル要素の選択](/mulesoft/current/ja-jp/amazon-sqs-connector/5.7/_images/amazon-sqs-studio-select-global.png)
4. **\[OK\]**​ をクリックします。
5. グローバル要素のプロパティを指定します。
    
    ログイン情報をグローバル設定プロパティに入力するか、それらの値を含むプロジェクトファイルの ​`src`​ フォルダー内にあるファイルの設定を参照することができます。メンテナンスの簡略化とプロジェクトの再利用性の向上のために、設定ファイルを使用します。
    
    ![グローバル要素の設定](/mulesoft/current/ja-jp/amazon-sqs-connector/5.7/_images/amazon-sqs-studio-global-config-new.png)
6. パラメーターを次のように設定します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">設定の参照に使用される名前。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Session Token (セッショントークン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一時的なセキュリティログイン情報を検証するために使用するセッショントークン。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Access Key (アクセスキー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アカウントを所有するユーザーを一意に識別する英数字のテキスト文字列</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Secret Key (シークレットキー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パスワードの役割を果たすキー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Try AWS Credentials Provider Chain (AWS ログイン情報プロバイダーチェーンを試す)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一時的なログイン情報を使用するかどうかを制御するドロップダウンメニュー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Region Endpoint (リージョンエンドポイント)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求を処理するリージョンエンドポイント。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Default Global URL (デフォルトのグローバル URL)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アクションを実行する Amazon SQS キューの URL。</p></td>
</tr>
</tbody>
</table>
    
    グローバル要素の ​**\[Default Global Queue URL (デフォルトのグローバルキュー URL)\]**​ 項目でキュー URL が指定されている場合、コネクタは自動的にキューを作成し、このキューの URL を指定された値に設定します。グローバル要素を参照するすべての Amazon SQS メッセージプロセッサーは、このキュー URL を使用してを操作を実行します。
    
    フローの特定のメッセージプロセッサーで別のキュー URL を参照するには、メッセージプロセッサーの ​`Queue URL`​ 属性を使用して操作を実行します。
7. **\[Proxy (プロキシ)\]**​ タブをデフォルトのエントリのままにします。
8. **\[Test Connection (接続をテスト)\]**​ をクリックして、グローバル設定のパラメーターが正しいことと、Mule から Amazon SQS のインスタンスに正常に接続できることを確認します。
9. **\[OK\]**​ をクリックします。

## [](#次のステップ)次のステップ

Studio でコネクタを設定したら、​[「追加設定情報」](https://docs.mulesoft.com/jp/amazon-sqs-connector/5.7/amazon-sqs-connector-config-topics)​トピックで詳細な設定手順を参照してください。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)