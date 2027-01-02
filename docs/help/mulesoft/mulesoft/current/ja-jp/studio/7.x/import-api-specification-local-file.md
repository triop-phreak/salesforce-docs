---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2311551ea898a806d29455b055fcb938b6c24415f6e6022e17efe98598d08e19
title: ローカルファイルからの API 仕様のインポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/import-api-specification-local-file.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/import-api-specification-local-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 123f6360dbe3a1a087d3cc6d428d1a66ce6e8ac7e38604e0a6cb0a58f10fdd7b
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# ローカルファイルからの API 仕様のインポート

Anypoint Studio では、RAML API 仕様をローカルマシンから新しい Mule プロジェクトまたは既存の Mule プロジェクトにインポートできます。

このタスクは、RAML の種別の API 仕様でのみ機能します。

ローカル API 仕様を既存の Mule プロジェクトに追加することはできません。

1. Anypoint Studio 画面の上部にあるタスクバーで、​**\[File (ファイル)\]**​ > ​**\[New (新規)\]**​ > ​**\[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. プロジェクトの名前を入力します。
3. Mule Runtime Engine バージョンを選択します。
4. **\[API Specification (API 仕様)\]**​ セクションで、​**\[From Design Center or Local Files (Design Center またはローカルファイルから)\]**​ タブを選択します。
5. **\[Location (場所)\]**​ 項目で、ローカル API の場所を入力するか、​**\[…​\]**​ ボタンをクリックして ​**\[Browse Files…​ (ファイルを参照…​)\]**​ を選択します。 API にスキーマと例が含まれる場合、RAML ファイルをインポートすることも .zip ファイルバンドル全体をインポートすることもできます。
6. **\[Finish (完了)\]**​ をクリックします。

Studio によって API 仕様がスキャフォールディングされます。API 仕様からフローを作成しない場合、​**\[Scaffold Flows From These API Specifications (これらの API 仕様からフローをスキャフォールディングする)\]**​ チェックボックスをオフにします。

複数の API をインポートできます。フローをスキャフォールディングする API を選択し、​**\[Scaffold selected API specifications (選択した API 仕様をスキャフォールディングする)\]**​ チェックボックスをオンにして、Studio がインポートされた API に基づいてフローを生成するようにできます。

## [](#関連情報)関連情報

- [Studio での API 開発](https://docs.mulesoft.com/jp/studio/7.x/api-development-studio)
- [API 同期](https://docs.mulesoft.com/jp/studio/7.x/api-sync)
- [Anypoint Platform ログイン情報の設定](https://docs.mulesoft.com/jp/studio/7.x/set-credentials-in-studio-to)