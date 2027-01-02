---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0cb8dcf46eaff16a7c4c30abeb1d14ae56ef44421b0cf7f1f6399d166d0d7be
title: Tableau Cloud サイトの作成と設定
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/guides/migration/cloud_migration_part2.md
canonical_url: https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f59b2d0a9cc7821fa187117a23d0f22e57e804e7bf71270192ad55097450631
description: これは、Tableau Cloud 手動移行ガイドです。このガイドでは、ユーザーが 100 人未満の Tableau Server 展開を、手動で Tableau Cloud に移行する方法について説明します。
---
[メイン コンテンツに進む](#main-content)

# Tableau Cloud サイトの作成と設定

これは、[Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)です。このガイドでは、ユーザーが 100 人未満の Tableau Server 展開を、手動で Tableau Cloud に移行する方法について説明します。

このガイドで説明している移行プロセスは、アカウント マネージャーと協力して Tableau ライセンスをサーバーからクラウドに移行することから始まります。移行前に Tableau Cloud をテストしたい場合は、いつでも[Tableau Cloud を試用](https://www.tableau.com/ja-jp/products/trial)できます。

## ステップ 1: Tableau アカウント マネージャーと協力してライセンスを移行する

移行の最初のステップは、アカウント マネージャーと協力してライセンスをサーバーからクラウドに移行することです。これを実施すると、両方の製品に 60 日間アクセスできます。ユーザーが 100 人以下のお客様のほとんどは、この移行プロセスを 1 週間以内に実施するため、移行時に両方の製品にアクセスする十分な時間があるはずです。さらに時間が必要な場合は、アカウント マネージャーにご相談ください。

## ステップ 2: 追加の Tableau Cloud サイトを作成する

Tableau Server で複数のサイトを作成している場合は、[Tableau Coud Manager](https://help.tableau.com/current/online/ja-jp/cloud_manager_intro.htm) を使用して Tableau Cloud で同等のサイトを作成することもできます。クラウド管理者として[サイトを追加](https://help.tableau.com/current/online/ja-jp/cloud_manager_sites.htm)すると、コンテンツ環境を分離し、ユーザーとライセンスを管理し、パーミッションを制御することができます。作成できる Tableau Cloud サイトの数は、購入した Tableau エディションによって異なります。

追加のサイトを作成したら、サイトごとにこのトピックの残りの手順を続行します。

## ステップ 3: 認証方法を指定する

デフォルトの認証方法は、ユーザー名とパスワード (TableauID) です。TableauID ユーザーが Tableau Cloud へ安全にアクセスするには、多要素認証が必要です。また、多くの業界標準のシングル サインオン オプションもサポートしています。詳細については、「[認証](https://help.tableau.com/current/online/ja-jp/security_auth.htm)」を参照して、組織に最も適した認証方法を判断してください。

## ステップ 4: サイトに慣れる

[サイト設定](https://help.tableau.com/current/online/ja-jp/sites_add.htm)を確認し、組織のニーズに合わせて適切に設定されていることを確認します。

## ステップ 5: データ接続を設定する

Tableau Cloud がデータに接続する方法は、データが保存されている場所によって異なります。それぞれの方法には異なる準備が必要な場合があり、以下に説明します。適切なオプションがわからない場合は、アカウント マネージャーにご相談ください。

### 一般に利用できるクラウド データ

一般に利用できるクラウド データには、Google ドライブ、Dropbox、OneDrive、Snowflake などがあります。

接続がデータベースの場合、Tableau Cloud でクエリを実行できるように有効化する必要がある場合があります。接続を有効化するには、「[Tableau Cloud にパブリッシュされたクラウド データへのアクセスの承認](https://help.tableau.com/current/pro/desktop/ja-jp/publish_tableau_online_ip_authorization.htm)」を参照してください。

Excel や .csv ファイルなどのフラット ファイルの場合は、Google ドライブ、Dropbox、OneDrive などのクラウド ストアにこれらのファイルを保存することをお勧めします。その後、Tableau Cloud からデータへの直接接続を有効にできます。それを選択できない場合は、ローカルに保存されたフラット ファイルへの接続を維持するように Tableau Bridge を設定する必要があります。

### オンプレミス、ローカル ファイル、プライベート クラウド データ

ローカル ファイル、プライベート クラウド データ、オンプレミス データは、たとえば、SQL Server、Oracle、ローカルの Excel ファイルなどです。

プライベート データの要件がある場合は、[Tableau Bridge](https://help.tableau.com/current/online/ja-jp/to_bridge_install.htm) をインストールして設定する必要があります。Tableau Bridge は、Tableau Cloud とファイアウォールの背後にあるデータとの間の安全な通信を提供します。データにアクセスできる別のコンピューターのファイアウォールの内側に Bridge をインストールします。「[Bridge クライアントについて](https://help.tableau.com/current/online/ja-jp/to_bridge_client.htm)」を参照してください。

オプション: ローカル ファイル (Excel、CSV など) の場合、Tableau Bridge を使用する代わりに、Google ドライブ、Dropbox、Onebox などのクラウド ストアに保存できます。

## 移行ワークフロー

このガイドは、Tableau Cloud に移行するための段階的なプロセスに従って構成されています。

1. [移行計画](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part1.htm)
2. **現在地:** Tableau Cloud サイト 00 を作成して設定する
3. [仮想接続の移行](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part2-5.htm)
4. [データ ソース、ワークブック、Prep フローの Tableau Cloud への移行](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part3.htm)
5. [Tableau Cloud の更新スケジュールの再作成](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part4.htm)
6. [移行済みユーザーのパーミッションとコンテンツ アクセスの設定](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part5.htm)
7. [Tableau Cloud への残りのユーザーの追加](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part6.htm)
8. [エンドユーザーの移行チェックリスト](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part7.htm)