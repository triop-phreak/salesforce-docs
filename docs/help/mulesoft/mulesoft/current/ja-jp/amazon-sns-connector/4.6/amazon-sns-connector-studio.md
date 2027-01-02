---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a654ca20f2bbe45bc31f4c2bb4b011948e1f53e483f115d1438b7ac51906c84e
title: Amazon SNS 4.6 Studio 設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amazon-sns-connector/4.6/amazon-sns-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/amazon-sns-connector/4.6/amazon-sns-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ecfcf1f99006be28755ff322f97b0eae29c87724ec133b70e0794061de9085ec
description: MuleSoft Documentation Site
products:
  - Amazon SNS Connector
release: "4.6"
latest: false
---
# Amazon SNS 4.6 Studio 設定

Anypoint Studio で Amazon SNS 用 Anypoint Connector (Amazon SNS Connector) をインストールおよび設定する手順は、次のとおりです。

1. コネクタをインストールします。
2. コネクタの入力元を設定します。
3. コネクタを設定します。

## [](#install-connector)Exchange を使用した Studio でのコネクタのインストール

1. Studio で Mule プロジェクトを作成します。
2. Studio タスクバーの Exchange ​**(X)**​ アイコンをクリックします。
3. Exchange で、​**\[Login (ログイン)\]**​ をクリックし、Anypoint Platform のユーザー名とパスワードを指定します。
4. Exchange で、​**「Amazon SNS Connector」**​を検索します。
5. **\[Amazon SNS Connector\]**​ を選択して ​**\[Add to project (プロジェクトに追加)\]**​ をクリックします。
6. 画面の指示に従ってコネクタをインストールします。

## [](#studio-でのコネクタのインストール)Studio でのコネクタのインストール

1. Studio で Mule プロジェクトを作成します。
2. \[Mule Palette (Mule パレット)\] で、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目にコネクタの名前を入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、そのコネクタ名をクリックします。
5. **\[Add (追加)\]**​ をクリックします。
6. **\[Finish (完了)\]**​ をクリックします。

## [](#入力元の設定)入力元の設定

**HTTP リスナー**​や​**スケジューラー**​などのコネクタの入力元を設定します。

## [](#コネクタの設定)コネクタの設定

Mule アプリケーションで Amazon SNS Connector を使用するには、アプリケーションのすべての Amazon SNS Connector で使用できるグローバル Amazon SNS 要素を設定します。

1. コネクタの操作を Studio キャンバスにドラッグします。
2. キャンバスの下部にある ​**\[Global Elements (グローバル要素)\]**​ タブをクリックし、​**\[Create (作成)\]**​ をクリックします。
3. **\[Choose Global Type (グローバル種別の選択)\]**​ ウィンドウで、​**\[Connector Configuration (コネクタ設定)\]**​ を展開し、​**\[Amazon SNS Configuration (Amazon SNS 設定)\]**​ をクリックします。
    
    ![「Global Element Configuration (グローバル要素設定)」 ウィザード](/mulesoft/current/ja-jp/amazon-sns-connector/4.6/_images/amazon-sns-config-global-wizard.png)
4. **\[OK\]**​ をクリックします。
5. グローバル要素のプロパティを指定します。
    
    ![「Global Element Properties (グローバル要素のプロパティ)」](/mulesoft/current/ja-jp/amazon-sns-connector/4.6/_images/amazon-sns-global-config.png)
6. パラメーターを次のように設定します。
    
    <table class="tableblock frame-all grid-all" style="width: 80%;">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">パラメーター</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Name (名前)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>設定が参照される名前。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Session Token (セッショントークン)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AWS Security Token Service (STS) が提供するセッショントークン。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Test Topic (テストトピック)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続のテストに使用するトピック。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Access Key (アクセスキー)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アカウントを所有するユーザーを一意に識別する英数字のテキスト文字列</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Secret Key (シークレットキー)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>パスワードの役割を果たすキー。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Try Default AWS Credentials Provider Chain (デフォルトの AWS ログイン情報プロバイダーチェーンを試す)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>一時的なログイン情報を使用するかどうかを制御するチェックボックス。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Region Endpoint (リージョンエンドポイント)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>トピックリージョンエンドポイント。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Globally Defined Default Topic Arn (グローバルに定義されるデフォルトトピック ARN)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>接続性をテストするトピック ARN。</p>
</div></div></td>
</tr>
</tbody>
</table>
7. **\[Proxy (プロキシ)\]**​ タブ、​**\[Security (セキュリティ)\]**​ タブ、​**\[Advanced (詳細)\]**​ タブをデフォルトのエントリのままにします。
8. **\[Test Connection (接続をテスト)\]**​ をクリックして、グローバル設定のパラメーターが正しいことと、Mule から Amazon SNS のインスタンスに正常に接続できることを確認します。
9. **\[OK\]**​ をクリックします。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)