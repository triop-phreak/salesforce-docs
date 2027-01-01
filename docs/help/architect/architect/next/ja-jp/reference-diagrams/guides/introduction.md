---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 8f4a00ca0db34451bb54769910766ff7011ac717f8d2d40dd8ddc160eaa5b449
title: Salesforce Diagrams の作成方法
collection: architect
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/architect/next/ja-jp/reference-diagrams/guides/introduction.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/introduction.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 00ad61c8fd2410a3544ffcf619fe9550752f5f896bdeb9bdb2d2b7109c5d961a
products:
  - 参照図
  - Architect Site Content Repo
updated_at: 2024-09-15T00:00:00Z
---
## はじめに

図は建築作業に不可欠なツールであり、重要な部分です。図によって、さまざまなアイデアをさまざまな種類の関係者に伝えることができます。

図は、実装と製品の実態に関する 1 つの情報源として機能するため、デリバリチームの連携を保つのに役立ちます。図は、ビジネスの関係者が購入や技術に関する適切な意思決定を行えるようにする重要な方法です。

**図は常に以下のようにすべきです:**

- できるだけ左から右、上から下の順に読む
- 読みやすいように適切な情報範囲を指定してメッセージを簡潔に伝える
- [Salesforce 図の標準コンポーネント](https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/kit-of-parts) (図の内容、範囲、目的を明確に記述したカードやヘッダーなど) の活用

## 図の範囲

図の範囲は、特定のトピックについて伝える重要な情報のみに制限する必要があります。コミュニケーションするメッセージを取得するために不要なものは除外する必要があります。図の内容をより明確に伝え、焦点を絞るために、さまざまな概念を表現する複数の図を作成することが可能（かつ推奨されます）。

- 利用者に伝える必要がある重要な情報/メッセージを定義する
- メッセージを取得する情報に焦点を絞るために論理範囲を分類する
- テンプレートとして使用する最も適切なダイアグラムの種類を特定する

## 図の種類

Salesforce Diagrams では、テンプレートを簡単に活用し、図の表記法を理解するのに役立つ、最も有用/人気のある種類の図が定義されています。現在のリソースは次のように分類されます。

### 機能マップ

- ソリューションに含まれるプロパティの組み合わせと関連する主要な機能を取得する
- 機能、ビジネスの推進要因、価値に重点を置く

✨ [リファレンスアーキテクチャギャラリー](https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/section-capability-map)での機能マップの検索

### システムランドスケープ

- 特定の実装に関連する製品や技術システムを取得する
- プロパティ、特定のプロパティの側面、プロパティ間のつながりに焦点を絞る

✨ [リファレンスアーキテクチャギャラリー](https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/section-system-landscape)でシステムランドスケープの例とテンプレートを見つける

### ソリューションアーキテクチャ

- インテグレーション、動作、機能を備えた製品またはテクノロジーを含める
- プロパティ全体の詳細な接続やコミュニケーションの側面に焦点を絞る

✨ [リファレンスアーキテクチャギャラリー](https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/section-solution-architecture)でソリューションアーキテクチャの例とテンプレートを見つける

### ロードマップ

- 組織が機能、コンポーネント、機能、システムの戦略的な実装を計画し、経時的に視覚化できるようにする
- 実装の順序、依存関係、優先度を明確に表示する

✨ [リファレンスアーキテクチャギャラリー](https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/section-roadmap)でのロードマップの例とテンプレートの検索

### インタラクション/プロセス/フロー

- プロセスをサポートするために必要な時間ベースのステップ、データフロー、またはインタラクションを取得する
- アスペクト/プロパティの順序を連番で明確化する

✨ [リファレンスアーキテクチャギャラリー](https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/section-interaction-process-flow)でインタラクション、プロセス、フローの図の例とテンプレートを見つける

### データモデル/ERD

- メタデータ実装のエンティティ (オブジェクト)、リレーション、概念を取得する

✨ [データモデルギャラリー](https://developer.salesforce.com/docs/platform/data-models/guide/get-started.html)でデータモデルの例とテンプレートを見つける

[リファレンスアーキテクチャギャラリー](https://staging.architect.salesforce.com/diagrams)または専用の[データモデルギャラリー](https://developer.salesforce.com/docs/platform/data-models/guide/get-started.html)で図の種類の例を参照してください。テンプレートを使用して、使用事例の図をすばやく簡単に作成します。

## 図を作成するステップ:

- 伝える必要があるメッセージの**範囲**を定義します。

  - _利用者、記述する必要があるプロパティ/側面、メッセージを取得するために必要な情報、除外できるものについて検討する_

- 明確な**タイトル**と、図の目的、範囲、メッセージを表す簡潔で慎重に記述された**説明**が**あるヘッダー**があることを確認します。

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-header.png" alt="わかりやすいタイトルと、図の目的、範囲、メッセージを表す簡潔で慎重に記述された説明を含むヘッダーがあることを確認します。"></img>

- **カード**を使用してプロパティ(システム、概念、エンティティなど)を取得する

- 必要に応じて、プロパティの詳細や主要な側面/機能を**カード属性**に取り込む

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-cards.png" alt="カード属性"></img>

- カードのプロパティ間を**コネクタ**でつなぎ、必要に応じてリレーションを描写する

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-connectors.png" alt="コネクタ"></img>

- 有用、入手可能、または適切な場合に**カードアイコン**を組み込む。

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-cardicons.png" alt="カードアイコン"></img>

- **フッター**と**フッターアイコン**を使用して、その他の主要なプロパティの側面を取得する

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-footerfootericons.png" alt="フッターアイコン"></img>

**警告：**ルシッドチャートの現在の制限により、テンプレートから作成された図のフッターアイコンはカードからドッキング解除されます。フッターの中央にドラッグして、アイコンをドッキングし直す必要があります。

詳細とベストプラクティスについては、「[標準コンポーネント」ページ](https://staging.architect.salesforce.com/docs/architect/ja-jp/reference-diagrams/guide/kit-of-parts)を参照してください。

**Salesforce Diagramsへのご意見や質問はありますか?**[こちら](https://docs.google.com/forms/d/e/1FAIpQLSe5RmVA2ZtpfGlR2u436FA4QN6QmJGdAWxtZ_AcRLMAH_US9Q/viewform?usp=sf_link)でご意見をお聞かせください。
