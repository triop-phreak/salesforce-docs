---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b5dae229a21f69bd3f05863cc1c0b893677c090172460a8c824d0fb6edda934d
title: Java Module のバージョン 2.x へのアップグレードおよび移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/java-module/latest/java-module-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/jp/java-module/latest/java-module-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4fd5abe66da29d03d79bab0ac0a13a0f3ed704f7bafa048e61990d75743b3d3f
description: MuleSoft Documentation Site
products:
  - Java Module
release: "2.0"
latest: true
---
# Java Module のバージョン 2.x へのアップグレードおよび移行

Java Module をバージョン 2.x にアップグレードします。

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
<p>1.x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2.x</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#このリリースでの変更)このリリースでの変更

Java Module 2.0 には次の変更内容が含まれます。

- Java Module (およびその連動関係) はコンパイル可能になり、Java 17 とのみ互換性が確保されるようになりました。
- 最新の開発手法に一致させ、サポートされるセキュアなライブラリとの互換性を引き続き確保するため、Java Module は Spring 5.x から Spring 6.x にアップグレードされます。

## [](#アップグレード前提条件)アップグレード前提条件

アップグレードを実行する前に、復元する必要がある場合に備えて、ファイル、データ、および設定のバックアップを作成する必要があります。

## [](#アップグレード手順)アップグレード手順

以下の手順でアップグレードを実行します。

1. Anypoint Studio で、プロジェクトを右クリックし、​**\[Manage Dependencies (連動関係の管理)\]**​ > ​**\[Manage Modules (モジュールを管理)\]**​ を選択します。
2. `[Java Module - Mule 4]`​ を選択し、​**\[Update version (バージョンを更新)\]**​ をクリックします。
3. **\[Apply and Close (適用して閉じる)\]**​ をクリックします。
4. Mule プロジェクトの ​`pom.xml`​ ファイルで Java Module の連動関係バージョンが ​`2.x`​ であることを確認します。

または、Mule プロジェクトの ​`pom.xml`​ ファイルで Java Module 連動関係のバージョンを手動で更新したり、更新されたモジュールをプロジェクトに単に追加したりできます。

### [](#アップグレードを確認する)アップグレードを確認する

コネクタをアップグレードしたら、次の手順に従ってアップグレードを検証します。

1. Studio の ​**\[Problems (問題)\]**​ または ​**\[Console (コンソール)\]**​ ビューでエラーがないことを確認します。
2. プロジェクトの ​`pom.xml`​ ファイルに問題がないことを確認します。
3. 接続をテストして、操作が機能することを確認します。

## [](#トラブルシューティング)トラブルシューティング

パラメーターのキャッシュおよびメタデータのキャッシュで問題がある場合、Anypoint Studio の再起動をお試しください。

### [](#アップグレードの復元)アップグレードの復元

前のバージョンの Java Module に戻す必要がある場合、プロジェクトの ​`pom.xml`​ で Java Module の連動関係バージョン ​`2.x`​ を前のバージョンに変更します。

Anypoint Studio でプロジェクトの ​`pom.xml`​ を更新する必要があります。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Java Module リファレンス](https://docs.mulesoft.com/jp/java-module/latest/java-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)