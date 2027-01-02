---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9514b57392904a17f4351c3307c8bcc13e8e9f217323985199cd7c5ba5b09579
title: Microsoft 365 用 Tableau アプリのセットアップ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/teams_set_up.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/teams_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 512be6e08eae932a0cee3ed6a0555d0d8d4ff438558996a556a11c0e8c8cefd7
description: Set up and deploy the Tableau app for Microsoft 365, including the Teams app and the Word and PowerPoint add-in.
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Microsoft 365 用 Tableau アプリのセットアップ

Microsoft 365 用 Tableau アプリを使用すると、ユーザーは仕事の流れを妨げることなく、データを表示して理解することができます。Teams アプリを使用すると、ユーザーは Tableau ビュー (ビジュアライゼーション) とメトリクスを操作し、フォローしているメトリクスの Tableau Pulse ダイジェストとアラートを受け取ることができます。Word や PowerPoint のアドインを使用すると、ユーザーはビューやメトリクスの画像のスナップショットをドキュメントやスライドに追加することができます。また、それらのスナップショットを更新して最新の状態に保つこともできます。Excel アドインを使用すると、Tableau のビューやパブリッシュされたデータ ソースからデータをワークシートにエクスポートして、必要に応じて更新したり、Excel データを Tableau Cloud に戻してパブリッシュしたりできます。

Tableau 管理者は、アプリをインストールして設定し、既存の Tableau サイトを Microsoft 365 の環境と連携させます。Tableau Cloud 用アプリは、Microsoft Apps Marketplace から直接インストールできます。Tableau Server 用アプリをインストールするには、アプリをダウンロードしてサイド ロードします。

