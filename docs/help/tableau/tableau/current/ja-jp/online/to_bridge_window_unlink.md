---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5c1026d326e8f62e7dd723be929a664b72a9a29c9894c34ed9eec69564e717d
title: Windows クライアントを介したデータ更新の停止
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_bridge_window_unlink.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_bridge_window_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e3ebeb001d66ae8d1a93276a9a95e03f37c8a96cf2d7446f7ee5cf3edefabd7
description: Stop refreshing data through the Tableau Bridge Windows client.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Windows クライアントを介したデータ更新の停止

このトピックでは、Bridge スケジュールを実行しているときに、データ ソースの所有者が Tableau Bridge Windows クライアントを通じてデータの更新を停止する方法について説明します。

## データ ソースの削除

Bridge の (従来の) スケジュールを使用するデータ ソースをクライアントが更新しないようにする方法の 1 つは、クライアントからデータ ソースを削除することです。

1. Windows システム トレイを開き Bridge アイコンをクリックしてクライアントを開きます。
2. データ ソースにカーソルを合わせて、データ ソース名の横にある削除アイコンをクリックします。

## 一時的または恒久的な Bridge の利用停止

- クライアントの使用を停止して、クライアントで実行されるデータ ソースの更新を一時的に停止するには、システム トレイからクライアントを開いて、右上の設定メニューで \[終了\] を選択します。
    
    終了した場合、データ ソースと接続設定はそのまま残ります。
- クライアントを停止して Tableau Cloud にリンクするデータ ソースを恒久的に削除するには、システム トレイの Tableau Bridge アイコンを右クリックし、\[リンク解除\] を選択します。
    
    ![リンク解除によりすべてのデータ情報を削除し、Tableau Cloud への更新の送信を停止する](/tableau/current/ja-jp/online/ja-jp/Img/to_sync_unlink.png)
    
    クライアントのリンク解除によっても、データベースや Tableau Cloud アカウントの保存されている認証資格情報を含め、すべての接続情報がクライアントから削除されます。

### 終了とリンク解除の影響

クライアントを終了し、クライアントが一時的に停止している間に次の更新が実施された場合、データ ソースの所有者向けに、Tableau Cloud でアラートが表示され、メール通知が送信されます。

クライアントをリンク解除する場合は、クライアントが実行する Bridge の (従来の) スケジュールを削除することをお勧めします。詳細については、以下で説明している、[クライアントをリンク解除した後で Bridge の (従来の) スケジュールを削除する](#Delete)方法を参照してください。

### クライアントをリンク解除した後で Bridge の (従来の) スケジュールを削除する

クライアントをリンク解除する場合は、クライアントが実行する Bridge の (従来の) 更新スケジュールも削除する必要があります。スケジュールが削除されない場合、更新はスケジュールどおりに試行されます。このような場合、更新失敗通知を受け取ることがあります。

1. Tableau Cloud にサインインし、データ ソースに移動します。
2. \[データ ソース\] ページで、**\[抽出の更新\]** タブをクリックします。
3. スケジュールの横にあるチェックボックスを選択し、\[アクション\] > \[削除\] を選択します。

## サイトからクライアントを恒久的に削除する

サイトからクライアントを恒久的に削除すると、Bridge の (従来の) スケジュールを設定するときにクライアントが表示されなくなります。

1. Tableau Cloud にサインインし、アカウントの設定ページに移動します。
2. \[接続されたクライアント\] で、サイトから恒久的に削除するクライアントの横にある \[削除\] をクリックします。