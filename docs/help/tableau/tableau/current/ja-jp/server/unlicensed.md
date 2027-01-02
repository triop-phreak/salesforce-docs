---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e065da5bd6504148bc9f6d667bdf9fcb83c279f82a9fed90168a58e71b34ce3a
title: ライセンス発行のトラブルシューティング
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/unlicensed.md
canonical_url: https://help.tableau.com/current/server/ja-jp/unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 044539170227ebd9582fa4270af5b79ad67509d5517979aeceae3e0ef3e75dcf
description: Troubleshoot Tableau Server licensing issues.
---
[メイン コンテンツに進む](#main-content)

# ライセンス発行のトラブルシューティング

このトピックでは、Tableau Server のライセンス発行に関連する問題のトラブルシューティングの指示を記載しています。

## フォワード プロキシ サーバーを使用したプロダクト キーのエラー

Tableau Server を実行しているコンピューターがフォワード プロキシを使用してインターネットに接続するよう構成されている場合、プロダクト キーをライセンス認証、更新、またはライセンス認証解除しようとする前に、[フォワード プロキシを使用したプロダクト キー操作の構成](https://help.tableau.com/current/server/ja-jp/activate_proxy.htm)のトピックの手順に従ってください。

## ライセンスのないサーバーの処理

Tableau では 2 つのライセンス発行モデルを提供しています。1 つはロールベース モデルで、もう 1 つはコアベース モデルですロールベースおよびコアベースのライセンス発行の詳細については、[ライセンス発行の概要](https://help.tableau.com/current/server/ja-jp/license_server_overview.htm)を参照してください。

ロールベース ライセンスでは、アクティブな各ユーザー アカウントがライセンスの対象となる必要があります。ロールベース ライセンスでは、容量が定義されているか、許可されるユーザー数が定義されています。各ユーザーにはサーバー上で一意のユーザー名が割り当てられ、サーバーに接続するときにそのユーザー名で識別する必要があります。

コアベース ライセンス発行では、システム内のユーザー アカウント数に制限はありませんが、Tableau Serverが使用できるプロセッサー コアの数が制限されます。Tableau Server を 1 つまたは複数のマシンにインストールしてクラスタを作成できますが、すべてのマシンの合計コア数がライセンスでカバーされているコア数を超えないこと、および特定のマシン上のコアがすべてライセンスでカバーされていることという制限があります。

### ライセンスを解除されたユーザーベースのサーバー

サーバーがロールベース ライセンスを解除される最も一般的な理由は、プロダクト キーまたはメンテナンス契約の有効期限切れです。

### ライセンスを解除されたコアベースのサーバー

コアベースのサーバーがライセンスなしになることには、さまざまな理由が考えられます。たとえば、プロダクト キーが有効期限切れになる場合や、ライセンス プロセスを実行中の Tableau Server ノードで、ライセンス マネージャー サービスを実行中の Tableau Server ノードに連絡を取ることができない場合などです。ライセンス プロセスの詳細については、[Tableau Server プロセス](https://help.tableau.com/current/server/ja-jp/processes.htm)を参照してください。

サーバーのライセンスが解除されると、サーバーを起動または管理できません。ただし、[tsm licenses](https://help.tableau.com/current/server/ja-jp/cli_licenses_tsm.htm) コマンドを使用してライセンスを管理できます。

### ライセンスを解除されたサーバー管理者

すべての Tableau Server 管理者には、ユーザー ライセンスが必要です。Tableau Server 管理者は、使用可能な最高のロールを常に使用します。Creator プロダクト キーが認証されると、Tableau Server 管理者がこのロールを担います。Tableau Server で使用可能な最高のロールが Explorer の場合、サーバー管理者は Explorer ロールを担います。Creator ライセンスがサーバーに追加されると、Explorer ライセンスを使用している既存のサーバー管理者アカウントは自動的に Creator ライセンスを使用するように変換されます。

TSM 管理者アカウントにはライセンスは必要ありません。

サーバー管理者が使用しているライセンスの有効期限が切れると、アカウントはライセンスを解除され、サインインできなくなります。

サーバーの管理者のライセンスの有効期限を確認します。

- [tsm licenses list](https://help.tableau.com/current/server/ja-jp/cli_licenses_tsm.htm#TSMLicenseList) を実行します。
- [Tableau カスタマーポータル](http://customer.tableausoftware.com/) に表示される日付とその日付を比較します。
- ポータルに予定されている日付が表示されない場合は、 [カスタマー サクセス](https://www.tableau.com/ja-jp/support/customer-success) に連絡してください。
- ライセンスを更新するには、[Tableau の更新](https://www.tableau.com/ja-jp/support/renew) Web ページにアクセスしてください。
- [tsm licenses activate](http://onlinehelp.tableau.com/current/server-linux/ja-jp/cli_licenses_tsm.htm#TSMActivate) コマンドを実行して、管理者アカウントの新しいライセンスをアクティブ化します。

TSM の日付がポータルの日付と一致し、次の更新操作が失敗した場合は、 [Tableau サポート](https://www.tableau.com/ja-jp/support) にお問い合わせください。

管理者アカウントのライセンスの有効期限が切れている場合、または間もなく期限切れになる場合は、アカウントの新しいライセンスをアクティブ化する必要があります。または、管理者以外のユーザーのライセンスを解除して、サーバー管理者アカウント用にライセンスを解放することもできます。

Tableau Server 管理者が Creator、Explorer、または Viewer ライセンスを使用しており、それらのライセンスの有効期限が切れる場合、利用可能であれば同じ種類の別のライセンスを使用します。ライセンス シートが利用できない場合、ユーザーは「ライセンスなし」になります。

**重要**: 新しいライセンスをアクティブ化するか、サーバー管理者アカウントのサイト ロールを転送するまで、Tableau Server を再起動しないでください。

## ロールベース ライセンス発行のトラブルシューティング

このセクションでは、ロールベースの Viewer、Explorer、および Creator ライセンスを Tableau Server または Tableau Cloud に追加する場合、またはこれらのライセンスの有効期限が切れる場合に起こる問題の解決に関する情報を提供します。利用可能な最高のライセンス タイプは Creator で、次に Explorer、最後に Viewer と続きます。ロールベース ライセンス発行の詳細については、[ライセンス発行の概要](https://help.tableau.com/current/server/ja-jp/license_server_overview.htm)を参照してください。

### ライセンスの有効期限切れのためユーザーまたは管理者がライセンスなしである

ユーザーが予期せずライセンスなしになったり、別のサイト ロールに移行することがないよう、現在使用しているライセンスの有効期限が切れる前に、以下のうちいずれかを常に実行する必要があります。

- 置換ライセンスを更新してライセンス認証する。ユーザーが Creator、Explorer、または Viewer (ビューアー) ライセンスを使用しており、それらのライセンスの有効期限が切れる場合、利用可能であれば同じ種類の別のライセンスを使用します。
- それらのユーザーのサイト ロールを、有効期限が切れていないライセンスの使用を許可するように変更する。

別のライセンスを要求するようにサイト ロールを変更する方法については、[ユーザーのサイト ロールの設定](https://help.tableau.com/current/server/ja-jp/users_site_roles.htm)を参照してください。

新しいライセンスへのユーザーの再割り当ては、以下の論理で管理されます。

- サーバー管理者ユーザーが Creator ライセンスを使用し、そのライセンスの有効期限が切れる場合 (また、置換ライセンスを利用できない)、Explorer ライセンスが利用可能であれば Explorer ライセンスに再割り当てされます。このライセンス再割り当ては、最近ログインした順番に行われます。サーバー管理者は、現在 Explorer ライセンスを使用している可能性がある他のユーザーを他に移動させます。利用可能な Creator または Explorer ライセンスがない場合、サーバー管理者はライセンスなしとなります。
- 非サーバー管理者ユーザーが Creator ライセンスを使用し、そのライセンスの有効期限が切れる場合 (また、置換ライセンスを利用できない)、ライセンスなしとなります。これらのユーザーがライセンスなしにならないようにするには、ライセンスの有効期限前にサイト ロールを変更します。これはサイト管理者 Creator サイト ロールのユーザーでは特に重要です。これらのユーザーは、サイト管理者権限を失うことがないよう、Creator ライセンスの有効期限が切れる前にサイト管理者 Explorer サイト ロールに移行する必要があります。
- 非サーバー管理者ユーザーが Explorer または Viewer ライセンスを使用し、そのライセンスの有効期限が切れる場合 (また、置換ライセンスを利用できない)、より高いライセンス タイプが利用可能であれば、そのライセンス タイプにアップグレードされます。特に、ライセンスの有効期限が切れる場合には以下が起こります。
    - Explorer ライセンスを使用するユーザーは、Creator ライセンスが利用可能であればこれに移行します (サイト ロールの変更なし)。
    - Viewer ライセンスを使用するユーザーは、利用可能であれば Explorer ライセンスに移行します。利用可能な Explorer ライセンスがない場合、Creator ライセンスが利用可能であればこれに移行します (サイト ロールの変更なし)。.
    - 高いライセンス タイプで利用可能なライセンスがない場合、これらのユーザーはライセンスなしに移行します。

上記の通りに、ユーザーは最近ログインした順番で新しいライセンスに再割り当てされ、低いライセンス タイプが最初に再割り当てされます (最初に Viewer、次に Explorer、Creator の順)。

たとえば、Viewer ライセンスを持つユーザー 2 人、Creator ライセンスを持つユーザー 1 人、Creator ライセンスを持つサーバー管理者 2 人でどのライセンスも有効期限が切れているとします。これらのユーザーで有効期限が切れていない 4 つの Explorer ライセンスが利用可能です。この状況で、次のことが以下に示す順序で起こります。

1. 最近ログインした Viewer ライセンスを持つユーザーが Explorer ライセンスに再割り当てされます。
2. 2 番目の Viewer ライセンスを持つユーザーが Explorer ライセンスに再割り当てされます。
3. 最近ログインした Creator ライセンスを持つサーバー管理者が Explorer ライセンスに再割り当てされ、2 番目の Creator ライセンスを持つサーバー管理者が Explorer ライセンスに再割り当てされます。
4. Creator ライセンスを持つユーザーはライセンスなしになります。

### Creator ライセンスを使用する場合、サーバー管理者サイト ロールは変更されない

サーバー管理者は、Tableau Server で Creator ライセンスを使用可能な場合には Creator 権限を得ますが、サイト ロール名に変更はありません。Tableau Server および Tableau Cloud の他のすべてのユーザーは、サイト ロール名に Creator を含むサイト ロールに割り当てられる場合にのみ Creator ライセンスを得ます。

### ライセンスはすぐには利用できない

Tableau Server にロールベース ライセンスを追加する場合、それらのライセンスは Tableau Server の再起動時にすべてのユーザーで利用可能になります。

### Viewer ライセンスを持つユーザーが、Tableau Desktop から Tableau Server または Tableau Cloud のワークブックを開けない

Viewer ライセンスを持ち、それとは別に Tableau Desktop ライセンスも持つユーザーは、Tableau Desktop を使用して Tableau Server または Tableau Cloud のワークブックを開くことはできません。このように Tableau Desktop を使用してワークブックを開くには、そのユーザーに Tableau Server または Tableau Cloud で Explorer または Creator ライセンスが必要です。