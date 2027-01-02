---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d041c62e20e5b2f4e5b934d35ce53ab20aa1b4c7e999378888d07a6ccad73f6
title: "移行計画: 計画のオプション"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/cmt-plan_options.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/cmt-plan_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd6052d3a035e20037630e77e2eb21410213b586dbaadceeac4916dd84242a17
description: Configure Content Migration Tool plan options like extract refresh and version control.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# 移行計画: 計画のオプション

Tableau Content Migration Tool で移行計画を作成する最後のステップは、計画のオプションを構成することです。

## ステップ 1:オプションの構成

![抽出更新、エラー処理、スケジュールの自動作成などのプラン オプションの設定](/tableau/current/ja-jp/server-linux/ja-jp/Img/cmt-plan-options02.png)

\[Plan Name\] は、Content Migration Tool に表示される計画の名前です。計画名にはわかりやすい名前を付けることをお勧めします。

以下のオプションを利用できます。

- Refresh Extracts After Migration: このオプションを選択すると、Content Migration Tool で移行時にデータ抽出が変更された可能性があることが検出された場合、移行後すぐにデータ抽出が更新されます。Filter リンクをクリックして、特定の抽出物を除外します。詳細については、「[抽出更新の除外](#exclude-extract-refreshes)」を参照してください。
- Automatically create Extract Refresh Schedules that do not Exist: 存在しない展開先の抽出スケジュールを自動的に作成します。オフにすると、展開先サーバー に存在しない展開元のスケジュールはコピーされません。
- Continue Migration if Workbook or Data Source Fails: チェックをオンにすると、ワークブックまたはデータ ソースを移行するときにエラーが発生しても、移行は停止しません。エラーがログに記録され、移行が続行されます。バージョン管理中のエラーの場合は、必ず移行が停止します。
- Continue Migration if Permission or Ownership Mapping Fails (パーミッションまたは所有権のマッピングが失敗した場合に移行を続行する): チェックをオンにすると、パーミッションまたは所有権のコピー中にエラーが発生しても、移行は停止しません。エラーがログに記録され、移行が続行されます。

### 抽出更新の除外

\[移行後に抽出を更新する\] の横にある \[フィルター\] をクリックすると、自動的に更新されないワークブックまたはパブリッシュされたデータ ソースを選択できます。矢印ボタンを使用して除外する項目を選択し、OK をクリックします。

![ワークブックとパブリッシュ済みデータ ソースをアーカイブするためのバージョン管理と、それらのアーカイブ先。](/tableau/current/ja-jp/server-linux/ja-jp/Img/cmt-plan-options-exclude-extract-refresh.png)

## ステップ 2: バージョン管理

これらのオプションを使用すると、展開先のサイトで移行済みのワークブックに置き換えられる可能性のある既存のワークブックが消失されるのを回避できます。

![ワークブックとパブリッシュ済みデータ ソースをアーカイブするためのバージョン管理と、それらのアーカイブ先。](/tableau/current/ja-jp/server-linux/ja-jp/Img/cmt-plan-options-version-control.png)

Enable を選択して、コンテンツの以前のバージョンを保存します。ワークブックおよび/またはパブリッシュされたデータ ソースをアーカイブするかどうかを選択できます。バージョン管理を有効にしたら、Archive To メニューからプロジェクトを選択する必要があります。このメニューには、展開先サイトにあるすべてのプロジェクトが一覧表示されています。バージョン管理されたコンテンツを保存するためのアーカイブ プロジェクトを別途作成することをお勧めします。サイトで追加または変更されたプロジェクトを表示するには、更新ボタンをクリックします。

## ステップ 3: 計画の保存

計画オプションを選択したら、Save Plan をクリックして、後で使用できるように計画を保存します。計画は、ローカル マシンの `Documents\Tableau Content Migration Tool Plans` フォルダーに保存されます。

## ステップ 4: 次のステップに進む

準備ができたら、Verify & Run をクリックして計画段階を終了し、計画の実行を準備します。

## 実行可能なユーザー

Tableau サイトのユーザー (Explorer 以上の役割を持つ)。コンテンツを移行するには、移行元イトのワークブックに対して **\[表示\]** および **\[ダウンロード/コピーの保存\]** 機能を持っていて、かつ、移行先サイトのターゲット プロジェクトに対して **\[表示\]** および **\[パブリッシュ\]** 機能を持っている必要があります。詳細については、[パーミッション](https://help.tableau.com/current/server-linux/ja-jp/permissions.htm)を参照してください。