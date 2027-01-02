---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e28625964632251b1102e40abd6dbf49ff1448a218fc2cddd0c658fc740007e7
title: サーバーのカスタマイズ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/customize.md
canonical_url: https://help.tableau.com/current/server/ja-jp/customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 69e245ac067cdcf567aebd73be91d85afd3138f53d2123e36fa5f59624de25c5
description: Customize Tableau Server web pages with your company name, logos, language, and locale.
---
[メイン コンテンツに進む](#main-content)

# サーバーのカスタマイズ

Tableau Server Web ページをカスタマイズして、自分の会社やグループ向けにパーソナライズできます。次のカスタマイズを実行できます。

- ブラウザー タブ、ツールヒント、およびメッセージに表示されるサーバー名を変更します。
- Web 環境に表示されるロゴを変更します。
    
    詳細については、[tsm customize](https://help.tableau.com/current/server/ja-jp/cli_customize.htm)を参照してください。
- Web 環境で使用する言語やビューに使用するロケールを設定します。[Tableau Server の言語とロケール](https://help.tableau.com/current/server/ja-jp/lang_intro.htm)を参照してください。
- カスタム フォントは、Tableau Server および Tableau Server に接続されるクライアント コンピューター上にインストールする必要があります。[Tableau Server でのカスタム フォントの使用](https://help.tableau.com/current/server/ja-jp/customize_fonts.htm)を参照してください。
- サーバー サインイン ページにカスタム注記を追加します。\[サインイン\] 設定でテキストを追加できます。オプションで URL を追加し、テキストをリンクにすることができます。このメモは、ユーザーがサインイン エラーを受け取った場合にも表示されます。
    
    カスタム ノートは Tableau Mobile では表示されません。Tableau Server が[アイデンティティ プール](https://help.tableau.com/current/server-linux/ja-jp/identity_pools.htm)を使用して構成されている場合、サインイン カスタマイズ ノートは、すべてのサインイン オプションの下にある Tableau Server のランディング ページと、最初のプール (TSM で構成済み) ユーザーがユーザー名とパスワードを入力するページの両方に表示されます。
    
    カスタム注記を設定するには、Tableau Server のサイトにサインインします。左側のナビゲーション ペインで、ドロップダウンのサイト一覧から \[すべてのサイトの管理\] を選択します。\[設定\] を選択し、\[サインインのカスタマイズ\] にメッセージを追加します。
    
    詳細については、[サーバー設定 (全般とカスタマイズ)](https://help.tableau.com/current/server/ja-jp/maintenance_set.htm#SignInCustom)を参照してください。
- すべてのサーバー ユーザーに表示するホーム ページのウェルカム バナーにカスタム メッセージを追加します。カスタム メッセージには、最大 120 文字のテキストとハイパーリンク、および段落区切りを 1 つ含めることができます。管理者は、サーバーの既定の Tableau ウェルカム バナーを無効にすることもできます。
    
    カスタムのウェルカム バナーを設定するには、Tableau Server 上のサイトにサインインします。左側のナビゲーション ペインで、ドロップダウンのサイト一覧から \[すべてのサイトの管理\] を選択します。\[設定\] を選択してから、\[カスタマイズ\] ページに移動します。

また、管理者やプロジェクト リーダーはサムネイル ビューにプロジェクトのイメージを追加することもできます。詳細については、[プロジェクト イメージの追加](https://help.tableau.com/current/server/ja-jp/custom_projectimage.htm)を参照してください。

## このセクションの他の記事