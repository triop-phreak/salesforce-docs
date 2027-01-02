---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1048bfb1d0b202b90d222031062a68aa3374d904776d247bfcf37d0c6569a6d3
title: サポート アクセスの有効化
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/enable_support_access.md
canonical_url: https://help.tableau.com/current/online/ja-jp/enable_support_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8370fb918ca940fc4e228748efba725e5f6cda60aafc0c23edc66174669a5ed
description: Enable or disable Tableau Support access to your Tableau Cloud site for troubleshooting.
---
[メイン コンテンツに進む](#main-content)

# サポート アクセスの有効化

Tableau Cloud 管理者は、承認済みの Tableau サポート技術者が Tableau Cloud サイトにアクセスすることを許可して、サポート ケースのトラブルシューティングの支援を得ることができます。既定では、この機能はすべてのサイトで無効になっています。サポート アクセスを許可するにはこの機能を有効にします。

1. Web ブラウザーで管理者として Tableau Cloud にサインインし、サポート アクセスを有効にするサイトに移動します。
2. ナビゲーション パネルで、\[設定\] をクリックします。
3. \[Tableau サポート アクセス\] で、**\[Tableau サポートにサイトへのアクセスを許可する\]** を選択します。
4. \[保存\] をクリックします。

有効にすると、Tableau サポート技術者に**サポート ユーザー** ロールが割り当てられ、サイトとそのコンテンツへの管理者レベルのアクセス権が付与されます。Tableau サポート技術者は、このアクセス権を使用して情報を収集し、問題の診断や再現を行います。Tableau サポート技術者は、ユーザーが許可しない限りユーザーのサイトに変更を加えません。

サポート ユーザー ロールは、Tableau サポート技術者にのみ割り当てることができます。サポート ユーザー ロールを新規または既存のサイト ユーザーに追加することはできません。**サポート ユーザー** ロールが割り当てられたユーザーがサイトのユーザー制限に影響を及ぼすことはありません。サイトに対する**サポート ユーザー** ロールを持つユーザーを表示するには、**\[ユーザー\]** タブをクリックします。

## サポート アクセスの無効化

ザポート アクセスを無効にすると、サポート ユーザー ロールを持つユーザーは、サイトにサインオンしていても自動的にサインアウトされます。サポート アクセスを無効にしない場合は、サポート ユーザー ロールを持つユーザーは 16 日以内に自分のアカウントを削除する必要があります。サポート ユーザーが所有していたコンテンツは、在任期間が一番長いサイト管理者に割り当て直されます。