Microsoft 365 用 Tableau アプリの使い方については、[Microsoft 365 で Tableau コンテンツにアクセスする](https://help.tableau.com/current/server-linux/ja-jp/teams_explore.htm)を参照してください。この記事では、 アプリのセットアップについて説明します。

注: Tableau または Microsoft 365 の言語を、Tableau でサポートしている英語 (米国) 以外の言語に設定している場合、ローカライズされていない英語のテキストが表示されることがあります。

## 関連項目

- [GitHub の Tableau アプリに関する FAQ](https://github.com/tableau/tableau-app-msft-teams)
- [GitHub のリリース ノート](https://github.com/tableau/tableau-app-msft-teams/blob/main/ReleaseNotes.md)
- [Youtube の入門チュートリアル](https://www.youtube.com/watch?v=nsa123RgCO0)

## 前提条件

Microsoft 365 用 Tableau アプリを設定するには、次のアプリ、アカウント、構成が必要です。

- Tableau Cloud または Tableau Server バージョン 2023.1 以降
- Tableau Cloud のサイト管理者アカウントまたは Tableau Server のサーバー管理者アカウント
- Microsoft 365 for Enterprise サブスクリプション
- Microsoft Teams、Word、および PowerPoint
- Microsoft 365 管理者アカウント
- いずれかのユーザー マッピング属性に基づいて相互に関連付けられた、Tableau と Microsoft 365 の両方のユーザー ライセンス
- IP アドレスの範囲 `4.152.0.0/15` および `20.2.0.0/16` が許可リストに追加されます (Tableau Cloud サイトで IP フィルタリングが有効になっている場合のみ)。

### ユーザー マッピング属性

Tableau でのシングル サインオンを可能にするには、Microsoft 365 のユーザー アカウントを Tableau のユーザー アカウントにマッピングします。このマッピングは、Microsoft Teams SDK またはユーザーの Microsoft Entra プロファイルの属性を使用して設定できます。

#### Microsoft Teams SDK の属性

| 属性 | 説明 |
| --- | --- |
| [Preferred\_Username](https://learn.microsoft.com/en-us/microsoftteams/platform/tabs/how-to/authentication/tab-sso-code#:~:text=user%27s%20display%20name.-,preferred_username,-%3A%20The%20app%20user%27s) | Microsoft Teams ユーザーのメール アドレス。この値は、Microsoft Entra で定義されているメールと異なる場合があります。 |
| [User Principal Name](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/plan-connect-userprincipalname#what-is-userprincipalname) | ユーザーが Microsoft Entra にログインする主な方法。 |

#### Microsoft Entra プロファイルの属性

| 属性 | 説明 |
| --- | --- |
| [Primary Email](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%24select.-,mail,-String) | `user.mail` 属性に対応し、ユーザーのメール アドレスを表します。 |
| [Mail Nickname](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%24select.-,mailNickname,-String) | `user.mailNickname` 属性に対応し、ユーザーのエイリアスを表します。 |
| [Employee ID](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=a%20user.-,employeeId,-String) | `user.employeeId` 属性に対応し、組織によって割り当てられた従業員 ID を表します。 |
| [On-Premise Distinguished Name](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=on%20null%20values\).-,onPremisesDistinguishedName,-String) | `user.onPremiseDistinguishedName` 属性に対応し、オンプレミスの Active Directory から同期された識別名 (DN) を表します。 |
| [On-Premise User Principal Name](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=on%20null%20values\).-,onPremisesUserPrincipalName,-String) | `user.onPremiseUserPrincipalName` 属性に対応し、オンプレミスの Active Directory から同期された userPrincipalName を表します。 |
| [On-premise SAM Account Name](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%2C%20le\).-,onPremisesSamAccountName,-String) | `user.onPremiseSamAccountName` 属性に対応し、オンプレミスの Active Directory から同期された samAccountName を表します。 |
| [Extension Attribute X](https://learn.microsoft.com/en-us/graph/extensibility-overview?tabs=http) | Microsoft Entra では、ユーザーの Entra プロファイルに最大 15 個の属性を追加できます。Tableau ユーザー名が Microsoft Entra に存在しない場合は、拡張機能属性を使用して各 Entra ユーザーの Tableau ユーザー名を格納します。 |

### Tableau Server の追加の前提条件

Tableau アプリは API 呼び出しを使用して Tableau Server と通信し、インタラクティブなコンテンツを埋め込みます。これらの呼び出しは、Tableau Server に到達できる必要があります。

- Tableau Server がファイアウォールの内側にある場合、4.152.0.0/15 および 20.2.0.0/16 の IP 範囲からの内向きの HTTP 要求を許可します。
- ユーザーが Microsoft 365 にアクセスするのと同じ方法で Tableau Server にアクセスできる必要があります。
    - ユーザーが VPN を使用して Microsoft 365 にアクセスする必要がある場合、同じ VPN を使用して Tableau Server にアクセスできる必要があります。
    - ユーザーがパブリック インターネットから Microsoft 365 にアクセスできる場合、Tableau Server はパブリック インターネットからアクセスできる必要があります。
    - ユーザーがモバイル アプリ経由で Microsoft 365 にアクセスできる場合、Tableau Server がモバイル デバイスからアクセスできる必要があります。

## Tableau Server 用 アプリのインストール

Tableau Server 用アプリをインストールするには、まずアプリのマニフェストを編集してホスト名をカスタマイズします。その後、Microsoft Teams アプリ、Word と PowerPoint のアドイン、またはその両方を選択してインストールできます。Tableau Cloud 用 アプリのインストールについては、[「Tableau Cloud セットアップ ガイド」](https://help.tableau.com/current/online/ja-jp/teams_set_up.htm)を参照してください。

### アプリ マニフェストをダウンロードして編集する

1. GitHub から、「[アプリ マニフェストをダウンロード](https://github.com/tableau/tableau-app-msft-teams/raw/main/appManifest/tableau-app-for-teams-server.zip)」します。
2. マニフェスト ファイル `tableau-server-app-for-teams.zip` からファイルを抽出します。
3. テキスト エディターで `manifest.json` ファイルを開きます。
4. `manifest.json` で `*.online.tableau.com` を検索し、そのドメインを Tableau Server 環境のホスト名に置き換えます。Tableau Server の URL が `https://analytics.company.com` の場合、ホスト名は `analytics.company.com` になります。
5. 変更内容を `manifest.json` に保存します。
6. `tableau-app-for-teams-server` フォルダー内のファイルを圧縮して、変更内容を含む zip ファイルを作成します。

### Teams アプリを展開する

#### アプリのマニフェストを Microsoft Teams にアップロードする

組織のアプリ ポリシーによって、Microsoft Teams アプリをインストールできるかどうかが決まります。アプリをインストールするには、Microsoft 365 管理者アカウントが必要になる場合があります。

1. 「[Microsoft Teams 管理センター](https://admin.teams.microsoft.com)」を開きます。
2. ナビゲーション パネルで、\[Teams アプリ\]、\[アプリの管理\] の順に選択します。
3. \[アクション\]、\[新しいアプリのアップロード\] の順に選択します。
4. 編集した `tableau-server-app-for-teams.zip` ファイルをアップロードします。アプリを管理するためのリンクが記載された確認メッセージが表示されます。

#### ユーザー用にアプリをインストールしてピン留めする

アプリをインストールすると、すべてのユーザーまたは一部のユーザーが利用できるようにすることができます。アプリをピン留めして、ユーザーのアプリ バーに表示することもできます。

1. 「[Microsoft Teams 管理センター](https://admin.teams.microsoft.com)」を開きます。
2. ナビゲーション パネルで、\[Teams アプリ\]、\[セットアップ ポリシー\] の順に選択します。
3. \[インストール済みアプリ\] で \[アプリの追加\] を選択し、Tableau アプリを追加します。
4. 必要に応じて、\[ピン留めされたアプリ\] で \[アプリの追加\] を選択し、Tableau アプリを追加します。
5. 変更内容を保存します。

Tableau アプリを追加した後、ユーザーがアプリを利用できるようになるまでに最大 24 時間かかる場合があります。

### Word、Excel、PowerPoint のアドインをインストールする

Microsoft Teams 用アプリをインストールしても、Word、Excel、PowerPoint のアドインはインストールされません。アドインは、Microsoft 365 管理センターで個別にインストールします。

1. [「Microsoft 365 管理センター」](https://admin.cloud.microsoft.com)を開きます。
2. ナビゲーション パネルで \[エージェント\]、\[すべてのエージェント\] の順に選択します。
3. \[カスタム エージェントのアップロード\] を選択します。
4. 編集した `tableau-server-app-for-teams.zip` ファイルをアップロードします。
5. すべてのユーザーに対してアプリをパブリッシュするか、特定のユーザーに対してパブリッシュするか、およびアプリをプリインストールするかどうかを選択します。
6. パーミッションを受け入れます。
7. 展開を確認して終了します。

展開を終了した後、ユーザーがアドインを利用できるようになるまでに最大 72 時間かかる場合があります。

## Tableau アプリを設定する

Tableau アプリをインストールすると、アプリを設定するように Microsoft Teams から求められます。アプリを Tableau サイトに接続するためのサイト情報を設定します。

### 1.接続済みアプリを作成する

Microsoft 365 用 Tableau アプリは、接続済みアプリを使用して、シングル サインオンでユーザーを認証します。Tableau Cloud または Tableau Server でこの接続済みアプリを作成します。

1. Tableau Cloud または Tableau Server で、直接信頼の接続済みアプリを作成します。詳細については、「[Tableau Cloud で直接信頼を使用して接続済みアプリを設定する](https://help.tableau.com/current/online/ja-jp/connected_apps_direct.htm)」または「[Tableau Server で直接信頼を使用して接続済みアプリを設定する](https://help.tableau.com/current/server/ja-jp/connected_apps_direct.htm#create-a-connected-app)」を参照してください。
    
    - 接続済みアプリのドメイン許可リストを、指定したドメインのみに制限する場合は、次のドメインを許可リストに追加します。
        - `tableau-ms-teams-prod-gycea7csh5hsbfh5.a02.azurefd.net`
        - `teams.microsoft.com`
        - `*.teams.microsoft.com`
    - ユーザーが他の Microsoft プラットフォームからアプリにアクセスする場合は、「[Microsoft 365 URL](https://learn.microsoft.com/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges?view=o365-worldwide)」の一覧からその他のドメインを追加します。
2. 接続済みアプリを有効にします。
3. 接続済みアプリのシークレットを生成します。
4. 接続済みアプリのクライアント ID、シークレット ID、シークレット値をコピーします。これらの値を保存します。これらは、Microsoft 365 で Tableau サイトを設定する際に必要になります。

### 2.Tableau アプリにサイト設定を追加する

Microsoft Teams で Tableau アプリを開いたとき、まだアプリが設定されていない場合、セットアップ画面が表示されます。Word と PowerPoint でサイト設定オプションにアクセスするには、アドイン パネルの下部にある \[設定\] ボタンを選択します。

1. \[ラベル\] で、サイトに名前を付けます。この名前は、Microsoft 365 アプリのユーザーに表示されます。ラベルを入力しない場合、アプリはサイト名を表示します。このフィールドはオプションです。
2. \[Tableau サイト名\] に、サイトの URL に表示されているとおりの名前を入力します。たとえば、URL が `https://us-west-2b.online.tableau.com/#/site/mysitename/home` の場合、「`mysitename`」と入力します。アプリを Tableau Server に接続していて、既定のサイトを使用する場合は、このフィールドを空白のままにします。
3. \[ベース URL\] には、サイトの URL の `tableau.com` で終わる部分を入力します (例: `https://us-west-2b.online.tableau.com`)。
4. \[ユーザー マッピング属性\] で、シングル サインオンでのユーザーの認証に使用する Microsoft Entra 属性を選択します。
5. \[接続済みアプリ ID\]、\[接続済みアプリ シークレット ID\]、\[接続済みアプリ シークレット値\] に、接続済みアプリを作成したときにコピーした値を貼り付けます。
6. \[サイト設定の追加\] を選択します。

設定の詳細を保存する前に、Tableau アプリが接続をテストします。アプリが Tableau に接続できない場合、サイト設定は追加されません。その場合、接続済みアプリが認証できない、接続済みアプリが有効になっていない、サイト情報が正しくない、または使用しているアカウントが Tableau 管理者アカウントではないことが原因である可能性があります。また、アプリがファイアウォールの背後にあるため、Tableau Server に到達できない場合もあります。

## サイトの設定を追加または削除する

サイト設定を追加した後、その他のサイト設定を追加したり、既存のサイト設定を削除したりできます。

1. Microsoft Teams 用 Tableau アプリで、\[設定\] タブを選択します。または、Word または PowerPoint のアドイン パネルで、**\[設定\]** ボタンを選択します。
2. \[設定\] で \[Tableau サイトの設定\] タブを選択します。
3. サイトを追加するには、\[サイトの詳細の追加\] を選択します。サイトを削除するには、そのサイトの削除アイコンを選択します。これらのオプションを表示するには、現在接続している Tableau サイトのサイト管理者である必要があります。