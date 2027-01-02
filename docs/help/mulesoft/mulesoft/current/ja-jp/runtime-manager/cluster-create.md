---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f2c0b4416c141fe674fe339f8dddd0e9839ebff2e8bec73552ee43577d328817
title: Runtime Manager でのクラスターの作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/cluster-create.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/cluster-create
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4d78f616952952c3b78bd0a7de2823940aff220e6e3daeae1efa8fd57fa79deb
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# Runtime Manager でのクラスターの作成

アプリケーションをクラスターにデプロイするには、最初に Runtime Manager にサーバーを追加してからクラスターを作成するか、または先にクラスターを作成してからサーバーを追加できます。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">ユニキャストクラスターにサーバーを追加すると、クラスター内のすべての既存のサーバーが再起動されます。</td></tr></tbody></table>

クラスターのすべてのサーバーでオブジェクトストアの永続性を保持するには、クラスターを手動で作成し、クォーラム管理を使用します。

## [](#制限)制限

サーバーをクラスターに追加する前に、以下の制限事項に注意してください。

- サーバーには、すでにデプロイされているアプリケーションを含めることはできません。
- サーバーは、他のクラスターやグループには所属できません。
- マルチキャストサーバーの状態は、​**\[Running (実行中)\]**​ または ​**\[Disconnected (切断済み)\]**​ のどちらでも構いません。
- ユニキャストサーバーの状態は \[Running (実行中)\] である必要があります。
- クラスター内のすべてのサーバーが同じ Mule Runtime Engine バージョン (月 1 回の更新を含む) と Runtime Manager エージェントバージョンを実行している必要があります。
    
    月 1 回の更新についての詳細は、​[「月 1 回の日付パッチ更新」](https://docs.mulesoft.com/cloudhub/cloudhub-app-runtime-version-updates#monthly-date-patch-updates)​を参照してください。

## [](#クラスターの作成)クラスターの作成

クラスターを作成するには次の手順を実行します。

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. 左側のメニューで ​**\[Servers (サーバー)\]**​ を選択します。
3. **\[Create Cluster (クラスターを作成)\]**​ ボタンをクリックします。
    
    ![「Create Cluster (クラスターを作成)」 ボタン](/mulesoft/current/ja-jp/runtime-manager/_images/rtm-cluster-create.png)
    
    Figure 1. **\[Servers (サーバー)\]**​ ページの ​**\[Create Cluster (クラスターを作成)\]**​ ボタンを示す矢印。
4. **\[Create Cluster (クラスターを作成)\]**​ ページで、クラスターの名前を入力します。
    
    クラスター名では、3 ～ 40 文字の英数字 (a-z、A-Z、0-9) とハイフン (-) を使用できます。先頭や末尾をハイフンにしたり、スペースや他の文字を含めたりすることはできません。
5. **\[Unicast (ユニキャスト)\]**​ または ​**\[Multicast (マルチキャスト)\]**​ を選択します。
6. 新しいクラスターに含めるサーバーを選択します。
7. **\[Create Cluster (クラスターを作成)\]**​ ボタンをクリックします。

**\[Servers (サーバー)\]**​ リストに新しいクラスターが表示されます。サーバーが ​**\[Servers (サーバー)\]**​ リストから消えます。クラスター内のサーバーのリストを表示するには、クラスター名をクリックします。

## [](#関連情報)関連情報

- [クラスター](https://docs.mulesoft.com/jp/runtime-manager/cluster-about)
- [Runtime Manager へのサーバーの追加](https://docs.mulesoft.com/jp/runtime-manager/servers-create)
- [オブジェクトストアの永続性](https://docs.mulesoft.com/on-premises/latest/creating-and-managing-a-cluster-manually#object-store-persistence)
- [クォーラム管理](https://docs.mulesoft.com/on-premises/latest/creating-and-managing-a-cluster-manually#quorum-management)
- [サーバーのシャットダウン、再起動、削除](https://docs.mulesoft.com/jp/runtime-manager/servers-actions)
- [デプロイメントとサーバーの拡張](https://docs.mulesoft.com/jp/runtime-manager/runtime-dep-serv-limits)