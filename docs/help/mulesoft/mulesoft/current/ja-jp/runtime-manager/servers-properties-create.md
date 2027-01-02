---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7e205909ae38e42012e03e507b415edc893ee82278cb7a505d7912aa3b80b9f5
title: カスタムサーバープロパティの作成 (ハイブリッド)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/servers-properties-create.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/servers-properties-create
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6c355d201ff7c191da1283ca626e1b63a6f4fb3b0776712638b3d4ba60bcc96f
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# カスタムサーバープロパティの作成 (ハイブリッド)

Runtime Manager では、サーバーのプロパティを定義および設定することがきます。 これらのプロパティはキー/値ペアとして定義され、サーバーが実行されている JVM によって使用されます。 たとえば、サーバーの環境を指定できる ​`ENV=qa`​ というプロパティを設定できます。

サーバーのプロパティは、Mule がインストールされているシステムの ​`$MULE_HOME/conf/wrapper.conf`​ ファイルに保存されます。

`mule-app.properties`​ ファイルで定義されているアプリケーションプロパティは、Runtime Manager で指定されているサーバープロパティよりも優先されます。 Runtime Manager で定義されているアプリケーションプロパティは、​`mule-app.properties`​ のアプリケーションプロパティよりも優先されます。

サーバープロパティを設定する方法:

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. **\[Servers (サーバー)\]**​ タブをクリックします。
3. **\[Type (種別)\]**​ 列をクリックして詳細ペインを表示します。
4. **\[Manage Server (サーバーを管理)\]**​、​**\[Manage Group (グループを管理)\]**​、または ​**\[Manage Cluster (クラスターを管理)\]**​ をクリックします。
5. **\[Settings (設定)\]**​ ページで ​**\[Properties (プロパティ)\]**​ タブで以下を行います。
    
    ![\*\[Properties (プロパティ)\]\* タブ](_images/rtm-server-properties-tab.png)
    
    Figure 1. **\[Servers (サーバー)\]**​ ページの ​**\[Properties (プロパティ)\]**​ タブを示す矢印。
6. **\[Key (キー)\]**​ 項目にプロパティの名前を入力します。
7. **\[Value (値)\]**​ 項目にプロパティの値を入力します。
8. **\[Save (保存)\]**​ をクリックします。

カスタムプロパティを作成したら、新しいプロパティを Mule 設定に適用するためにサーバーを再起動します。

## [](#関連情報)関連情報

- [オンプレミスのアプリケーションのプロパティ管理](https://docs.mulesoft.com/jp/runtime-manager/hybrid-manage-props)
- [サーバープロパティの表示](https://docs.mulesoft.com/jp/runtime-manager/servers-properties-view)
- [サーバーのシャットダウン、再起動、削除](https://docs.mulesoft.com/jp/runtime-manager/servers-actions)