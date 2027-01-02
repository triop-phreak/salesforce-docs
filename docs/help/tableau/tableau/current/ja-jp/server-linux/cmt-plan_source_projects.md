---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4daf0df3912a6446ce64df15b2ed400cd6eb18ac6bc8f29ec7ef3f5955df042
title: "移行計画: ソース プロジェクト"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/cmt-plan_source_projects.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/cmt-plan_source_projects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 918ef054888526a7d38ac40b309eedfa0910786e4593191122f2d300dcee8bf0
description: Select source projects that determine which content is available to migrate in a plan.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# 移行計画: ソース プロジェクト

Tableau Content Migration Tool で移行計画を作成する次の手順は、ソース プロジェクトを選択することです。ソース プロジェクトとは、ワークブックとパブリッシュ済みデータ ソースの移行元となるプロジェクトです。選択するプロジェクトによって、移行計画の次のステップでどのワークブックを移行に使用できるかが決まります。

## ステップ 1: ソース プロジェクトを選択する

ソース プロジェクトを選択する際には、\[ All Projects\] と \[Specific Projects\] の 2 つのオプションがあります。

![更新オプションを使用して移行するすべてのプロジェクトを選択するためのインターフェイス。](/tableau/current/ja-jp/server-linux/ja-jp/Img/cmt-plan-source-proj-select-all.png)

\[All Projects\] オプションでは、サーバー ステップで指定したソース サイトからすべてのプロジェクトを選択します。\[Specific Projects\] オプションを使用すると、ソース サイトから特定のプロジェクトを選択することができます。

**注:** ソース プロジェクトには、ワークブックまたはデータ ソースが含まれている必要があります。Content Migration Tool では、空のプロジェクトは移行されません。

![移行する特定のプロジェクトを選択するオプションを備えたプロジェクト選択インターフェイス。](/tableau/current/ja-jp/server-linux/ja-jp/Img/cmt-plan-source-proj-select-specific.png)

各プロジェクトを個別に選択することも、\[Select All\] ボタンを使用してから追加しないプロジェクトの選択をオフにすることもできます。この手順でソース サイトに変更を加える場合は、\[Refresh \] ボタンを使用してプロジェクト リストを更新できます。

![「更新」というラベルの付いたボタン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/cmt-plan-source-proj-refresh.png)

## ステップ 2: プロジェクト オプションを選択する

ソース プロジェクトを選択したら、移行先の場所に適用するプロジェクト オプションを選択します。ソースの場所からプロジェクト パーミッションと所有権をコピーすることに加えて、存在しないプロジェクトを作成するオプションがあります。ユーザー マッピングに基づいて新しいコンテンツの所有権を割り当てるには、\[ユーザー マッピングを適用\] を選択します。

![移行プロジェクトでのプロジェクト作成およびユーザー マッピング アプリケーションのオプション メニュー。](/tableau/current/ja-jp/server-linux/ja-jp/Img/cmt-plan-source-proj-options.png)

- \[移行先プロジェクトを作成\]: 移行先の場所に存在しないプロジェクトを自動的に作成します。Content Migration Tool では、ソース プロジェクトが空の場合、またはワークブックやデータ ソースが選択されていない場合、移行先プロジェクトは作成されません。デフォルトでは、存在しないプロジェクトに移行しようとすると、移行が失敗します。
- \[プロジェクトのパーミッションをコピー\]: ソース プロジェクトのパーミッションを可能な限り厳密にコピーします。
- \[プロジェクトの所有者をコピー\]: プロジェクトの所有権設定をソースの場所からコピーして、プロジェクトの所有者を割り当てます。
- \[ユーザー マッピングを適用\]: ユーザー マッピングを適用して、移行先の場所にプロジェクトのコンテンツ所有権を割り当てます。移行先のプロジェクトがすでに存在する場合、コンテンツの所有権は適用されません。詳細については、[移行計画: パーミッションと所有権](https://help.tableau.com/current/server-linux/ja-jp/cmt-plan_users.htm)を参照してください。

## ステップ 3: 次のステップに進む

ソース プロジェクトを選択したら、\[Next\] をクリックし、計画段階の[移行計画: ワークブック](https://help.tableau.com/current/server-linux/ja-jp/cmt-plan_workbooks.htm)セクションに進みます。同じ Tableau サイト上の 2 つのプロジェクト間でワークブックを移行する場合は、次のセクションで移行先プロジェクトを選択します。

## 実行可能なユーザー

Tableau サイトのユーザー (Explorer 以上の役割を持つ)。コンテンツを移行するには、移行元イトのワークブックに対して **\[表示\]** および **\[ダウンロード/コピーの保存\]** 機能を持っていて、かつ、移行先サイトのターゲット プロジェクトに対して **\[表示\]** および **\[パブリッシュ\]** 機能を持っている必要があります。詳細については、[パーミッション](https://help.tableau.com/current/server-linux/ja-jp/permissions.htm)を参照してください。