---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 277531f26e932155d0aabc634c5a2dc3b6c81e4154b87d54a0c16245d687ab96
title: ビューとワークブックのダウンロード
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/export.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc8a6527ecd7eaa771cbdd7044d6568654138b2f455fe1d18a110d9ef79fed6c
description: Download views and workbooks as an image, PDF, CSV, PowerPoint, and other formats on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# ビューとワークブックのダウンロード

**注:** 他の形式のビューをダウンロードするのでなく、リンクを作成する場合は、[ビューの PNG、PDF、CSV へのリンク](https://help.tableau.com/current/pro/desktop/ja-jp/link_view.htm)を参照してください。Tableau Desktop を使用している場合は、「[ビューのエクスポート](https://help.tableau.com/current/pro/desktop/ja-jp/save_export_image.htm)」と「[データのエクスポート](https://help.tableau.com/current/pro/desktop/ja-jp/save_export_data.htm)」を参照してください。

1. Tableau Cloud や Tableau Server で、ビューの上部にある \[ダウンロード\] をクリックします。または、ページ上に常に表示されるダウンロード ボタン ![ダウンロード アイコン。下向きの矢印が付いた長方形で表されています。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/download_icon.png) をクリックします。
    
    ![ダウンロードする形式を選択するオプションが付いたダウンロード アイコン。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/export1_92.png)
2. ダウンロードする形式を選択します。
    
    **注:** 利用できるダウンロードの形式は、Tableau コンテンツの所有者とサイト管理者から付与されているパーミッションによって異なります。
    
    ![PowerPoint をダウンロードするオプションが強調表示されている、ダウンロードのコンテキスト メニュー](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/export_pp_online2.png)
    
    - **イメージ**:.png 形式のビューのイメージをダウンロードします。ダウンロードされたイメージには、Tableau で現在適用されているフィルター、パラメーター、選択がすべて反映されます。拡張機能または Pulse オブジェクトを含むビューについては、「[拡張機能と Pulse オブジェクトを含むビューのエクスポート](#Exportin)」を参照してください。
    - **データ**:ブラウザー ウィンドウに新しいタブが開き、ビューのサマリー データと詳細データが表示されます。また、その後、データをコンマ区切りの値 (.csv) ファイル形式でダウンロードすることもできます。
        
        ダッシュボードからダウンロードする場合は、最初に必要なデータを含む特定のシートをクリックします。
    - **クロス集計**: ダイアログ ウィンドウを開いて、ダウンロードのオプションを選択します。ダッシュボードを表示している場合は、ダッシュボードからダウンロードするシートを選択します。\[Select Format (書式設定の選択)\] で、\[.csv\] または \[Microsoft Excel .xlsx\] を選択します。
        
        ダッシュボードの場合、非表示のシートを含むすべてのシートが一覧表示されます。
        
        ダウンロードされたクロス集計には、Tableau で現在適用されているフィルター、パラメーター、選択がすべて反映されます。
    - **PDF**: ダイアログ ウィンドウを開いて、ダウンロードのオプションを選択します。**\[含める\]** から、ダウンロードするワークブックの一部を選択します。このビューを選択するか、ワークブックまたはダッシュボードから特定のシートを選択するか、すべてを選択します。\[拡大縮小\] を選択し、PDF 上での画像の外観を制御します。用紙サイズと向きを選択します。
        
        ダッシュボードを PDF 形式でダウンロードする場合、Web ページ オブジェクトは含まれません。
    - **PowerPoint**: 選択したシートが画像として個々のスライドに含まれる PowerPoint プレゼンテーションをダウンロードします。タブなしのビューでは、現在表示されているコンテンツのみを選択できます。ただし、\[このワークブックの特定のシート\] を選択すると、非表示のシートのうちダッシュボードに表示されるものを選択できます。ストーリー シートを選択すると、すべてのストーリー ポイントが個別のスライドとしてエクスポートされます。
        
        エクスポートされたプレゼンテーションには、Tableau で現在適用されているフィルター、パラメーター、選択がすべて反映されます。生成された PowerPoint ファイルには、ワークブックの名前とファイルの生成日を示すタイトル スライドが含まれます。タイトルになるのは、Tableau Cloud や Tableau Server でワークブックを開くためのハイパーリンクです。
    - **Tableau ワークブック**:Tableau Desktop で開くことができるワークブックをダウンロードします。(代替策として、Tableau Desktop で \[サーバー\] > \[ワークブックを開く\] を選択できます。)
        
        ワークブックを異なるバージョンの Tableau にダウンロードするか、または現在のバージョンを維持することができます。たとえば、ワークブックを Tableau Desktop2022.2 で開く必要がある場合は、Tableau 2022.2 を選択します。バージョンの互換性については、[旧バージョンでワークブックの互換性があるようにする](https://help.tableau.com/current/pro/desktop/ja-jp/publish_version_compatibility.htm)を参照してください。
        
        ワークブックやビューをダウンロードする場合、.twb または .twbx ファイルのコンテンツは、プレーン テキストで保存されます。ユーザーがファイルを開くと、データの意味的な手がかりとなるフィルター値を含むすべてのデータを読むことができます。

## 拡張機能と Pulse オブジェクトを含むビューのエクスポート

Tableau バージョン 2026.1 以降、Tableau Cloud での画像エクスポートでは、画像のダウンロード、サブスクリプション、および REST API エクスポートにおいて、Viz 拡張機能、ダッシュボードの拡張機能、Pulse ダッシュボード オブジェクトがサポートされます。PDF および PowerPoint のエクスポートでは、これらのオブジェクトはサポートされていないため、空白になる場合があります。

### エクスポートされる内容

- **Tableau Cloud:** エクスポートには、Tableau の信頼できる拡張機能と Pulse オブジェクトのみが含まれます。ネットワークに対応した拡張機能はレンダリングされません。
- **Tableau Server:** エクスポートには、ネットワークに対応した拡張機能、Web ページ オブジェクト、Web 画像オブジェクトなど、組織のネットワーク ポリシーに基づいて Web コンテンツ スナップショット サービスを介してアクセスできるコンテンツが含まれます。Pulse オブジェクトはサポートされていません。
- Tableau Desktop: 画像エクスポートはダッシュボードの拡張機能に対応していますが、Viz 拡張機能には対応していません。

### レンダリング状態と作成

- エクスポートには、パブリッシュされた状態または保存されたカスタム ビューが反映されます。手動選択または一時的なハイライトは保持されません。
- Web 作成では、これらのオブジェクトがダウンロードに表示される前に、ワークブックを保存する必要があります。

### Tableau Server での画像エクスポートの向上

Tableau バージョン 2026.3.1 以降、Tableau Server には、Windows と Linux の両方で、Web レンダリングされたコンテンツを含むビューの画像エクスポートに対応する Web コンテンツ スナップショット サービスが含まれています。

- **仕組み:** ビューに従来のエクスポートでキャプチャできない Web レンダリングされたコンテンツが含まれている場合、このサービスはサーバー クライアントを使用してビューを読み込み、スナップショット画像 (PNG) を生成します。
- **ネットワーク境界:** Tableau Server では、このサービスは組織のネットワーク　ポリシーおよびファイアウォール設定に従います。
- **TSM コントロール:** 既定では 1 つのインスタンスが実行されます。複数のノードにまたがってスケールすることも、このサービスを無効にして従来のエクスポートのみを使用することもできます。

注:膨大なデータをダウンロードするとサーバーのパフォーマンスに影響が出たり、正常に完了しない場合があります。一括エクスポート ジョブを実行するとき、または複雑なビューからエクスポートを生成するときは、出力を確認してください。