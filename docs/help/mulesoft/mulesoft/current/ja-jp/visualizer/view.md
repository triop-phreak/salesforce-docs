---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 08b1c802f3a1cb80f7512a717de463dc58da06fc447b4bb63986f0b53e4c312f
title: ビューの定義
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/visualizer/view.md
canonical_url: https://docs.mulesoft.com/jp/visualizer/view
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 93b8998abad8e1f8f86e5153377540c11052bf6d2b3dc8c73b166a0c75f1a803
description: MuleSoft Documentation Site
products:
  - API Visualizer
latest: true
---
# ビューの定義

「Visualizer Editor (Visualizer エディター)」権限を持つユーザーは、各環境のチームメンバーがアクセスできる 1 つの情報源を提供する自動検出可能なビューを作成できます。

ビューには、保存された検索条件の選択内容が表示されます。

- 選択された環境
- 選択されたタグ
- サービスのリストの選択されたノード
- 選択された環境およびタグに一致するデプロイ済みの新しいサービス
- **\[Show dependents and dependencies (連動と連動関係を表示)\]**​ オプションが選択されているのかどうか、サービスがデプロイされていて選択されたサービスに関連付けられているのかどうか

**\[View (ビュー)\]**​ カードのリストには、アクセス権のあるビューが表示されます (リストはドロップダウン矢印をクリックして表示)。これにより、使用可能なすべてのビューに簡単にアクセスできます。また、Anypoint Visualizer にアクセスするたびに検索条件を再調整して関連するビューを取得する必要がなくなるため、時間を節約できます。

## [](#定義済みビュー)定義済みビュー

「Visualizer Editor (Visualizer エディター)」権限を持っている場合、組織の各プロジェクトのアーキテクチャに合った一貫性のある高品質な情報源を提供するビューを作成できます。 含まれる環境の権限を持つ Anypoint Visualizer ユーザーは、​**\[View (ビュー)\]**​ カードのドロップダウンリストでこれらの自動検出可能なビューを表示できます。 定義済みビューの作成、名前変更、編集を行うことができるのは、エディターのみです。

これらのビューにより、チームメンバーは担当する領域に固有のアプリケーションのトポロジービューを表示できます。動的ビューにより、チームメンバーはプロジェクトのトラブルシューティングをより迅速かつ簡単に行い、アーキテクチャの一貫性を高めることができます。

## [](#定義済みビューを作成する)定義済みビューを作成する

定義済みビューを作成できるのは、「Visualizer Editor (Visualizer エディター)」権限を持つユーザーのみです。

1. 上部のナビゲーションバーで、ビュー名の右側にあるドロップダウン矢印をクリックします。
2. **\[+New (新規)\]**​ をクリックします。
3. **\[New view (新規ビュー)\]**​ ダイアログで、​**\[Name (名前)\]**​ にビューの名前を入力し、​**\[Save (保存)\]**​ をクリックします。
4. 含める環境、​[タグ](https://docs.mulesoft.com/jp/visualizer/use-tags-in-visualizer)​、サービスを選択してビューを設定します。
5. キャンバスで選択したノードを隠すには、​**\[Hide selected services (選択したサービスを隠す)\]**​ オプションを使用します。
6. 選択したノード以外のサービスを隠すには、​**\[Hide other services (他のサービスを隠す)\]**​ オプションを使用します。
7. **\[Save (保存)\]**​ をクリックします。

ドロップダウンメニューから ​**\[Save as (別名で保存)\]**​ を選択して新規ビューを作成することもできます。これにより、現在の検索条件の選択内容の更新を新規ビューとして保存し、元のビューを保持できます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ビューを保存すると、​<strong>本番</strong>​と ​<strong>Sandbox</strong>​ の両方の設定が保存されます。</td></tr></tbody></table>

ビューを保存すると、他のユーザーがアクセスできるようになります。つまり、その環境のアプリケーションへのアクセス権を持つユーザーのビューリストにビューが表示されます。

## [](#ビューを編集する)ビューを編集する

ユーザーは、非公開ビューの検索条件を変更して保存できます。ただし、定義済みビューを編集できるのは、「Visualizer Editor (Visualizer エディター)」権限を持つユーザーのみです。

1. 現在の検索条件に目的の変更を行います。  
    **\[View (ビュー)\]**​ カードで ​**\[Save (保存)\]**​ をクリックするまで、ビュー名の横にアスタリスクが表示されます。
2. **\[Save (保存)\]**​ をクリックします。
3. (Visualizer エディターのみ) ​**\[Save as (別名で保存)\]**​ をクリックして、更新を新規ビューとして保存し、元のビューを保持します。
    
    ![visualizer save as new view](/mulesoft/current/ja-jp/visualizer/_images/visualizer-save-as-new-view.png)

## [](#ビューの名前を変更する)ビューの名前を変更する

ユーザーは非公開ビューの名前を変更できますが、定義済みビューの名前を変更できるのは、「Visualizer Editor (Visualizer エディター)」権限を持つユーザーのみです。

1. **\[Save (保存)\]**​ の横にあるドロップダウン矢印をクリックし、​**\[Rename (名前変更)\]**​ をクリックします。
    
    ![visualizer rename view](/mulesoft/current/ja-jp/visualizer/_images/visualizer-rename-view.png)
2. **\[Rename view (ビュー名を変更)\]**​ ダイアログで、​**\[Name (名前)\]**​ に新しい名前を入力し、​**\[Save (保存)\]**​ をクリックします。

## [](#ビューの共有)ビューの共有

新規ビューが作成されて保存されると、ビューの環境とアプリケーションへのアクセス権を持つユーザーのビューリストに表示されるという意味では、定義済みビューは自動的に共有されます。

また、​**\[Save (保存)\]**​ の横にあるドロップダウン矢印から ​**\[Copy Sharing URL (共有 URL をコピー)\]**​ をクリックし、ビューを共有するユーザーに送信することもできます。

![visualizer share view](/mulesoft/current/ja-jp/visualizer/_images/visualizer-share-view.png)

## [](#ビューを削除する)ビューを削除する

ビューを削除できるのは、「Visualizer Editor (Visualizer エディター)」権限を持つユーザーのみです。

1. **\[Save (保存)\]**​ の横にあるドロップダウン矢印をクリックし、​**\[Delete (削除)\]**​ を選択します。
2. **\[Delete (削除)\]**​ を再度クリックします。

## [](#非公開ビュー)非公開ビュー

Anypoint Visualizer に初めてアクセスすると、非公開ビューが表示されます。その後、Anypoint Visualizer にアクセスするたびに、最後にアクセスしたビューに戻ります。非公開ビューには、定義済みビューが含まれており、アクセス権を持つプロジェクトの全体像を把握できます。 非公開ビューで、次の操作を実行できます。

- どのアプリケーションを非公開ビューに含めるのかを編集して保存する
- 非公開ビューの名前を変更する
- 非公開ビューに行った変更を破棄する
- 非公開ビューを PNG ファイルとしてエクスポートする

非公開ビューは削除できません。