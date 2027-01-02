---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2aec4a44bc2ea75b44ab36547f0bf9f3dd224d54926430af662d7b8c875fd3ae
title: ビューのコメント
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/comment.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/comment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a64ddc1dc8b6cecc0d9e3fc5ab49d03d5f0290b760b3866c2576356fa24577a
description: Add comments on views and @mention other users to share data discoveries.
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# ビューのコメント

コメント機能によって、他の Tableau Server ユーザーや Tableau Cloud ユーザーとデータについて発見したことを会話で共有できるようになります。

**ヒント:** ワークブックの再パブリッシュ時にコメントを保持するには、同じワークブック名およびビュー名を使用するようにしてください。

## コメントの追加

1. ビュー上部のツールバーで、\[コメント\] ボタンをクリックします。
    
    ![コメントの追加アイコンまたは表示アイコンの上にカーソルが置かれたツールバー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/comment_toolbar_highlight.png)
2. 右側の \[コメント\] ペインにコメントを入力します。
3. コメントを他のユーザーに通知する場合は、@mention を含めます。@mention 検索では、最大 10 人のユーザーがアルファベット順に表示されます。ユーザーを見つけることができない場合は、表示名ではなくユーザー名を入力して検索してみてください (たとえば、Jane Johnson ではなく jjohnson と入力します)。
    
    ![コメントでメンションする個人名を追加するためのフィールド。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/comment_mention.png)
4. ビューにフィルターを適用している場合は、スナップショット アイコン ![角にクリップが付いた棒グラフで表された、コメント スナップショット アイコン。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/comment_snapshot_icon.png) をクリックして、説明している部分のデータを強調したインタラクティブなイメージを共有します。
    
    **注:** ビューに[ユーザーベースのフィルターリング](https://help.tableau.com/current/pro/desktop/ja-jp/publish_userfilters.htm)が適用されている場合、データのセキュリティを確保するためスナップショット アイコンは表示されません。
5. \[投稿\] をクリックします。
    
    ![棒グラフのデータ ポイントに関する 2 人のユーザー間のコメント スレッドのペイン ビュー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/comments_pane.png)
6. ビューにフィルターを適用してデータ スナップショットの詳細を確認するには、サムネイル イメージをポイントして \[表示\] をクリックします。
    
    ![棒グラフに関するコメント スナップショットのペイン ビュー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/comments_pane_view_snapshot.png)
    
    メンションされた人はコメントについての通知を受け取ります。通知は、メール または Tableau のアプリ内通知センターで受信するか、サイトが Slack ワークスペースに接続されている場合は Tableau for Slack アプリで受信できます。詳細については、[アカウント設定の管理](https://help.tableau.com/current/pro/desktop/ja-jp/useracct.htm "#change-notification-settings")および[Tableau App for Slack を使用した通知の受信、検索、共有](https://help.tableau.com/current/pro/desktop/ja-jp/slack_tableau.htm)を参照してください。

## コメントの削除

コメントが不必要または不正確な場合、簡単に削除できます。右上隅にある X をクリックするだけです。

![強調表示されたコメントを削除するための X アイコンが付いたコメント。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/comment_delete.png)

コメントの作成者、コンテンツ所有者、適切なサイト ロールを持つプロジェクト リーダー、または管理者である場合、コメントを削除できます。完全なプロジェクト リーダー アクセス権を得るために必要なサイト ロールの詳細については、Tableau Cloud ヘルプの[「プロジェクト レベルの管理」](https://help.tableau.com/current/online/ja-jp/projects.htm#project-admin "リンクより、記事が新しいブラウザー タブで開きます。")を参照してください。