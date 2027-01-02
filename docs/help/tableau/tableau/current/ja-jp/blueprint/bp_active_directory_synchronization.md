---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 944e55bbf2a4f6ab591d2b11dc7e2960333cd276ee968a5bcfb4ad1730a46337
title: ユーザー プロビジョニングとグループ同期
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_active_directory_synchronization.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_active_directory_synchronization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b53ac1469e0f66c179d2d1c47ea12e0bce63ece7b62cc440127f9fa97a207a8
description: Blueprint guidance on provisioning users and synchronizing Active Directory groups in Tableau.
---
[メイン コンテンツに進む](#main-content)

# ユーザー プロビジョニングとグループ同期

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

## Tableau Server

Active Directory の認証を使用している場合は、サーバーの \[設定\] ページの \[全般\] タブで、Active Directory のすべてのグループを定期的に同期するように設定します。Linux 版 Tableau Server を使用している場合、外部ディレクトリとの通信は LDAP アイデンティティ ストアで設定して管理します。ユーザーとグループの同期という点から見ると、LDAP アイデンティティ ストアで設定された Tableau Server は Active Directory と同等です。Tableau Server の Active Directory 同期機能は、適切に設定された LDAP ディレクトリ ソリューション ([Windows](https://help.tableau.com/current/server/ja-jp/groups_globalsync.htm) | [Linux](https://help.tableau.com/current/server-linux/ja-jp/groups_globalsync.htm)) とシームレスに動作します。

## Tableau Cloud

ID プロバイダー (IdP) を使用して、Tableau Cloud のユーザーの追加や削除、グループのメンバーの追加や削除を自動化できます。Tableau Cloud の IdP ユーザー管理は、クロスドメイン ID 管理システム (SCIM) 標準を使用しています。これはユーザー ID 情報の交換を自動化するためのオープン標準です。現在、Okta および OneLogin の IdP が SCIM をサポートしています。詳細については、[「外部 ID プロバイダーを介したユーザー プロビジョニングおよびグループ同期の自動化」](https://help.tableau.com/current/online/ja-jp/scim_config_online.htm)を参照してください。