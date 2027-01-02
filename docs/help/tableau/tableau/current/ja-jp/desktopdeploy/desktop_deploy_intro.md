---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1a1ed18317d58ee0c96540b631a4e0d76bd93cef219f8567a6779c993c4b247
title: インストールの前に
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/desktopdeploy/desktop_deploy_intro.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a43aa7423bb24896e5479bb7bfef2b2e0db4178b5271706e9609460d0d54a4e
description: Review system requirements, product keys, and ports before installing Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# インストールの前に

この記事では、自分自身または組織内の他のユーザーのために、Tableau DesktopTableau Desktop、Tableau Prep Builder、Tableau Reader、または Tableau Public をインストールする前に知っておくべき情報の概要を説明します。

> [!IMPORTANT]
> 
> **重要:** Tableau Prep Builder と Tableau Server は同じコンピューターにインストールしないでください。ただし、Tableau Prep Builder はTableau Desktopと同じマシンにインストールすることをお勧めします。

## システム要件

Tableau Desktop、Tableau Prep Builder、Tableau Reader、Tableau Public は、Windows コンピューターまたは Mac コンピューターにインストールできます。Tableau 製品を導入するすべてのコンピューターは、サポートしているオペレーティング システム、メモリ要件、サポートしている仮想環境などの最小システム要件を満たしている必要があります。

以下の技術仕様を参照してください。

