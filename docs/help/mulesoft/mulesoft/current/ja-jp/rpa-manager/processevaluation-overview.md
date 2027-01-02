---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d9d4de7d9fcba0c060ca0b7984cd0f4b4cc3c4f15ab19d2a581c5204bd9084f3
title: プロセス評価
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/processevaluation-overview.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/processevaluation-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 167e5261627c1f8eb13fabe102fec572785b7e33a008b5d68428fe6724e19f91
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# プロセス評価

プロセス評価は、実際のビジネスプロセスを自動化する場合の利点と実行可能性から構成されます。

自動化するプロセスの候補を提案するには、設定済みの条件に基づいて候補を評価します。

プロジェクトマネージャーまたはセンターオブエクセレンスのメンバーとして、自動化の候補であるプロセスを承認します。

## [](#はじめに)はじめに

### [](#検討事項)検討事項

- 組織ではどのようなプロセスを使用しているか?
- 誰がプロセスについて責任を負っているか?
- プロセスを評価するために必要で適切な条件は何か?
- どのようにすればこれらの条件を明確かつ包括的に説明できるか?
- プロセスを評価するためのデータをどこから取得するか?
- プロセスの自動化にはどのようなシステムとデータが必要か?

### [](#準備)準備

​**User Management**​ モジュールで、関与するユーザーに必要な権限とプロパティを付与します。 必要なシステムを準備したら、プロセスの自動化に必要なアプリケーション、ログイン情報、グローバル変数を ​**Process Automation**​ モジュールで定義します。

### [](#設定)設定

1. **\[評価条件\]**​ ビューで、プロセスを評価するための追加の条件を作成します。
2. **\[評価テンプレート\]**​ ビューで、特定のプロセス種別を評価するために必要な条件を編纂します。

### [](#評価)評価

​**\[プロセス評価\]**​ ビューで、各プロセス用のテンプレートに基づいて評価を作成します。

### [](#自動化)自動化

自動化するプロセスを選択して、実装をプロジェクトマネージャーまたはセンターオブエクセレンスに委任します。

### [](#管理)管理

自動化プロジェクトを ​**Process Automation**​ モジュールの ​**\[プロセス管理\]**​ ビューで管理します。

## [](#定義)定義

### [](#プロセス候補)プロセス候補

_プロセス候補_​は、プロセス評価で自動化を提案する実際のビジネスプロセスです。

### [](#プロジェクトマネージャー)プロジェクトマネージャー

_プロジェクトマネージャー_​は、すべての自動化フェーズでプロセスの自動化について責任を負います。

### [](#センターオブエクセレンス)センターオブエクセレンス

あるユーザーグループのユーザーが自動化の特定部分に必要な能力をすべてカバーしている場合、そのグループは​_センターオブエクセレンス (CoE)_​ と呼ばれます。センターオブエクセレンスとして明確に指定されているユーザーグループのみが、プロセス自動化タスクを受け入れることができます。

## [](#関連情報)関連情報

- [自動化するプロセスの検討](https://docs.mulesoft.com/jp/rpa-manager/processevaluation-consider)
- [プロセス評価の設定](https://docs.mulesoft.com/jp/rpa-manager/processevaluation-configure)
- [自動化するプロセス候補の提案](https://docs.mulesoft.com/jp/rpa-manager/processevaluation-propose)
- [プロセスの自動化の承認](https://docs.mulesoft.com/jp/rpa-manager/processevaluation-approve)