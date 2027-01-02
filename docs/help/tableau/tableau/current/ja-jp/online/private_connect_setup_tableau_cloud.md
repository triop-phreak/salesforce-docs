---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b0355b190e7154c4148ffa745506fd563d6eac87800d3aa36ad8aabcfa46f7d
title: "アウトバウンド プライベート接続の設定: Tableau Cloud"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/private_connect_setup_tableau_cloud.md
canonical_url: https://help.tableau.com/current/online/ja-jp/private_connect_setup_tableau_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2ad290540b907dad8ecd7bd0f317ec00826b1715a7071d096adf48520678a14
description: Create, assign, edit, and delete private connections in Tableau Cloud Manager.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# アウトバウンド プライベート接続の設定: Tableau Cloud

Cloud 管理者は、Tableau Cloud Manager (TCM) でプライベート接続を作成、編集、削除できます。また、サイトにプライベート接続を割り当て、Creator と Creator をサポートするグループに接続情報を提供することもできます。

## 前提条件

- **AWS エンドポイント サービスと AWS にホスティングされたデータ プロバイダーが設定されている。**AWS および AWS にホスティングされたデータ プロバイダーの設定については、「[アウトバウンド プライベート接続の設定: AWS](https://help.tableau.com/current/online/ja-jp/private_connect_setup_aws.htm)」のトピックを参照してください。
- **Cloud 管理者であり**、Tableau Cloud Manager (TCM) を使用できる。
- **TCM 設定に \[プライベート接続\] タブが表示されている。**\[プライベート接続\] タブは、Enterprise または Tableau+ ライセンス エディションの Tableau Cloud を利用し、プライベート接続エンドポイント アドオン ライセンスが少なくとも 1 つある場合に表示されます。
- **TCM に使用可能なプライベート接続の容量が表示されている。**プライベート接続の表の上部に、容量は X/Y で表され、X は現在のプライベート接続数、Y は最大数を表しています。使用可能な容量がない場合は、プライベート接続を削除するか、Tableau 営業担当者に連絡して容量を増やしてください。
- **AWS エンドポイント サービス名がわかっている。**エンドポイント サービス名は「com.amazonaws.vpce」で始まり、`com.amazonaws.vpce.us-west-1.vpce-svc-0123456789abcdef0` のようになります。エンドポイント サービス名はわかる場合もあれば、サード パーティに確認を依頼する必要がある場合もあります。これは、データ プロバイダーによって異なります。詳細については、「[アウトバウンド プライベート接続の設定: AWS](https://help.tableau.com/current/online/ja-jp/private_connect_setup_aws.htm)」のトピックを参照してください。
- **カスタム アドレスとの接続に関する許可や要件について理解している。**詳細については、「[アウトバウンド プライベート接続の設定: AWS](https://help.tableau.com/current/online/ja-jp/private_connect_setup_aws.htm)」のトピックを参照してください。

### プライベート接続を作成する

1. Tableau Cloud Manager (TCM) にログインします。
2. \[設定\] に移動します。
3. \[プライベート接続\] タブを選択します。
4. \[作成\] を選択します。

\[プライベート接続の作成\] ダイアログで、次の操作を行います。

1. \[名前\] を入力します。Cloud 管理者とサイト管理者は、プライベート接続名を表示できます。プライベート接続による機能的な影響はありませんが、管理者がプライベート接続を他のプライベート接続と区別するのに役立ちます。
2. 必要に応じて、\[説明\] を入力します。Cloud 管理者とサイト管理者は、プライベート接続の説明を表示できます。プライベート接続に機能的な影響はありませんが、管理者がプライベート接続を区別するのに役立ちます。
3. \[リージョン\] を選択します。Tableau Cloud サイトの地域を選択します。選択した地域は、AWS エンドポイント サービスのプリンシパルとして許可されている IAM ARN と一致する必要があります。Athena、Heroku Postgres、Teradata Vantage Cloud へのプライベート接続を行うには、Tableau Cloud サイトと AWS でホストされるデータ プロバイダーが同じ AWS リージョンにある必要があります。Tableau Cloud ポッドおよび関連リージョンの表については、「[Tableau Cloud の IP アドレス](https://help.tableau.com/current/online/ja-jp/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud)」を参照してください。
4. AWS の \[エンドポイント サービス名\] を入力します。エンドポイント サービス名は「com.amazonaws.vpce」で始まります。
5. エンドポイント サービスで要求されるか、許可されている場合は、エンドポイント サービスの \[カスタム アドレス\] を入力します。AWS エンドポイント サービスを管理するグループは、このフィールドにカスタム アドレスのオプションが必要かどうか、またはオプションがあるかどうかを判断するのを支援してくれるでしょう。
6. \[作成\] を選択して、プライベート接続を作成します。

![\[プライベート接続の作成\] ダイアログ](Img/private_connect_create_private_connection.png)

新しいプライベート接続が、Allocating (割り当て中) のステータスで、プライベート接続のテーブルに追加されます。

## プライベート接続のステータス

プライベート接続の \[アクション\] メニュー (...) で \[同期\] を選択すると、プライベート接続の最新のステータスを確認できます。

<table class="table--plain"><colgroup><col> <col> <col></colgroup><tbody><tr><td><strong>ステータス</strong></td><td><strong>説明</strong></td><td><strong>次のステップ</strong></td></tr><tr><td>Allocating</td><td>プライベート接続をプロビジョニングしています。これは保留状態であり、成功または失敗で終了します。</td><td><span class="uicontrol">[アクション]</span> メニュー (...) で <span class="uicontrol">[同期]</span> を選択すると、数分ごとに更新される最新のステータスを確認できます。ステータスが Allocating から変わらない場合は、Tableau Cloud サイトとエンドポイント サービスが同じ AWS エリアにあることを確認してください。</td></tr><tr><td>PendingAcceptance</td><td>プライベート接続が AWS のエンドポイント サービスによって承認される必要があるため、プロビジョニングが待機しています。</td><td>AWS で接続を受け入れます。必要に応じて、AWS のエンドポイント サービスを設定して、承認を必要としないようにします。</td></tr><tr><td>RejectedRemotely</td><td>プライベート接続が AWS のエンドポイント サービスによって拒否されました。これはエラー状態です。</td><td>エンドポイント サービスが Tableau Cloud からの接続を許可するように設定されていることを確認します。IAM ARN が AWS エンドポイント サービスで許可されているプリンシパルであることを確認します。</td></tr><tr><td>Ready</td><td>プロビジョニングが完了し、プライベート接続をサイトに割り当てることができます。</td><td><span class="uicontrol">[アクション]</span> メニュー (...) で <span class="uicontrol">[サイトに割り当て]</span> を選択すると、プライベート接続をサイトに割り当てることができます。プライベート接続がサイトに割り当てられると、サイト管理者はサイト設定の <span class="uicontrol">[プライベート接続]</span> タブでプライベート接続を確認でき、Creator はその接続を使用してコンテンツを作成できます。</td></tr><tr><td>Inactive</td><td>プライベート接続は設定されていますが、非アクティブです。30 日間Inactive のままだと、プライベート接続は削除されます。</td><td>プライベート接続が使用されていない場合は削除するか、Inactive になっている理由を解決します。</td></tr></tbody></table>

![Cloud 管理者用のプライベート接続の表](/tableau/current/ja-jp/online/ja-jp/Img/private_connect_cloud_admin_private_connection_table.png)

## サイトへのプライベート接続の割り当て

プライベート接続のステータスがReady になったら、サイトに割り当てることができます。プライベート接続がサイトに割り当てられると、サイト管理者はサイト設定の \[プライベート接続\] タブでその接続を確認でき、Creator は接続を使用してワークブックやデータ ソースを作成できます。プライベート接続で使用するデータ トラフィックは、パブリック インターネットを経由することはありません。

プライベート接続をサイトに割り当てるには、次の操作を行います。

1. プライベート接続のリストでプライベート接続を見つけます。
2. \[アクション\] メニュー (...) で \[サイトに割り当て\] を選択します。
3. サイトを選択または選択解除して、プライベート接続の割り当てを変更します。検索バーを使用してサイトを検索するか、表の見出しのチェック ボックスを選択して、すべてのサイトを選択または選択解除できます。\[割り当てを保存\] ボタンの数字は、プライベート接続が割り当てられるサイトの総数を示しています。
4. \[割り当てを保存\] を選択します。

## プライベート接続の説明を編集する

プライベート接続の説明を編集するには、次の操作を行います。

1. プライベート接続のリストでプライベート接続を見つけます。
2. \[アクション\] メニュー (...) で \[説明の編集\] を選択します。
3. 説明を編集します。
4. \[保存\] を選択します。

この説明はプライベート接続の機能には影響しませんが、管理者がプライベート接続を区別するのに役立ちます。

## プライベート接続の削除

プライベート接続を削除するには、次の操作を行います。

1. プライベート接続のリストでプライベート接続を見つけます。
2. \[アクション\] メニュー (...) で \[削除\] を選択します。
3. **\[プライベート接続の削除\]** ダイアログで \[削除\] を選択します。

このアクションは、元に戻すことはできません。プライベート接続を削除すると、そのプライベート接続を使用するワークブックやデータ ソースは機能しなくなります。さらに、すべてのプライベート接続には作成時に一意の接続アドレスが割り当てられるため、プライベート接続を再作成しても破損したワークブックやデータ ソースは元に戻りません。ただし、削除されたプライベート接続と再作成されたプライベート接続の両方でカスタム アドレスを使用しており、それらのアドレスが同じ場合、ワークブックとデータ ソースはプライベート接続を削除して再作成した後も引き続き機能します。