---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74e80305d5f9efe005a6f18fb99d633a64b60de2390103e96f18db2a66bef3dd
title: Tableau Desktop および Tableau Prep Builder のアップグレード
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/desktopdeploy/desktop_deploy_upgrade.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d21e0d0fbdeab04b0bc43e9d507e4ae7846d55ff4371e8a187f73d279b6e96c7
description: Upgrade Tableau Desktop and Prep Builder to the latest release, with pre-upgrade considerations.
products:
  - Tableau Desktop
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# Tableau Desktop および Tableau Prep Builder のアップグレード

Tableau は、Tableau Desktop、Tableau Prep Builder、および Tableau Desktop Public Edition の新しいバージョンを定期的にリリースしています。新機能やその他の向上および拡張機能を活用するには、最新のバージョンにアップグレードしてください。

**注:** [Tableau リリース ナビゲーター](https://public.tableau.com/shared/F4XH68GS6?:display_count=n&:origin=viz_share_link)を使用すると、Tableau Desktop、Server、Prep の機能を検索したり、現在ご利用のバージョンの Tableau を新しいバージョンと比較する際に機能の一覧を表示したりできます。

## アップグレードする前に

- **組織内にパワー ユーザーはいますか?** その場合、残りのユーザーより前に新しいバージョンをインストールしてテストする必要があります。 Tableau は新しいバージョンをそれぞれ徹底的にテストしますが、それぞれの環境は異なるため、テスト運転は悪い考えではありません。
- **組織で Tableau Server も使用している場合**異なるバージョンの Tableau Desktop 間、および Tableau Desktop、Tableau Server、Tableau Cloud との間でファイルを共有しようとすると、互換性の問題が発生する可能性があります。インストールしようとしている Tableau Desktop のバージョンおよびその後の更新と、使用されている Tableau Server のバージョンに互換性があることを確認してください。たとえば、Tableau Server のバージョンよりも新しいバージョンの Tableau Desktop を使用している場合、Tableau Desktop から Tableau Server にパブリッシュすることはできません。詳細については、「[Tableau バージョンの互換性](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_version_compat_top.htm)」を参照してください。
- **Tableau Desktop のアップグレードを計画している場合は一般的に、Tableau Server のアップグレードも計画する必要があります。**リリース アップグレードをインストールした後、既存のワークブックを開いてから新しいバージョンで保存すると、それらはアップグレードされます。その後、これらのワークブック (および新しいバージョンを使用して作成した新しいワークブック) は、ワークブックをダウングレードしないかぎり、古いバージョンの Tableau Desktop で開くことはできません。バージョンの互換性とワークブックのダウングレードの詳細については、「[互換性の問題の検出と解決](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_compatibility.htm)」を参照してください。
- **Tableau Desktop は最新のメンテナンス リリースをインストールするように構成されていますか?** 管理者によって無効にされている場合を除き、Tableau Desktop は、既定で最新のメンテナンス アップグレード (例: 2025.3.3) が自動的にインストールされるように構成されています。
- **古いバージョンを保持する必要がありますか?** Tableau Desktop と Tableau Prep Builder は、複数のバージョンを並べてインストールできます。各バージョンで共有されるインストール済みアイテム (ファイル タイプ アクション、レジストリ エントリなど) はバージョン管理されていないため、インストールされた製品の最後のバージョンに割り当てられます。一度にインストールできる Tableau Desktop Public Edition のバージョンは 1 つのみです。
- **最新のメンテナンス リリースまたはリリース アップグレードをインストールする必要がありますか?** Tableau 製品は、常に同時にリリースされるとは限りません。新しいバージョンの Tableau Desktop をインストールするときは、Tableau Server との互換性があることを確認してください。詳細については、「[Tableau バージョンの互換性](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_version_compat_top.htm#versionDiff)」を参照してください。

アップグレードするには:

- Tableau Desktop と Tableau Prep Builder の場合は、メンテナンス リリースまたはアップグレード リリースをダウンロードします。[ダウンロード](http://www.tableau.com/ja-jp/support/esdalt) ページにアクセスして、最新のリリースを確認してください。
- Tableau Desktop Public Edition の場合は、[「Tableau Public」](https://www.tableau.com/ja-jp/products/public/download) にアクセスして、最新のインストーラーを見つけてください。
- 「[ユーザー インターフェイスからのインストール](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_download_and_install.htm)」と[コマンド ラインからのインストール](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_automate.htm)に関するページに記載されているインストール手順に従います。
- 自動製品アップグレードの場合、インストーラーは `Downloads/TableauAutoUpdate` フォルダーにダウンロードされます。`TEMP/TableauAutoUpdate` フォルダーが存在しない場合、インストーラーは `Downloads` フォルダーにダウンロードされます。

## リリース アップグレードについて知っておく必要があること

最近のリリース アップグレードで追加された新機能については、「[リリース ナビゲーター](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/shared/GYP3SDD2Z)」を参照してください。すべての Tableau 製品のリリースにおけるセキュリティ問題の解決策、バグ修正、およびその他の詳細については、「[既知の問題](https://issues.salesforce.com/)」ページを参照してください。

### 既存のワークブックとデータ ソースへの変更 (Tableau Desktop のみ)

Tableau Desktop の新しいリリース バージョンにアップグレードすると、作業していたブックマーク、ワークブック、データ ソース (つまり、コンピューター上のローカルの Tableau リポジトリ内にあるもの) は、新しいバージョンでも引き続き使用できます。Tableau リポジトリの詳細については、Tableau ヘルプの[「ファイルとフォルダー」](https://help.tableau.com/current/pro/desktop/ja-jp/environ_filesandfolders.htm)を参照してください。新しいバージョンの Tableau Desktop を起動すると、最近のワークブック、最近の接続リスト、および組織が \[Discover (発見)\] ペインに加えたカスタマイズが自動的にインポートされます。

アップグレードしたバージョンの Tableau Desktop を使用してワークブックやデータ ソースを開いて保存した後は、古いバージョンで開くことはできなくなります。代わりに、それを開くには、ワークブックをダウングレードする必要があります。

**注:** Tableau Software のベータ版プログラムに参加していた場合は、Tableau リポジトリのベータ版も所有している可能性があります。ベータ リポジトリは新しいメジャー バージョンをインストールした後も存在しますが、Tableau Desktop では使用されなくなります。新しいリリース バージョンでベータ ワークブックをアクセス可能するには、ワークブックをベータ リポジトリから新しい のリポジトリにコピーします。

### サンプル データ ソースとアクセラレーター ワークブックの変更

リリース アップグレードでは、変更して別の場所に保存したサンプル データ ソースまたはアクセラレーターを除き、古いサンプルは新しいサンプル データ ソースとアクセラレーターに置き換えられます(バージョン 2022.2 より前は、これらのアクセラレーターはサンプル ワークブックと呼ばれていました)。変更されたデータ ソースやワークブックは保持され、同等の新しいサンプル データ ソースやアクセラレーターはインストールされません。これはケース バイ ケースで行われます。たとえば、\[サンプル - スーパーストア\] データ ソースを変更し、他のサンプル データ ソースやアクセラレーターに変更を加えない場合、インストーラーは他のすべてのサンプル データ ソースとアクセラレーターを置き換えますが、\[サンプル - スーパーストア\] データ ソースは置き換えません。

### 同じコンピューターにリリース バージョンのアップグレードをインストールする

一般的に、以前のリリース バージョンを実行していたものと同じコンピューターで新しいリリース バージョンをアップグレードします。新しいバージョンをインストールする前に古いバージョンをアンインストールする必要はありません。

Tableau Desktop と Tableau Prep Builder の複数のリリース アップグレード バージョンを同じコンピューターにインストールできます。メンテナンス リリースを新しいバージョンにアップグレードすると、古いバージョンが上書きされます。

アップグレード バージョンが現在のバージョンを上書きするかどうかを判断するには、製品のバージョン番号を確認してください。次の例は、アップグレードにより現在インストールされている製品バージョンが上書きされるかどうかを示しています。

<table style="width: 100%;"><colgroup><col> <col> <col></colgroup><tbody><tr><td>現在のバージョン</td><td>アップグレード バージョン</td><td>上書きされるか?</td></tr><tr><td>2021.3.1</td><td>2021.4.1</td><td>されない</td></tr><tr><td>2021.4.1</td><td>2021.4.2</td><td>される</td></tr></tbody></table>

新しいバージョンをしばらく使用し、すべてのワークブックまたはフローをアップグレードした後、混乱を防ぐために古いバージョンはアンインストールするのが良い方法です。

### 別のコンピューターにリリース バージョンのアップグレードをインストールする

古いバージョンをインストールしたコンピューターとは別のコンピューターに Tableau Desktop または Tableau Prep Builder のリリース バージョン アップグレードをインストールする場合は、最初に元のコンピューターで Tableau Desktop または Tableau Prep Builder のプロダクト キーのライセンス認証を解除する必要があります。その後、そのプロダクト キーを使用して、新しいコンピューターで Tableau Desktop を有効化できます。ライセンスを譲渡するまで新しいバージョンを使用することはできません。これを実行する必要がある場合は、[プロダクト キーの移動または有効化の解除](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_move_or_deactivate.htm)を参照してください。

ログインベースのライセンス管理 が有効になっている Tableau Cloud または Tableau Server の環境で、Tableau Desktop または Tableau Prep Builder のリリース バージョンのアップグレードをインストールする場合、サインインするだけで Tableau Desktop または Tableau Prep Builder の新しいインストールをアクティブ化できます。以前のバージョンを非アクティブにする必要はありません。古いバージョンは、使用されていない場合、ログインベースのライセンス管理 によって自動的に再利用されます。詳細については、[「ログインベースのライセンス管理」](https://help.tableau.com/current/server/ja-jp/license_lblm.htm)を参照してください。

> [!IMPORTANT]
> 
> **重要**: Tableau Prep Builder は Tableau Desktop と連携するように設計されています。Tableau Prep Builder は Tableau Desktop と同じコンピューターにインストールすることをお勧めします。

### ワークブック テーマの更新 (Tableau Desktop のみ)

以前のバージョンから Tableau をアップグレードして、既定テーマを使用するワークブックを開くと、ワークブックはテーマに対する更新を自動的に取得します。ワークブックが既定以外のテーマに設定されている場合、その設定は保持されます。逆に、ワークブックのテーマを \[既定\] から別の、過去のテーマに変更できます。詳細については、Tableau ヘルプの[「ワークブック レベルで書式設定を変更する」](https://help.tableau.com/current/pro/desktop/ja-jp/formatting_workbook.htm)を参照してください。

### カスタム ジオコーディングの更新 (Tableau Desktop のみ)

アップグレード後、Tableau のジオコーディング データに対する修正を利用するには、カスタム ジオコーディングの更新が必要となる場合があります。[「データ ブレンドとカスタム ジオコーディング」](https://help.tableau.com/current/pro/desktop/ja-jp/maps_customgeocode_datablend.htm)(Tableau ヘルプ) を参照してください。

## メンテナンス アップグレードについて知っておく必要があること (Tableau Desktop のみ)

お使いの Tableau Desktop は、ドット (メンテナンス) リリースを通じて、最新の機能、セキュリティ上の解決策、修正プログラムを適用し、常に最新の状態に保つことができます。既定では、Tableau Desktopは\[自動製品更新\]という名前の機能を使用して、ドット リリースを自動的にインストールするよう構成されています。ドット リリースが利用可能になってから初めて Tableau Desktop を起動すると、Tableau Desktop を終了した後にダウンロードを提案するプロンプトが表示されます。更新の延期またはスキップを選択できます。(製品の更新機能では、メジャー アップグレードの自動インストールは行いません。)

また、\[ヘルプ\] メニューから \[製品の更新をチェック\] を選択することにより、いつでも製品の更新を確認することができます。新しいメンテナンス バージョンが利用可能になると、最新バージョンをダウンロードしてインストールする機会が Tableau によって提供されます。

**注:** \[Automatic Product Updates (製品の自動アップデート)\] および \[Check for Product Updates (製品アップデートをチェック)\] は、管理者がこの機能をオフにした場合は利用できません。

### 既存のワークブックとデータ ソースへの変更 (Tableau Desktop のみ)

ドット リリースでは、Tableau リポジトリのワークブック、データ ソース、およびその他のファイルに変更はなく、Tableau Desktop の内容の見た目はすべて以前と変わりません。例外として、Tableau はメンテナンス リリースで新しいデータ ソース コネクターを利用できるようにする場合があります。

個別のセキュリティ解決策、バグ修正、およびドット リリースのその他の変更の詳細については、[リリース ノート](http://www.tableau.com/ja-jp/support/releases) ページを参照してください。もう 1 つのリソースは、製品メンテナンスに関する基本情報を提供する[サブスクリプション & メンテナンス ポリシー](http://mkt.tableau.com/files/Tableau-Maintenance-Policy.pdf)です。

### メンテナンス リリースが自動的にインストールされない場合 (Tableau Desktop のみ)

コンピューターにメンテナンス アップデートがインストールされない場合、Tableau のコピーは自動更新用に構成されていないか、更新に問題が発生している可能性があります。詳細については、本ガイドのトラブルシューティングの記事の[メンテナンス アップデートのトラブルシューティング (Tableau Desktop のみ)](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_troubleshoot.htm#Maintenance_updates)セクションを参照してください。

Tableau Desktop 内で製品の更新をオンまたはオフにできます。

- \[ヘルプ\] > \[設定とパフォーマンス\] > \[製品の自動更新を有効にする\] を選択します。

このオプションは、製品のインストール時に \[製品の更新\] が有効化された場合にのみ使用できます。インストール中に機能が無効化された場合、このメニュー項目も無効化されます。