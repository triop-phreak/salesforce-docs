---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72f7afc913e09e9314d3a1f55d6c6a5ea3873cd9f22680755a04f373868a3a02
title: 分析拡張機能を使用した接続の構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/online/ja-jp/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a593813b620100663868b5bd54a910b7dff1b2112b3b066d551b60edb6be929
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[メイン コンテンツに進む](#main-content)

# 分析拡張機能を使用した接続の構成

分析拡張機能では、R や Python などの言語を含むワークブック、Einstein Discovery、その他のツールやプラットフォームなどを使用して、Tableau の動的な計算を拡張できます。これらの設定エンドポイントを使用すると、Tableau Cloud のサイトで分析拡張機能を構成できます。詳細については、[「分析拡張機能 API」](https://tableau.github.io/analytics-extensions-api/)を参照してください。

ユーザー シナリオの詳細や、Tableau Desktop または Web 作成での分析接続の設定の詳細については、_Tableau Desktop と Web 作成のヘルプ_の「[分析拡張機能を使用した式の受け渡し](https://help.tableau.com/current/pro/desktop/ja-jp/r_connection_manage.htm)」を参照してください。

**注:** 2021 年 6 月以降、1 つのサイトに複数の分析拡張機能の接続を作成できます。これには、同じタイプの拡張機能に対して複数の接続を作成することも含まれます。これまで、1 つのサイトに作成できる Einstein Discovery 分析拡張機能は、1 つに制限されていました。詳細については、「[Tableau Cloud のリリース ノート](https://help.tableau.com/current/online/ja-jp/whatsnew_online.htm#2021-2-multiple-analytics-ext-per-TOLsite)」を参照してください。

このトピックでは、分析拡張機能を使用して Tableau Cloud でサイトを構成する方法について説明します。

## セキュリティ要件と構成

Tableau Cloud では、セキュリティ強化のために、分析拡張機能で使用される外部サービスへの暗号化チャネルと認証アクセスが必要です。

### 証明書

分析拡張機能の外部サービスを実行するサーバーは、信頼されたサード パーティ認証機関 (CA) で発行された有効な TLS/SSL 証明書を使用して構成する必要があります。Tableau Cloud は、自己署名証明書、プライベート PKI からの証明書、確立されたサード パーティ CA が信頼していない証明書などを使用して構成された外部サーバーとの接続は確立しません。

### ファイアウォール構成の許可リスト

多くの組織が展開するファイアウォールでは、ネットワーク外の既知のホストの許可リストに例外を設定する必要があります。このシナリオでは、例外として 2 つの Tableau Cloud IP アドレスを指定する必要があります。分析拡張機能サーバーへの接続に使用される Tableau Cloud IP アドレスは `44.224.205.196` と `44.230.200.109`.です。

## 分析拡張機能設定の構成

1. Tableau Cloud にサイト管理者としてサインインします。
2. \[設定\] をクリックします。
3. \[設定\] ページで \[拡張機能\] タブをクリックし、\[分析拡張機能\] までスクロールします。
4. \[サイトの分析拡張機能を有効にする\] を選択します。
5. \[新しい接続の作成\] をクリックします。
6. \[新しい接続\] ダイアログで、追加する接続タイプをクリックし、分析サービスの構成設定を入力します。
    
    ![新しい接続ダイアログが表示され、TabPy、Einstein Discovery、RServe、Analytics Extensions API の 4 つの選択オプションが接続タイプとして表示されています。](/tableau/current/ja-jp/online/ja-jp/Img/analytics-extension-site-cx-type.png)
7. 構成する必要があるオプションは、選択した接続タイプによって異なります。
    
    - Einstein Discovery 接続の場合は、\[有効\] をクリックします。
    - TabPy、Rserve、および分析拡張機能 API 接続の場合は、次の情報を入力します。
        - 接続名: 接続するサーバーのタイプを指定します。RSERVE は、Rserve パッケージを使用した R への接続に対応しています。TABPY は、TabPy を使用した Python への接続やその他の分析拡張機能への接続に対応します。
        - SSL を必須にする: 分析サービスへの接続を暗号化するには、このオプションを選択します。\[ホスト名\] フィールドで `HTTPS` URL を指定する場合は、このオプションを選択する必要があります。
        - ホスト名: 分析サービスを実行しているコンピューター名や URL を指定します。このフィールドでは大文字と小文字を区別します。
        - ポート: サービスのポートを指定します。
        - ユーザー名およびパスワードを指定してサインイン: 分析サービスの認証に使用するユーザー名とパスワードを指定するには、このオプションを選択します。
    
    **重要:** バージョン 2026.3.0 以降、新しい Rserve 接続は、TCP ではなく、既定で HTTP に設定されます。TCP 経由の Rserve 接続は引き続き構成できます。現時点では TCP 接続には、非推奨となる日付は設定されていませんが、最終的には非推奨に_なります_。
    
    非推奨になると、Rserve へのすべての接続で HTTP が必要になります。非推奨になる前に、既存の Rserve TCP 接続を HTTP に移行することをお勧めします。今すぐ移行すれば、Rserve TCP が完全に非推奨になった後、追加の変更を加える必要がなくなります。既存の Rserve 接続を TCP から HTTP に切り替える方法の詳細については、[Tableau Cloud](https://help.tableau.com/current/online/ja-jp/rserve_tcp_to_http.htm) または Tableau Server ドキュメント ([Windows](https://help.tableau.com/current/server/ja-jp/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/ja-jp/rserve_tcp_to_http.htm)) の「
8. \[保存\] をクリックします。

### 分析拡張機能接続の編集または削除

構成を編集または削除するには、サイトの \[拡張機能\] タブにある \[分析拡張機能\] に移動します。

![分析拡張機能オプションで強調表示された編集アイコンと削除アイコン。](/tableau/current/ja-jp/online/ja-jp/Img/analytics-extension-edit-delete.png)

\[編集\] アイコンまたは \[削除\] アイコンをクリックし、プロンプトに従って構成を変更します。

## スクリプト エラー

Tableau では、分析拡張機能を使用するワークブックが Tableau Cloud に適切にレンダリングされることを確認できません。必須の統計ライブラリがユーザーのコンピューター上では使用できても Tableau Cloud で使用している分析拡張機能インスタンス上では使用できない場合があります。

分析拡張機能を使用するビューがワークブックに含まれている場合、ワークブックをパブリッシュするときに警告が表示されます。

このワークシートには外部サービス スクリプトが含まれており、管理者が外部サービス接続を構成するまでターゲット プラットフォーム上では表示できません。

## このセクションの他の記事