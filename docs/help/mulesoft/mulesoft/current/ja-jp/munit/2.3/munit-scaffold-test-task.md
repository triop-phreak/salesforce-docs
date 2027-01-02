---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b63a7f81d09b632ef0437af8d3b7e16908f3dcd918e134fc1a3435324ba25747
title: API 仕様からの MUnit テストのテンプレートのスキャフォールディング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/munit/2.3/munit-scaffold-test-task.md
canonical_url: https://docs.mulesoft.com/jp/munit/2.3/munit-scaffold-test-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7b6153bd10664376d759f36a8a1feaf871d59351ce418554b5b5473e044d94ee
description: MuleSoft Documentation Site
products:
  - MUnit
release: "2.3"
latest: false
---
# API 仕様からの MUnit テストのテンプレートのスキャフォールディング

APIKit を使用して、API 仕様に基づく MUnit テストスイートの空の構造を自動的に生成できます。

Mule プロジェクトは APIKit を使用して生成されるため、APIKit を使用して、API 仕様に記述されているエンドポイントに基づいて、空の MUnit テストスイートのスキャフォールディングを自動的に行うことができます。スキャフォールディングではテスト自体は生成されませんが、テストの記述を開始するのに役立つツールが生成されます。

この空のテストスイートを作成する手順は、次のとおりです。

1. プロジェクトで APIKit ルーターを見つけて右クリックします。
2. **\[Create Test Suite for Project From API Specification (API 仕様からプロジェクトのテストスイートを作成)\]**​ を選択します。