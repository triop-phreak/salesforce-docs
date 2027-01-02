---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69c14a1f340f77b90a42e6de27766f27f04defd66127a26675c29dd6cddc3a7c
title: Tableau バージョンの互換性
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/desktopdeploy/desktop_deploy_version_compat_top.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_version_compat_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 620083692ee5e86f73e5f441f7578324fd8fb192d2918cfd4deb6c9016158496
description: Understand Tableau version number formats and how to find your product version.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau バージョンの互換性

この記事では、さまざまなバージョン番号の形式と、バージョン番号の見つけ方について説明します。詳細については、「[互換性の問題の検出と解決](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_compatibility.htm)」を参照してください。

## バージョンの数値形式

_リリース アップグレード_は、Tableau から新しい機能が提供され、製品のルック ＆ フィールが更新されたときに行うものです。_メンテナンス アップグレード_によって、製品にセキュリティとバグ修正が含まれるようになります。

2022.3 以降、Tableau Desktop、Tableau Server、Tableau Prep Builder のバージョン番号は同じシーケンスに従います。

以前のリリースでは、バージョン番号は同じ順序に従っていませんでした。例:

  
|   | リリース アップグレードの例 | 最初のメンテナンス リリースの例 |
| --- | --- | --- |
| Prep Builder | 2022.1.1 | 2022.1.2 |
| Desktop と Server | 2022.1 | 2022.1.1 |

多くの場合、リリース バージョンにはさまざまな新機能やアップデートが含まれます。更新されたワークブックまたはフローを、それらの機能が存在しない前のバージョンの Tableau Server でパブリッシュしようとすると、ワークブックまたはフローの互換性が失われます。

_メンテナンス_ (またはドット) リリース バージョンでは、互換性の問題はありません。たとえば、Tableau Desktop バージョン 2022.2.1 と Tableau Desktop 2022.2.2 の間、または Tableau Desktop 2022.1.4 と Tableau Server バージョン 2022.1.7 の間などです。

これには例外が 1 つあります。Tableau では、メンテナンス リリースで新しいコネクタのサポートを導入することがあります。これにより、Tableau Desktopはアップグレードされているものの Tableau Server はアップグレードされていない場合に、Tableau Desktopと Tableau Server の間に互換性の問題が生じる可能性があります。

## バージョンの検索

UI からリリース番号を確認することで、インストールされている Tableau 製品のメジャー バージョンとマイナー バージョンを見つけることができます。

### Tableau Prep Builder

製品のリリース バージョンを確認するには、Tableau Prep Builder を開き、トップ メニューで次のいずれかを実行します。

- **Windows**: トップ メニューで \[ヘルプ\] をクリックしてから、\[Tableau Prep Builder について\] または \[Tableau Prep について\] をクリックします。
- **Mac**: トップ メニューで\[Tableau Prep Builder\] > \[Tableau Prep Builder について\] をクリックするか、\[Tableau Prep\] > \[Tableau Prep について\] をクリックします。

### Tableau Prep Conductor

Tableau Prep Conductor は、データ管理 の一部として Tableau Server バージョン 2019.1 で導入されました。Tableau Server で実行するフローをスケジュールするには、Tableau Server バージョン 2019.1 以降を使用する必要があり、Tableau Prep Conductor を有効にする必要があります。

### Tableau Desktop

使用している製品のバージョンを確認するには、Tableau Desktop を開いた状態で次の操作を実行します。

**Windows**

トップメ ニューから \[ヘルプ\] > \[Tableau について\] を選択します。

**Mac**

トップメ ニューから \[Tableau\] > \[Tableau について\] を選択します。

### Tableau Server

Tableau Server のバージョンを確認するには、Web ブラウザーで Tableau Server を開きます。トップ メニュー バーで、右上隅の情報アイコン ![円の中に疑問符。](/tableau/current/ja-jp/desktopdeploy/ja-jp/Img/prep_info_icon_server.png) をクリックし、\[Tableau Server について\] を選択します。ダイアログが開き、使用している Tableau Server のバージョンが表示されます。

### Tableau Cloud

Tableau Cloud のバージョンを確認するには、Web ブラウザーで Tableau Cloud を開きます。トップ メニュー バーで右上隅の情報アイコンをクリックし、\[Tableau Cloud について\] を選択します。ダイアログが開き、使用している Tableau Cloud のバージョンが表示されます。

Tableau Prep Conductor は、データ管理 の一部として Tableau Cloud バージョン 2019.3 で導入されました。Tableau Cloud で実行するフローをスケジュールするには、Tableau Cloud バージョン 2019.3 以降を使用して Tableau Prep Conductor を有効にする必要があります。

## このセクションの他の記事