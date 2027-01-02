---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5f2717dcd3817d0230cd0094665604ecfb822a9b24b2b39de9605f91c7570154
title: API 仕様とフラグメントの削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/des-delete-api-projects.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/des-delete-api-projects
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3ef4dc7037e698bd497f0d120fe2f7451ff94f5b004b2f205a551df194219060
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# API 仕様とフラグメントの削除

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

API 仕様とフラグメントの削除は、プロジェクトの作成日とプロジェクトのホスティングによって異なります。

- ローカルでホストされている設計プロジェクトを Anypoint Code Builder で削除するには、プロジェクトフォルダー全体を削除します。
- MuleSoft VCS からインポートされた API 仕様を使用する US クラウドまたは EU クラウドでホストされている設計プロジェクトを削除するには、Design Center にアクセスして MuleSoft VCS からプロジェクトを削除する必要があります。
- 2024 年 2 月より前にリリースされ、仕様を MuleSoft VCS に保存する必要があったバージョンの Anypoint Code Builder で作成された設計プロジェクトを削除するには、Design Center にアクセスして MuleSoft VCS からプロジェクトを削除する必要があります。
- 日本クラウドまたはカナダクラウドでホストされているプロジェクトを削除するには、Anypoint CLI コマンドを使用する必要があります。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Anypoint Code Builder で新しい設計プロジェクトに対してプロジェクト名を再利用するには、以前のプロジェクトを削除する必要があります。</td></tr></tbody></table>

## [](#始める前に)始める前に

- [Web またはデスクトップ IDE をセットアップしてアクセスします](https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb)​。
- [仕様](https://docs.mulesoft.com/jp/anypoint-code-builder/des-create-api-specs)​または​[フラグメント](https://docs.mulesoft.com/jp/anypoint-code-builder/des-create-api-fragments)​を作成します。

## [](#delete-spec)Anypoint Code Builder から API 仕様を削除する

Anypoint Code Builder から API プロジェクト (API 仕様または API 仕様フラグメント) を削除する手順は、次のとおりです。

1. \[Explorer\] ビューでフォルダーを右クリックして、​**\[File (ファイル)\]**​ > ​**\[Open Folder (フォルダーを開く)\]**​ を選択します。
2. 削除するプロジェクトのフォルダーを見つけます。
3. フォルダーを右クリックし、削除するように選択します。

## [](#delete-api-project)API 設計プロジェクトの削除

[Design Center から Anypoint Code Builder にインポート](https://docs.mulesoft.com/anypoint-code-builder/des-create-api-specs#import-spec)​されたか、2024 年 2 月リリースより前に Anypoint Code Builder で作成された API 設計プロジェクトは、MuleSoft VCS に自動的に接続され、対応する設計プロジェクトと同期できるようになります。

設計プロジェクト名は一意である必要があります。Anypoint Code Builder ですでに使用されている名前で新しい設計プロジェクトを作成するには、既存のプロジェクトを IDE から削除する必要があります。

Anypoint Code Builder から API プロジェクト (API 仕様または API 仕様フラグメント) を削除する手順は、次のとおりです。

1. Anypoint Code Builder で​[仕様を削除します](#delete-spec)​。

Design Center から設計プロジェクトを削除する手順は、次のとおりです。

1. Anypoint Platform に移動し、ログイン情報を使用してログインします。
    
    手順を表示
    
    - US クラウド (非 EU ホスト): [Anypoint Platform (US)](https://anypoint.mulesoft.com/login/)
    - EU クラウド (EU ホスト): [Anypoint Platform (EU)](https://eu1.anypoint.mulesoft.com/login/)
2. ナビゲーションパネルから ​**\[Design Center\]**​ を選択します。
3. ナビゲーションパネルから ​**\[API Projects (API プロジェクト)\]**​ を選択します。
4. プロジェクトを選択し、​![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-dc-delete-project.png)​ (​**\[Delete Project (プロジェクトを削除)\]**​) アイコンを削除します。

Anypoint CLI を使用して設計プロジェクトを削除する手順は、次のとおりです。

1. 次のコマンドを実行します。

designcenter:project:delete \[flags\] <name>

詳細は、​[「Anypoint CLI を使用して設計プロジェクトを削除する」](https://docs.mulesoft.com/jp/anypoint-cli/latest/design-center#designcenter-project-delete)​を参照してください。

## [](#関連情報)関連情報

- [API 仕様の作成およびインポート](https://docs.mulesoft.com/jp/anypoint-code-builder/des-create-api-specs)
- [API 仕様フラグメントの作成および使用](https://docs.mulesoft.com/jp/anypoint-code-builder/des-create-api-fragments)
- [About Design Center](https://docs.mulesoft.com/design-center/)