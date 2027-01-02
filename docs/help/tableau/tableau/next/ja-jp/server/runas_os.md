---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d89a7a40917e22518ff1925019ef7c1caffaa983380c8be4077a4733761de4c3
title: オペレーティング システムとして動作するように実行サービス アカウントを有効化する
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/runas_os.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: caa5c8c558d92a3899df32ee4405e2ebe86eca0409f97ef513936c573d5e935b
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[メイン コンテンツに進む](#main-content)

# オペレーティング システムとして動作するように実行サービス アカウントを有効化する

Tableau Server で Kerberos 委任を使用するには、それぞれの Tableau Server ノードのオペレーティング システムとして動作するよう実行サービス アカウントのアカウントを構成する必要があります。

1. Tableau Server を実行しているコンピューターで、\[スタート\] > \[コントロール パネル\] > \[管理ツール\] > \[ローカル セキュリティ ポリシー\] を選択します。
2. \[ローカル セキュリティ設定\] ウィンドウで \[ローカル ポリシー\] を展開し、\[ユーザー権利の割り当て\] をクリックして \[オペレーティング システムの一部として動作\] を右クリックし、\[プロパティ\] を選択します。
    
    ![ローカル セキュリティ ポリシー ウィンドウにユーザー権限の割り当て設定が表示され、「オペレーティング システムの一部として機能」設定が強調表示されています。](/tableau/next/ja-jp/server/ja-jp/Img/runas_os.png)
3. \[オペレーティング システムの一部として動作\] の \[プロパティ\] ウィンドウで、\[ユーザーまたはグループの追加\] をクリックします。
4. Tableau Server の実行サービス アカウントとして `<domain>\<username>` を入力します (たとえば、`MYCOMPANY\tableau_server`)。次に \[名前の確認\] をクリックします。
5. アカウントが正常に解決されると、下線が挿入されます。\[OK\] をクリックします。
6. \[OK\] をクリックして、\[ローカル セキュリティ ポリシー\] ウィンドウを閉じます。