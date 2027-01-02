---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a9575d873367071c098fad6d86a4610b66b75735d3db293340104749e6637333
title: Amazon S3 Studio 設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-s3-connector/5.6/amazon-s3-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/amazon-s3-connector/5.6/amazon-s3-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b0c09fefd0a7f68bc1f8af2417e01a8d1279d1c862cdb24b6fae9cd0745278cf
description: MuleSoft Documentation Site
products:
  - Amazon S3 Connector
release: "5.6"
latest: false
---
# Amazon S3 Studio 設定

Anypoint Studio でコネクタを設定する手順は、次のとおりです。

1. Studio プロジェクトにコネクタを追加します。
2. コネクタの入力元を設定します。
3. コネクタを設定します。

## [](#プロジェクトへのコネクタの追加)プロジェクトへのコネクタの追加

Anypoint Studio には、Studio プロジェクトにコネクタを追加する 2 つの方法があります。Studio タスクバーの Exchange ボタンから追加するか、\[Mule Palette (Mule パレット)\] ビューから追加します。

### [](#exchange-を使用してコネクタを追加する)Exchange を使用してコネクタを追加する

1. Studio で Mule プロジェクトを作成します。
2. Studio タスクバーの左上にある Exchange アイコン ​**(X)**​ をクリックします。
3. Exchange で、​**\[Login (ログイン)\]**​ をクリックし、Anypoint Platform のユーザー名とパスワードを指定します。
4. Exchange で、「S3」を検索します。
5. コネクタを選択して ​**\[Add to project (プロジェクトに追加)\]**​ をクリックします。
6. 画面の指示に従ってコネクタをインストールします。

### [](#studio-でコネクタに追加する)Studio でコネクタに追加する

1. Studio で Mule プロジェクトを作成します。
2. \[Mule Palette (Mule パレット)\] ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「S3」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、このコネクタの名前をクリックします。
5. **\[Add (追加)\]**​ をクリックします。
6. **\[Finish (完了)\]**​ をクリックします。

## [](#入力元の設定)入力元の設定

コネクタ操作、HTTP Connector、スケジューラーなど、Amazon S3 Connector の入力元を設定します。

コネクタの次の操作を Studio キャンバスの ​**\[Source (ソース)\]**​ 領域に配置できます。

- **On Deleted Object**​ Amazon S3 オブジェクトが削除されたときにアプリケーションへのアクセスを開始する。
- **On New Object**​ Amazon S3 オブジェクトが作成されたときにアプリケーションへのアクセスを開始する。

## [](#amazon-s3-connector-を設定する)Amazon S3 Connector を設定する

このコネクタを設定する手順は、次のとおりです。

1. コネクタのグローバル要素を作成するには、キャンバスの下部にある ​**\[Global Elements (グローバル要素)\]**​ タブをクリックし、​**\[Create (作成)\]**​ をクリックします。
2. **\[Choose Global Type (グローバル種別の選択)\]**​ ウィンドウで、​**\[Connector Configuration (コネクタ設定)\]**​ を展開し、​**\[Amazon S3 Configuration (Amazon S3 設定)\]**​ をクリックします。
3. **\[OK\]**​ をクリックします。
4. **\[Amazon S3 Configuration (Configuration) (Amazon S3 設定 (設定))\]**​ を選択し、​**\[Edit (編集)\]**​ をクリックします。
5. グローバル要素のプロパティを指定します。
    
    ![「Global Element Properties (グローバル要素のプロパティ)」](/mulesoft/current/ja-jp/amazon-s3-connector/5.6/_images/amazon-s3-01.png)
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">パラメーター</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コネクタインスタンスの参照に使用される名前。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Access Key (アクセスキー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS アカウントを所有するユーザーを一意に識別する英数字のテキスト文字列。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Secret Key (シークレットキー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パスワードの役割を果たすキー。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Try Default AWS Credentials Provider Chain (デフォルトの AWS ログイン情報プロバイダーチェーンを試す)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一時的なログイン情報を使用するかどうかを示します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Region Endpoint (リージョンエンドポイント)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Web サービスの URL エントリポイント。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Session Token (セッショントークン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一時的なセキュリティログイン情報を検証するために使用するセッショントークン。</p></td>
</tr>
</tbody>
</table>
    
    ログイン情報をグローバル設定プロパティに入力するか、それらの値を含むプロジェクトファイルの ​`src`​ フォルダー内にあるファイルの設定を参照することができます。メンテナンスの簡略化とプロジェクトの再利用性の向上のために、設定ファイルを使用します。
6. 状況に応じて次の手順を実行します。
7. デフォルトの Amazon S3 ストレージを使用している場合、​**\[Proxy (プロキシ)\]**​、​**\[Security (セキュリティ)\]**​、および ​**\[Advanced (詳細)\]**​ タブをデフォルトのエントリのままにします。
8. デフォルトの AWS S3 以外のストレージ接続している場合、​**\[Advanced (詳細)\]**​ タブの ​**\[S3 Compatible Storage URL (S3 互換ストレージの URL)\]**​ 項目でその URL を指定します。
9. **\[Test Connection (接続をテスト)\]**​ をクリックして、グローバル設定のパラメーターが正しいことと、Mule から Amazon S3 のインスタンスに正常に接続できることを確認します。
    
    **\[Test Connection (接続をテスト)\]**​ で接続を検証するには、アクション ​`s3:ListAllMyBuckets`​ に対する AWS IAM の権限が必要です。この権限がない場合、テストは失敗します。ただし、アクセス権のあるコネクタと操作は引き続き使用できます。
    
    Amazon S3 の操作へのアクセスは、ポリシーでさらに詳細に制御されます。アクセス権がある操作を完了する前にログイン情報を検証できない場合もあります。これは、バケット名やその他のパラメーターによって異なります。たとえば、ログイン情報に制限されたポリシーが適用される場合、テスト接続に失敗する可能性があります。
10. **\[OK\]**​ をクリックして、グローバルコネクタ設定を保存します。

## [](#次のステップ)次のステップ

Studio でコネクタを設定したら、 ​[「追加設定情報」](https://docs.mulesoft.com/jp/amazon-s3-connector/5.6/amazon-s3-connector-config-topics)​トピックで詳細な設定手順を参照してください。

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)