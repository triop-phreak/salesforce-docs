---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 46a371f1bcdf5389bc3d1db941975cdf3b129cb2fcc6ce5b6c181d01deb0f1f7
title: Microsoft Dynamics for Finance and Operations Connector のバージョン 3.0 へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/microsoft-365-ops-connector/latest/microsoft-365-finance-operations-connector-upgrade.md
canonical_url: https://docs.mulesoft.com/jp/microsoft-365-ops-connector/latest/microsoft-365-finance-operations-connector-upgrade
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 12a83903a67cb5c4590d7b35aa8960d573efda00fa657f8e5197e22df7cdcd97
description: MuleSoft Documentation Site
products:
  - Microsoft Dynamics 365 For Finance and Operations Connector
release: "3.1"
latest: true
---
# Microsoft Dynamics for Finance and Operations Connector のバージョン 3.0 へのアップグレードおよび移行

Microsoft Dynamics 365 for Finance and Operations 用 Anypoint Connector (Microsoft Dynamics 365 for Finance and Operations Connector) バージョン 3.0 では、OAuth クライアントログイン情報認証がサポートされます。

## [](#サポートされているアップグレードパス)サポートされているアップグレードパス

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">開始バージョン</th>
<th class="tableblock halign-left valign-top">終了バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3.x.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

\[OAuth Client Credentials (OAuth クライアントログイン情報)\] 接続認証種別が Microsoft Dynamics 365 for Finance and Operations Connector バージョン 3.0 に追加されました。この認証方式を使用するには、Mule 4.2.1 以降を使用する必要があります。

## [](#要件)要件

アップグレードを実行する前に、Mule 4.2.1 以降を使用していることを確認します。

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、復元する必要がある場合に備えて、ファイル、データ、および設定のバックアップを作成する必要があります。

## [](#アップグレード手順)アップグレード手順

以下の手順でアップグレードを実行します。

1. Anypoint Studio で、対象のコネクタの Mule プロジェクトを開きます。
2. Anypoint Studio メニューで、​**\[Help (ヘルプ)\] > \[Check for Updates (更新の確認)\]**​ を選択します。
3. **Mule Server Runtime**​ の最新バージョンを選択し、​**\[Next (次へ)\]**​ をクリックします。
4. **\[I accept the terms of the license agreement (私はライセンス契約の条件に同意します)\]**​ を選択して ​**\[Finish (完了)\]**​ をクリックします。
5. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
6. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ で、検索項目に「​`dynamics finance`​」と入力します。
7. **\[Available modules (使用可能なモジュール)\]**​ で、​**\[Microsoft Dynamics 365 For Operations\]**​ を選択し、​**\[Add (追加)\]**​ をクリックします。
8. **\[Finish (完了)\]**​ をクリックします。
9. **\[Yes (はい)\]**​ をクリックし、Studio を再起動します。  
    Studio はコネクタを自動的にアップグレードします。
10. Studio の再起動後に、Mule プロジェクトの ​`pom.xml`​ ファイルで連動関係のバージョンが 3.0.0 であることを確認します。

### [](#アップグレードを確認する)アップグレードを確認する

コネクタの最新バージョンをインストールしたら、次の手順に従ってアップグレードを確認します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルに問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

### [](#アップグレードの復元)アップグレードの復元

以前のバージョンの Microsoft Dynamics 365 for Finance and Operations Connector に戻す必要がある場合、プロジェクトの ​`pom.xml`​ ファイルの ​`mule-microsoft-dynamics365-for-operations-connector`​ 連動関係バージョンを前のバージョンに変更します。

Anypoint Studio でプロジェクトの ​`pom.xml`​ ファイルを更新する必要があります。