---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 661e2fc5a7c3140cd9fc12fec977e6ccee7b5e5df61ed7fffe9f3f5d7c0fd1bf
title: エンドユーザーの移行チェックリスト
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/guides/migration/cloud_migration_part7.md
canonical_url: https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part7.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14f26d5f11b9a3924d527f131dbdb740027d86695bbb2939365e854f14b84e0f
description: これは、Tableau Cloud 手動移行ガイドです。このガイドでは、ユーザーが 100 人未満の Tableau Server 展開を、手動で Tableau Cloud に移行する方法について説明します。
---
[メイン コンテンツに進む](#main-content)

# エンドユーザーの移行チェックリスト

これは、[Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)です。このガイドでは、ユーザーが 100 人未満の Tableau Server 展開を、手動で Tableau Cloud に移行する方法について説明します。

Tableau Cloud へようこそ。

Tableau 管理者が最近、Tableau Server 環境を、Tableau のフルマネージド型分析プラットフォームである [Tableau Cloud](https://online.tableau.com/) に移行しました。

移行作業の一環として、Tableau Cloud へのスムーズな移行を実現するために、以下の作業に数分の時間が必要です。以下の機能のいずれかを Tableau Server で使用していた場合は、それらを Tableau Cloud で再作成する必要があります。このリストで、再作成する必要がある機能を確認し、手順に従って再作成してください。

これらの事項を移行する間は、Tableau 管理者と協力して、Tableau Server と Tableau Cloud の両方にアクセスしてください。

- **URL アクション**: Tableau Server で発行した URL アクションは、Tableau Cloud の URL を指すように更新する必要があります。更新されたフィールド変数を使用することも可能です。「[URLアクション](https://help.tableau.com/current/pro/desktop/ja-jp/actions_url.htm)」を参照してください。
- **サブスクリプション**: Tableau Cloud サイトでビュー、ワークブック、フローをサブスクライブし直す必要があります。「[ビューまたはワークブックへのサブスクリプションの作成](https://help.tableau.com/current/online/ja-jp/subscribe_user.htm)」を参照してください。
- **カスタム ビュー**: カスタム ビューは、選択内容とフィルターが適用されたビューのコピーです。Tableau Cloud サイトでカスタム ビューを適用し直す必要があります。「[カスタム ビューの使用](https://help.tableau.com/current/pro/desktop/ja-jp/customview.htm)」を参照してください。
- **行レベルのセキュリティ**: ユーザー名とグループ名は移行中に変更される可能性があります。Tableau のデータ ポリシー、データ ソース、ワークブック内の行レベルのセキュリティ ソリューションでグループ名とユーザー名を使用していた場合は、移行後にそれらを更新する必要があります。
- **「データに聞く」レンズ**: Tableau Cloud で「データに聞く」レンズを設定し直す必要があります。「[特定の対象者に焦点を当てた「データに聞く」のレンズを作成する](https://help.tableau.com/current/pro/desktop/ja-jp/ask_data_lenses.htm)」を参照してください。
- **お気に入り**: お気に入りを作成し直す必要があります。埋め込みデータ ソースを除き、任意のタイプのコンテンツをお気に入りに追加できます。「[お気に入りとしてマークする](https://help.tableau.com/current/pro/desktop/ja-jp/favorites.htm)」を参照してください。
- **コレクション**: コレクションは、Tableau Cloud でユーザーが作成し直す必要があります。
- **ユーザー アカウント設定**: メール設定とユーザー インターフェース オプションを更新します。「[アカウント設定の管理](https://help.tableau.com/current/pro/desktop/ja-jp/useracct.htm)」を参照してください。
- **データ ソースの保存された認証資格情報**: 保存した認証資格情報を含むすべてのデータ ソースとフローを更新する必要があります。「[データ接続のために保存された認証資格情報の管理](https://help.tableau.com/current/pro/desktop/ja-jp/manage_stored_credentials.htm)」を参照してください。
- **Webhook** : Tableau Cloud で Webhook を作成し直す必要があります。「[Tableau Webhook](https://help.tableau.com/current/developer/webhooks/ja-jp/index.html)」を参照してください。
- **埋め込みソリューション**: Tableau Server のビューが他のアプリケーションに埋め込まれている場合、それらのソリューションは Tableau Cloud 構成を使用するように更新する必要があります。これには、コンテンツ アイテムの URL、web ページがアイテムと対話する方法、ビジュアライゼーションに対する認証が含まれますが、これらに限定されません。
- **ダッシュボードの拡張機能**: ユース ケースによっては、ダッシュボードの拡張機能を新しい Tableau Cloud 環境に適応させる必要がある場合があります。「[ダッシュボードの拡張機能](https://help.tableau.com/current/pro/desktop/ja-jp/dashboard_extensions.htm)」を参照してください。Tableau 管理者は、[Cloud サイトでダッシュボード拡張機能のサポートを設定する](https://help.tableau.com/current/online/ja-jp/dashboard_extensions_server.htm)必要がある場合があります。
- **データ管理**: 組織にデータ管理機能がある場合 (以前購入したデータ管理を使用するか、Tableau Enterprise を購入する)、データ品質に関する警告とフィールドの説明を更新する必要があります。「[仮想接続とデータ ポリシーについて](https://help.tableau.com/current/online/ja-jp/dm_vconn_overview.htm)」を参照してください。

## 移行ワークフロー

このガイドは、Tableau Cloud に移行するための段階的なプロセスに従って構成されています。

1. [移行計画](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part1.htm)
2. [Tableau Cloud サイトの作成と設定](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part2.htm)
3. [仮想接続の移行](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part2-5.htm)
4. [データ ソース、ワークブック、Prep フローの Tableau Cloud への移行](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part3.htm)
5. [Tableau Cloud の更新スケジュールの再作成](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part4.htm)
6. [移行済みユーザーのパーミッションとコンテンツ アクセスの設定](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part5.htm)
7. [Tableau Cloud への残りのユーザーの追加](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part6.htm)
8. **現在位置**: ユーザー移行チェックリスト