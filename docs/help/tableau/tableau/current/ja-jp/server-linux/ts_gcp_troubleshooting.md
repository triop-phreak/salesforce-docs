---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c43acc7fa4e771d574467b7f4848df486c26232ff7efa4686a44497db24e96d1
title: Google Cloud Platform 上での Tableau Server のトラブルシューティング
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ts_gcp_troubleshooting.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ts_gcp_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f9f84b49d98b285d9c575b8b43889198530d191e2a652ac55c991390e2c543f
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# Google Cloud Platform 上での Tableau Server のトラブルシューティング

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「[展開](https://help.tableau.com/current/server-linux/ja-jp/install.htm)」「」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

インストール後に Google Compute Engine (GCE) 仮想マシン (VM) 上の Tableau Server に、または Tableau Server へのアクセスに問題が発生した場合、これらのトラブルシューティングのヒントを確認してください。

- **リモート ブラウザーからサーバーにアクセスできない**
    
    以下の 1 つまたは複数の問題がリモート ブラウザーからのサーバーへのアクセスを妨げている可能性があります。
    
    - インスタンスにサインインして、サーバーが実行されていることを確認します。
    - GCP Compute Engine コンソールで、インスタンスへの HTTP トラフィックを許可するためのエンドポイントを構成していることを確認する。
- **次のエラー メッセージを受信します。Tableau Server is unlicensed (Tableau Server はライセンスされていません。)**
    
    このエラーは、ライセンスを認証しないでインスタンスをシャットダウンすると生じます。[Tableau サポート](http://www.tableau.com/ja-jp/support/request)に連絡してください。
- **Tableau Server ですべての CPU コアが使用されない**
    
    Tableau Server のコアベースのライセンスを使用して作業する場合、次の症状の 1 つ以上が発生する可能性があります。
    
    - Tableau Server のインストール時にインストーラーで示されるコア数が、Tableau Server を実行中のコンピューターで予期される数より少ない。
    - Tableau Server の \[ライセンス\] ページで、\[使用中のライセンス\] の下に示されるコア数が予期される数より少ない。
    - `tsm licenses list` の実行時に、Tableau Server から報告される使用中のコア数が予期される数より少ない。
    
    詳細については、[「すべてのコアが Tableau Server により認識されない」](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=ja-jp)を参照してください。