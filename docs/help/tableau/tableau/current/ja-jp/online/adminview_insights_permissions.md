---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a65b93d0b996d522f5e65148b36d5cbc1b9210aa0dd836d34699872c938f621
title: パーミッションのデータ ソース
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/adminview_insights_permissions.md
canonical_url: https://help.tableau.com/current/online/ja-jp/adminview_insights_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b63b47bd467ceaf3dfa6cf1148db4df32d969024a6c3732544d3508f9e1df9b8
description: Build custom views from the Permissions data source to audit user and content access on your site.
---
[メイン コンテンツに進む](#main-content)

# パーミッションのデータ ソース

パーミッションには、サイト上のすべてのユーザーとコンテンツに対する明示的なパーミッションが含まれています。管理者は、データ ソースを使用して、パーミッションのセキュリティのギャップを特定し、適切なユーザーだけがコンテンツ アイテムにアクセスできるようにすることができます。

**注:** サイト ロールによって、ユーザーが持つことのできる最大限のパーミッションが決定されます。たとえば、Viewer は、ユーザーまたはグループのルールで許可されていたとしても、Web 編集を行うことはできません。パーミッションの評価順序に基づき、ユーザーはデータ ソースに記載されているものとは異なる機能を持つ場合があります。詳細については、「[有効なパーミッション](https://help.tableau.com/current/online/ja-jp/permission_effective.htm)」を参照してください。

## カスタム ビューを作成する

サイト管理者または管理者インサイト プロジェクトへのアクセス権を付与されているユーザーは、Web 作成を使用して、または Tableau Desktop 経由で Tableau Cloud から管理者インサイトのデータ ソースに直接アクセスして、カスタム ビューを作成することができます。管理者インサイトのデータ ソースへの接続の詳細については、[管理者インサイトを使用したカスタム ビューの作成](https://help.tableau.com/current/online/ja-jp/adminview_insights.htm)を参照してください。

### 例: どのユーザーとグループがコンテンツにアクセスできるか?

次のステップに従って、コンテンツにアクセスできるユーザーとグループを表示するビューを作成します。

1. パーミッションのデータ ソースに接続します。
2. \[データ\] ペインから \[アイテム タイプ\]、\[アイテム名\]、\[アイテムの親プロジェクト名\]、\[パーミッションの制御プロジェクト名\] を \[行\] シェルフにドラッグします。これにより、サイトのコンテンツの階層ビューが作成され、パーミッションがプロジェクト レベルで設定されているか、または、個々のコンテンツ アイテムごとに設定されているかなど、パーミッションがどのように決定されているかが表示されます。
3. \[データ\] ペインから \[被付与者名\] と \[被付与者タイプ\] を \[行\] シェルフにドラッグします。これらのディメンションを追加すると、コンテンツにアクセスできるユーザーとグループが表示されます。
4. \[データ\] ペインから \[機能タイプ\] を \[行\] シェルフにドラッグします。ユーザーとグループの機能が表示されます。

## ロックされたプロジェクトと継承されたパーミッション

プロジェクトがロックされると、プロジェクトに含まれるコンテンツ アイテムは、そのプロジェクトからパーミッションを継承します。これらのアイテムには、ワークブック、データ ソース、Prep フローが含まれます。アイテムには、独自の明示的なパーミッション ルールはありません。

パーミッション データ ソースでは、ロックされたプロジェクトのコンテンツ アイテムは 1 つの行として表示されます。ここで、\[Grantee Name (被付与者名)\] と \[Capability Type (機能タイプ)\] は Null です。Null 値は、アイテムが制御プロジェクトからパーミッションを継承することを意味します。制御プロジェクトは、\[Controlling Permissions Project Name (パーミッションの制御プロジェクト名)\] フィールドによって識別されます。Null 値は、データのギャップやアクセスの欠落を示すものではありません。

コンテンツ アイテムに適用されるパーミッションを見つけるには、次の手順に従います。

1. パーミッションのデータ ソースに接続します。
2. \[データ\] ペインから \[アイテム名\]、\[アイテム タイプ\]、\[Controlling Permissions Project Name (パーミッションの制御プロジェクト名)\]、\[Grantee Name (被付与者名)\]、\[Capability Type (機能タイプ)\] を \[行\] シェルフにドラッグします。
3. \[データ\] ペインから \[アイテム名\] を \[フィルター\] シェルフにドラッグし、ロックされたプロジェクトからコンテンツ アイテムを選択します。アイテムについては、\[Grantee Name (被付与者名)\] と \[Capability Type (機能タイプ)\] の値が Null として表示されます。
4. \[アイテム名\] フィルターを編集してから、\[Controlling Permissions Project Name (パーミッションの制御プロジェクト名)\] フィールドのプロジェクト名でフィルターします。ビューには、コンテンツ アイテムに適用される被付与者と機能が表示されます。

## データをさらに活用する

Tableau Prep を使用すると、次のフィールドで権限と他の管理者インサイト データ ソースを結合して、サイトの可視性を高めることができます。複数の Tableau Cloud サイトからデータを分析している場合は、「サイト LUID = サイト LUID」でも結合する必要があります。

- 「アイテム LUID = アイテム LUID」のパーミッションにサイト コンテンツを結合する (左結合)
- 「ユーザー LUID ＝ ユーザー LUID」の TS ユーザーにパーミッションを結合する
- 「被付与者 LUID = グループ LUID」のグループにパーミッションを結合する (右結合)

> [!TIP]
> 
> **ヒント:** 分析を効率化するには、\[すべてのユーザー\] のグループ ルールを削除するか、ルールを編集してパーミッションを削除します。

詳細については、Tableau Prep ヘルプの「[データの集計、結合、ユニオン](https://help.tableau.com/current/prep/ja-jp/prep_combine.htm)」を参照してください。

## データ スキーマ

次の表には、パーミッションのデータ ソースに含まれるフィールドがリストされています。データの各行は、ユーザー、コンテンツ アイテム、パーミッション機能の組み合わせに対応します。

<table class="simple-table" style="max-width: 100%;">
                    <colgroup><col style="width: 25%;">
                    <col style="width: 25%;">
                    <col style="width: 15%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>フォルダー</th>
                            <th>フィールド名</th>
                            <th>タイプ</th>
                            <th>説明</th>
                        </tr>
                        <tr>
                            <td rowspan="3">Capabilities</td>
                            <td>Capability Type</td>
                            <td>文字列</td>
                            <td>アイテムに対して特定のアクションを実行する機能。オプションには、ビュー、フィルター、ダウンロード、削除などがあり、アイテム タイプごとに固有です。ロックされたプロジェクトのコンテンツ アイテムの場合、この値は Null になります。</td>
                        </tr>
                        <tr>
                            <td>Permissions Description</td>
                            <td>文字列</td>
                            <td>パーミッションの値の説明。</td>
                        </tr>
                        <tr>
                            <td>Permission Value</td>
                            <td>数値</td>
                            <td>コンテンツ アイテムに対する明示的なパーミッションの数値表現。値が低いほど優先順位が高くなります。たとえば、グループ (8) に対する機能の拒否は、グループ (7) 内のユーザーに対する機能の許可によって上書きされます。</td>
                        </tr>
                        <tr>
                            <td rowspan="3">Grantees</td>
                            <td>Grantee LUID</td>
                            <td>文字列</td>
                            <td>被付与者の ID。ユーザー LUID とグループ LUID のいずれか。主に REST API を介してコンテンツを参照するために使用されます。</td>
                        </tr>
                        <tr>
                            <td>Grantee Name</td>
                            <td>文字列</td>
                            <td>被付与者の名前。ユーザー メールとグループ名のいずれか。ロックされたプロジェクトのコンテンツ アイテムの場合、この値は Null になります。</td>
                        </tr>
                        <tr>
                            <td>Grantee Type</td>
                            <td>文字列</td>
                            <td>被付与者のタイプ。ユーザーとグループのいずれか。</td>
                        </tr>
                        <tr>
                            <td rowspan="7">Items</td>
                            <td>Controlling Permissions Project Name</td>
                            <td>文字列</td>
                            <td>ネストされたプロジェクトのパーミッションを制御するプロジェクトの名前。ロックされたプロジェクトのコンテンツ アイテムの場合、このフィールドによって、アイテムがパーミッションを継承するプロジェクトが識別されます。詳細については、「<a href="#locked-projects" class="xref">ロックされたプロジェクトと継承されたパーミッション</a>」を参照してください。</td>
                        </tr>
                        <tr>
                            <td>Item Hyperlink</td>
                            <td>文字列</td>
                            <td>サイト上のアイテムの完全な URL。ダッシュボード上にハイパーリンクを作成するのに役立ちます。</td>
                        </tr>
                        <tr>
                            <td>Item LUID</td>
                            <td>文字列</td>
                            <td>アイテムの LUID。LUID は各アイテム タイプおよびサイト内で一意です。主に REST API を介してコンテンツを参照するために使用されます。</td>
                        </tr>
                        <tr>
                            <td>Item Name</td>
                            <td>文字列</td>
                            <td>アイテムの表示名。</td>
                        </tr>
                        <tr>
                            <td>Item Parent Project Name</td>
                            <td>文字列</td>
                            <td>アイテムの親プロジェクトの名前。</td>
                        </tr>
                        <tr>
                            <td>Item Type</td>
                            <td>文字列</td>
                            <td>コンテンツ アイテムのタイプ。データ ソース、Prep フロー、プロジェクト、ワークブックなど。</td>
                        </tr>
                        <tr>
                            <td>Top Parent Project Name</td>
                            <td>文字列</td>
                            <td>アイテムの上位プロジェクトの名前。</td>
                        </tr>
                        <tr>
                            <td rowspan="2">Site</td>
                            <td>Site LUID</td>
                            <td>文字列</td>
                            <td>Tableau Cloud サイトの LUID。主に REST API を介してコンテンツを参照するために使用されます。</td>
                        </tr>
                        <tr>
                            <td>Site Name</td>
                            <td>文字列</td>
                            <td>Tableau Cloud サイトの名前。</td>
                        </tr>
                        <tr>
                            <td rowspan="5">-</td>
                            <td>Admin Insights Published At</td>
                            <td>日付/時刻</td>
                            <td>管理者インサイトのデータ ソースが最後にパブリッシュされた日時 (UTC)。</td>
                        </tr>
                        <tr>
                            <td>User Email</td>
                            <td>文字列</td>
                            <td>明示的なパーミッションを持つユーザーのメール アドレス。</td>
                        </tr>
                        <tr>
                            <td>User LUID</td>
                            <td>文字列</td>
                            <td>明示的なパーミッションを持つユーザーの LUID 。</td>
                        </tr>
                        <tr>
                            <td>User Site Role</td>
                            <td>文字列</td>
                            <td>ユーザーのサイト ロール。</td>
                        </tr>
                        <tr>
                            <td>Has Permission?</td>
                            <td>計算フィールド</td>
                            <td>被付与者がアイテムへのアクセスを許可されているかどうかを示します。サイト管理者機能は考慮されません。サイト管理者には、計算で考慮されるパーミションよりも多くのパーミッションがあります。</td>
                        </tr>
                    </tbody>
                </table>