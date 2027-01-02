---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 602ecf04e14694cb0ff9a239b6e8a956fae606be0af262b4b8629a9857ee0acd
title: Tableau Server のアップグレードの概要
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b34f0332b85a3b55c4c29961d1ad54f127546f359e2c8dd0f670f79d3140aec
description: Overview of upgrading Tableau Server on Windows.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server のアップグレードの概要

このセクションの記事は、Tableau Server on Linux の既存インストールをアップグレードする際に役立ちます。実際にアップグレードを実行する_前_の計画とテストに関して推奨されるステップを説明しています。ベスト プラクティスのほか、実際のアップグレードの実行準備が整っている場合のシングル ノード サーバーおよびマルチノード インストールのアップグレード ステップに関する情報が記載されています。可能であれば考えられる落とし穴について説明し、ユーザーがこれらを回避できるようサポートします。

**注:** [Tableau リリース ナビゲーター](https://public.tableau.com/shared/26KD2Z9YJ?:display_count=n&:origin=viz_share_link)を使用すると、Tableau Desktop、Server、Prep の機能を検索したり、現在ご利用のバージョンの Tableau を新しいバージョンと比較する際に機能の一覧を表示したりできます。

Tableau Server on Windows については、[「Tableau Server のアップグレードの概要」](https://help.tableau.com/current/server/ja-jp/upgrade.htm "新しいブラウザー タブでトピックを開く")を参照してください。

### コンピューターのオペレーティング システムのアップグレード

**重要:** メジャー バージョン オペレーティング システムや Linux システム カーネルのアップグレード (たとえば、、RHEL 7.x から RHEL 8.x など) は、ブルー/グリーンのガイドラインに従って実行する必要があります。**Tableau Server をすでに実行しているマシンでは、メジャー バージョンのアップグレードを直接実行しないでください。**以下の手順に従っても、Tableau Server は起動しても不安定な状態になります。  
  
**Tableau Server を実行しているマシンで直接 OS のメジャー バージョンのアップグレードを行うと、Tableau Server のインストールはサポートされなくなります。**  
  
ブルー/グリーン更新の詳細については、[Tableau Server のアップグレードにブルー/グリーン アプローチを使用する](https://help.tableau.com/current/server-linux/ja-jp/server-upgrade-blue-green.htm)を参照してください。

Tableau Server コンピューターのオペレーティング システムまたはクラスター内のノードをアップグレードする場合は、必ずアップグレードのベスト プラクティスを確認してそれに従ってください。**メジャー アップグレード (たとえば、****、RHEL 7.x から RHEL 8.x** **など) は、ブルー/グリーンのガイドラインに従って実行する必要があります。**詳細については、[Tableau Server コンピューターの更新に関するベスト プラクティス](https://help.tableau.com/current/server-linux/ja-jp/upgrade_best_practices_server.htm)および[Tableau Server のアップグレードにブルー/グリーン アプローチを使用する](https://help.tableau.com/current/server-linux/ja-jp/server-upgrade-blue-green.htm)を参照してください。

**重要:** バージョン 2026.3 以降、Tableau Server には、PostgreSQL (リポジトリ) データベースに pgvector 拡張機能を必要とするサービスがインストールされます。このサービスは、Tableau Server バージョン 2026.2 の時点ですでにインストールされていますが、外部リポジトリを使用している場合は、pgvector 拡張機能を個別にインストールして構成する必要がある場合があります。詳細については、「[Tableau Server と PostgreSQL の pgvector 拡張機能について](https://help.tableau.com/current/server-linux/ja-jp/server_repository_pgvector.htm)」を参照してください。

## アップグレード パスを選択する

### 青/緑のアップグレード

青/緑のアップグレードは、ダウンタイムを最小限に抑える特殊なタイプのアップグレード アプローチですが、実装には知識の豊富な IT チームとリソースが必要です。これらはすべての組織に適しているわけではありませんが、適切な技術知識とスタッフを備えた組織にとっては適切なアップグレード ソリューションになる可能性があります。詳細については、「[Tableau Server のアップグレードにブルー/グリーン アプローチを使用する](https://help.tableau.com/current/server-linux/ja-jp/server-upgrade-blue-green.htm)」を参照してください。

### インプレース アップグレード

Linux で Tableau Server をアップグレードする手順については、[Tableau Server のアップグレード (Linux)](https://help.tableau.com/current/server-linux/ja-jp/sug_plan.htm)を参照してください。

## このセクションの他の記事