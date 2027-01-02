---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ed1d12919a9f760cec3d412b05bbf741d3437eb9ed7b4d09993cd402cb5054f4
title: プロセス自動化の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/processautomation-overview.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/processautomation-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e9da014f58240ec06e13da21a5fc740f6183c94e33064ae644fb1bd4e257821d
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# プロセス自動化の概要

**Process Automation**​ モジュールは、RPA Manager の中核となります。一般の技術者がプロセスを評価して ​**Process Evaluation**​ モジュールの自動化用に承認した後で、プロジェクトマネージャーは ​**My RPA**​ モジュールからこの自動化を起動して、適切な各プロセス用にここでプロジェクトを作成します。プロジェクトはプロセスの実行のフレームワーク条件を定義するものであり、チームによって管理されます。

プロセスは、いくつかのフェーズを順に移行します。

1. 設計フェーズでは、一般のデザイナーが BPMN を使用してプロセスのモデルを作成します。
2. ビルドフェーズでは、RPA Builder で RPA 開発者がモデルにボット向けの具体的な手順を入力します。
3. テストフェーズでは、自動化されたプロセスで目的の成果が得られることを品質保証チームが確認します。
4. その後、プロセスを本番フェーズに移行すると、自動的にすべてが実行されます。

プロセスチームはプロセスを継続的に修正できます。

## [](#はじめに)はじめに

1. **Process Automation**​ モジュールの ​**\[プロセスアプリケーション\]**​ ビューで、プロセスの自動化に必要なすべてのアプリケーションをリストします。
2. **My RPA**​ モジュールの ​**\[私のバックログ\]**​ ビューでプロセスの自動化を開始します。
3. **Process Automation**​ モジュールの ​**\[プロセス管理\]**​ ビューで、自動化するプロセスの設定とデータを含むプロジェクトを作成します。
4. 設計フェーズで、RPA Recorder を使用してプロセスをレコーディングするか、または BPMN を使用してプロセスをモデリングします。
5. ビルドフェーズで、RPA Builder を使用して、マシンで読み込み可能なプログラムをモデルから作成または編集します。
6. テストフェーズで、自動化プロセスをテスト環境で実行します。
7. 本番フェーズで、自動化プロセスをボットにデプロイして RPA Manager でスケジュールに従って実行するか、または呼び出し可能な設定を作成して Anypoint Exchange にパブリッシュして、MuleSoft Composer または Salesforce フローで使用します。

## [](#定義)定義

### [](#bpmn)BPMN

_Business Process Model and Notation (BPMN)_​ とは、ビジネスプロセスを示すダイアグラムの標準的な仕様です。このようなダイアグラムは、プロセスオーナーが直接作成でき、マシンで実行可能なプログラムに簡単に変換できます。

## [](#関連情報)関連情報

- [承認済みプロセスの自動化の開始](https://docs.mulesoft.com/jp/rpa-manager/myrpa-start)