- [Tableau Desktop](https://www.tableau.com/ja-jp/products/techspecs#desktop)
- [Tableau Prep](https://www.tableau.com/ja-jp/products/techspecs#prep)
- [Tableau Public](https://www.tableau.com/ja-jp/products/techspecs#public)
- [Tableau Reader](https://www.tableau.com/ja-jp/products/techspecs#reader)

### Apple Silicon のサポート

2024.2 リリース以降、Tableau Desktop と Tableau Prep Builder には Apple Silicon のネイティブ サポートが含まれています。Apple Silicon 用の Tableau Desktop または Tableau Prep Builder のインストール パッケージを展開する前に、次のナレッジ ベースの記事を確認してください。

- [Tableau Desktop、Prep、Reader、Public での Apple Silicon のネイティブ サポート](https://help.salesforce.com/s/articleView?id=002234045&type=1)
- [Tableau Desktop と Prep Builder の Apple Silicon バージョンでは一部のデータベース コネクタがありません](https://help.salesforce.com/s/articleView?id=002234044&type=1)
- [Tableau Prep Builder の Apple Silicon (ARM) 版と Intel Mac 版は同時に実行できません](https://help.salesforce.com/s/articleView?id=002234043&type=1)

**注:** Apple Silicon インストーラーは、現在 Tableau Desktop と Tableau Prep Builder のオフラインでの有効化をサポートしていません。この機能は将来リリースされる予定です。オフラインで有効化する必要がある場合は、Intel ベースのインストーラーを使用してください。

## プロダクト キーとライセンス管理

Tableau Desktop または Tableau Prep Builder を導入するには、Creator ライセンスを購入するか、Tableau Server と Tableau Cloud で Creator のロールをすでに持っている必要があります。Creator ライセンスの購入については、「[Tableau の購入](https://buy.tableau.com/ja-jp/)」を参照してください。

Creator ライセンスを購入すると、Tableau Desktop と Tableau Prep Builder の両方がアクティブになり、Tableau Server または Tableau Cloud の Creator ライセンスが 1 つ含まれます。Creator ライセンスを購入すると、ソフトウェアをダウンロードしてインストールするために必要な情報を提供する招待メールを受信します。

Tableau Cloud または Tableau Server で ログインベースのライセンス管理 を使用している環境では、「[プロダクト キーを探す](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_product_key.htm)」を参照してください。[](https://help.tableau.com/current/server/ja-jp/license_lblm.htm)

Tableau では、さまざまなツールを使用して組織内のライセンス発行や利用状況を追跡および管理することができます。ライセンスの追跡と管理のための Tableau 提供ツールは、プロダクト キーと ログインベースのライセンス管理 のどちらを使用しているかに応じて適切なものを選択します。ライセンスの管理の詳細については、[Tableau Desktop ライセンスの使用状況の管理](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_reporting_admin.htm)を参照してください。

学生または教師の場合は、1 年間の無料ライセンスをリクエストできます。詳細については、「[アカデミック プログラム](https://www.tableau.com/ja-jp/academic)」ページにアクセスしてください。

Tableau Reader、Tableau Desktop Free Edition、Tableau Desktop Public Edition は無料で、ライセンスは必要ありません。

## ポートとインターネット アクセス

Tableau Desktop、Tableau Reader、Tableau Desktop Public Edition、および Tableau Prep Builder は、インターネットにアクセスして動作するように設計されており、一般的なポート (80 および 443) を使用します。たとえば、Tableau Desktop では、マップ ビューの読み込み、ダッシュボードでの Web ページの読み込み、ライセンス リクエストの処理を行うためにインターネット アクセスが必要です。

Tableau がインターネットに直接アクセスできない場合は、必要なドメインがアクセス可能であること、そのインターネット アクセスをコンピューターと組織のネットワーク ファイアウォールが許可するように構成されていることを確認してください。ネットワーク管理者は、ファイアウォールやプロキシ設定を構成する必要がある場合があります。

ライセンス発行用のドメインがブロックされていると、オフラインでライセンスを認証するよう、ライセンス発行認証プロセスから要求されます。これに対応するには、別のコンピューターを使用してインターネットにアクセスする必要があります。Tableau Desktop をオフラインで有効化した場合、更新プロセスでは最新のプロダクト キーが必要になります。詳細については、「[ユーザー インターフェイスからのインストール](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_download_and_install.htm)」の「Tableau Desktop をオフラインで有効化する (必要な場合)」セクションを参照してください。

詳細については、「[必要なアドレス、プロキシ、ポート](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_proxy.htm)」を参照してください。

## プロキシ環境

Tableau Prep Builder は、パススルーまたは手動プロキシ認証を使用するプロキシをサポートしていません。「[プロキシ環境のサポート](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_proxy.htm#proxy)」を参照してください。

## インストール済みのバージョン数

Tableau Desktop と Tableau Prep Builder は、複数のバージョンを並べてインストールできます。

各バージョンで共有されるインストール済みアイテム (ファイル タイプ アクション、レジストリ エントリなど) はバージョン管理されていないため、インストールされた製品の最後のバージョンに割り当てられます。

Tableau Public は、一度にインストールできるバージョンは 1 つのみです。

### Tableau Desktop 無料版インストールのトラブルシューティング

以前にライセンス認証されたバージョンがインストールされていたコンピューターに、ログインベースのライセンス管理 (LBLM) を使用して Tableau Desktop Free Edition をインストールしようとすると、Free Edition をインストールするオプションが表示されない場合があります。この場合、Tableau Desktop Free Edition をインストールする前にコンピューターで LBLM を無効にする必要があります。

## SSL の構成

Tableau Desktop と Prep Builder で SSL 対応の Tableau Server に接続するには、チェーン ファイルが必要です。SSL を使用するサーバーに接続するには、Tableau Desktop と Prep Builder がインストールされているコンピューターに必要なルート証明書がインストール済みであることを確認する必要があります。

詳細については、「[SSL の構成](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_ssl.htm)」を参照してください。

## データベース ドライバー

> [!IMPORTANT]
> 
> **重要:**Tableau Prep Builder は、64 ビット版でのみ使用可能です。32 ビットのドライバーが既にインストールされている場合、データを Tableau Prep Builder に接続するには、64 ビットのドライバーをインストールする必要があります。

Tableau はコネクターを使用してさまざまなデータベースに接続します。一部のコネクターでは、これらのデータベースと通信するためにドライバーが必要となります。ドライバーに関しては、最も簡単なアプローチは Tableau をインストールしてから、データへの接続を試みる方法です。

初めて接続を試みたときに次のようなダイアログ ボックスが表示されます。

![コネクタを使用するにはユーザーがドライバーをダウンロードする必要があることを示す警告。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/NeedDriver.PNG)

このエラーが表示された場合は、\[ドライバーのダウンロード\] ボタンをクリックして Tableau Web サイトの[「ドライバーのダウンロード」](http://www.tableau.com/ja-jp/support/drivers)ページに移動します。お使いのコネクター用の指示に従い、必要なドライバーを取得します。

Tableau Prep Builder では Oracle データベースとの接続に特定のドライバーが必要です。正しいドライバーをダウンロードするには、「[ドライバーのダウンロード](https://www.tableau.com/ja-jp/support/drivers#oracle)」ページで一番下までスクロールし、**Tableau Prep Builder: <_バージョン_\>** のドライバーを見つけてインストールします。

Tableau Desktop でサポートされているさまざまなコネクタの詳細については、ヘルプの[「コネクタの例」](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#exampleconnections_overview.htm)を参照してください。

## 互換性

異なるバージョンの Tableau Desktop 間、および Tableau Desktop、Tableau Server、Tableau Cloud の間でファイルを共有しようとすると、ファイルの互換性の問題が発生する可能性があります。インストールしようとしている Tableau Desktop のバージョンおよびその後の更新が、使用されている Tableau Server のバージョンと互換性があることを確認してください。たとえば、Tableau Server のバージョンよりも新しいバージョンの Tableau Desktop を使用している場合、Tableau Desktop から Tableau Server にパブリッシュすることはできません。

詳細については、「[Tableau バージョンの互換性](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_version_compat_top.htm)」を参照してください。

## 更新管理 (Tableau Desktop のみ)

既定では、Tableau Desktop はドット (メンテナンス) リリースが利用可能になると、そのリリースをインストールします。

ユーザーがインストールする Tableau Desktop のバージョンをより詳細にコントロールする場合は、ユーザーの製品の更新機能をオフにすることができます。ユーザーが更新できる Tableau Desktop のバージョンを制御することもできます。

インストール プロセス中にインストーラー (Windows) のカスタマイズ ページから設定するか、コマンドライン オプションを含めることで、各 Tableau Desktop の製品更新をオフにすることができます。これをオフにすると \[製品の更新をチェック\] 機能もオフになり、ユーザーは任意のタイミングで最新の Tableau Desktop メンテナンス アップデートを確認してコンピューターにインストールできるようになります。Tableau Desktop が既にインストールされている場合、レジストリ (Mac の場合は .plist) の更新を既存の Tableau Desktop クライアントに展開することで、更新を管理することができます。

ユーザー用に製品の更新を制御する方法の詳細については、[Tableau Desktop 製品の更新の制御](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_product_updates_admin.htm)を参照してください。

## ファイルの復元の管理

クラッシュが発生した場合、Tableau Desktop および Tableau Prep Builder で、進行中の作業の復元されたバージョンが自動的に作成、保存されます。

Tableau Desktop ではユーザーのワークブックが数分ごとに自動的に保存されます。また、元のファイルと同じ場所またはユーザーの \[マイ Tableau リポジトリ /ワークブック\] フォルダーに、復元されたバージョンのワークブックが Tableau ワークブック復元 (twbr) ファイルとして保存されます。新しいワークブックは、"Book1" + 数値 ID の名前で保存されます。

Tableau Prep Builder (バージョン 2020.3.3 以降) では、変更されるたびにフロー ファイルが自動的に保存されます。クラッシュまたは予期しないシャットダウンが発生した場合、復元されたバージョンのファイルは、ユーザーの \[マイ Tableau Prep リポジトリ/復元されたフロー\] フォルダーに、同じ名前の Tableau フロー復元 (tflr) ファイルとして保存されます。新しいフローは、"Flow1" という名前で保存されます。

ファイルの復元は既定で有効になっています。Tableau Desktop ユーザーは、\[ヘルプ\] メニューの \[設定とパフォーマンス\] > \[自動保存の有効化\] でこのオプションをオンまたはオフにできます。インストール時にこの機能を無効化する場合は、`AUTOSAVE` プロパティの設定を変更します。その場合、ユーザーは \[自動保存の有効化\] メニュー オプションを使用できません。

Tableau Prep Builderユーザーはこの機能をオフまたはオンにできません。代わりに、管理者が `AUTOSAVE` プロパティの設定を変更することで、インストール中に機能を無効にすることができます。

管理者はインストール後に Tableau Desktop および Tableau Prep Builder でこの機能をオフにすることもできます。詳細については、[ファイルの復元をオフにする](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_setting_changes.htm#autosave_off)を参照してください。

## このセクションの他の記事