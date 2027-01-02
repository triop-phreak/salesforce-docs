---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ef135859b9309a178f45def01d549818c26957450e70ed48b97a121842f6ff1
title: ログインベースのライセンス管理を使用して Tableau をライセンス認証する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/license_lblm.md
canonical_url: https://help.tableau.com/current/online/ja-jp/license_lblm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 350cc7123872bee19e3c1fa06a45f994e97acddd895e1c5955295b92b5503218
description: Activate Tableau Desktop using login-based license management with Tableau Cloud.
---
[メイン コンテンツに進む](#main-content)

# ログインベースのライセンス管理を使用して Tableau をライセンス認証する

ログインベースのライセンス管理 は、Tableau Cloud 内で Creator ロールのライセンス管理とライセンス認証を行う優先オプション であり、デフォルトで有効になっています。ログインベースのライセンス管理 を使用すると、許可されたユーザーは Tableau Cloud にサインインして、Tableau Desktop や Tableau Prep Builder のライセンス認証およびロックの解除を実施できます。ログインベースのライセンス管理 により、Tableau Desktop および Tableau Prep Builder のプロダクト キーを配布して管理する必要がなくなります。

個々の Tableau Desktop または Tableau Prep Builder を承認するために必要な Tableau Cloud サイトは 1 つだけです。Tableau Desktop と Tableau Prep Builder を使用してライセンス認証と中央型ライセンス管理を行うユーザーには、Creator のロールを割り当てることができます。また、ログインベースのライセンス管理 によってライセンス使用率をより良く把握することができます。

Tableau Cloud の管理ビューを使用して、Creator ロールの割り当て数と使用率を 1 か所で表示できます。管理ビューでは、Creator ライセンスを使用しているユーザーに関する情報が提供され、Tableau Desktop と Tableau Prep Builder の最新のライセンス リースとバージョンが表示されるため、Tableau の展開を監視するのに役立ちます。

ログインベースのライセンス管理 は以下の Tableau 製品でサポートされています。

- Tableau Cloud
- Tableau Server
- Tableau Desktop
- Tableau Prep Builder

## ログインベースのライセンス管理の動作方法

ログインベースのライセンス管理 を使用している場合、Tableau Desktop または Tableau Prep Builder は定期的に Tableau Cloud と連携し、ユーザーが Creator であることを確認し、実行する許可を得ます。Tableau Cloud は Tableau にある実行承認 (ATR) サービスに接続して、Tableau Desktop クライアントがライセンス認証を許可されていることを確認します。ATR サービス は、ライセンスと認証期間を検証および管理します。下の図は、クライアント、Tableau Cloud、およびライセンス発行サービスの間の通信プロセスを示しています。

Tableau は共通ポート (80 および 443) を使用してインターネット要求を行います。ほとんどの場合、Tableau Desktop または Tableau Prep Builder がインストールされているコンピューター、および、そのコンピューターを稼動させているネットワークは、必要なアクセスを許可するよう既に設定されています。Tableau で使用されるポートの詳細については、[「インターネット アクセス要件」](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_proxy.htm)を参照してください。

#### ログインベースのライセンス管理 と Tableau Cloud

![Tableau Cloud を使用したログインベースのライセンス管理において、ライセンスを授受するコンポーネント間の通信プロセスを示す図。](/tableau/current/ja-jp/online/ja-jp/Img/virtual_desktop_online_lblm.png)

1. Tableau Desktop または Tableau Prep Builder をインストールし、**\[認証資格情報を使用してライセンス認証\]** を選択します。Tableau Cloud サイトにサインインします。
2. Tableau Cloud は、ユーザーが Creator であることを確認します。そうでない場合は、エラーが発生します。そうである場合、Tableau Cloud が ATR サービスと通信します。
3. ATR サービスは ATR リースを Tableau Cloud に返します。
4. Tableau Cloud は Tableau Desktop またはTableau Prep Builder に ATR リリースを提供してライセンス認証を完了します。

## ログインベースのライセンス管理を使用する

ログインベースのライセンス管理を使用するには、Tableau Desktop をインストールして Tableau Cloud とともに使用する必要があります。

### ステップ 1: ログインベースのライセンス管理を有効にする

ログインベースのライセンス管理 は、Tableau Cloud および Tableau Desktop では既定で有効になっています。ログインベースのライセンス管理 を使用するには、Tableau Desktop をインストールして Tableau Cloud で有効化する必要があります。Tableau Desktop を有効にする場合は、[ステップ 3: Tableau Desktop 有効化する](#Step_3)に進んでください。

Tableau Desktop や Tableau Prep Builder のインストール時に ログインベースのライセンス管理 設定を変更する

コマンドラインで ログインベースのライセンス管理 設定を変更するには、管理者としてコンピュータのコマンド ラインからインストーラー .exe ファイルを実行します。msi ファイルを抽出する必要がある場合は、[「Windows (MSI) インストーラーの抽出と実行」](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_automate.htm#msi)の手順を実行します。

既定の 14 日/1,209,600 秒以外の期間を使用するには、`ATRREQUESTEDDURATIONSECONDS` スイッチを含めます。例:

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 ATRREQUESTEDDURATIONSECONDS=43200`

.exe ファイルが格納されているディレクトリからコマンドを実行するか、コンピューターの .exe ファイルへの完全パスを指定する必要があります。ネットワーク上の共有ディレクトリからセットアップ プログラムを実行しないでください。代わりに、インストール先の PC 上のディレクトリに .exe ファイルをダウンロードします。

次の例は、ログインベースのライセンス管理を無効にする Windows インストーラー コマンドを示しています。

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 LBLM=disabled`

または

`tableauPrepBuilder-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 LBLM=disabled`

ログインベースのライセンス管理 を使用するときにユーザーがアクティブ化に使用する Tableau Server の既定の URL を設定するには、`ACTIVATIONSERVER` または `WorkGroupServer` オプションを追加します。

exe を更新するには:

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 ACTIVATIONSERVER=http://<tableau_online_site_url>`

レジストリを更新するには:

`reg.exe add HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau 2024.2\Settings /f /v WorkGroupServer /d https://<tableau_server_url>`

**注:**`ACTIVATIONSERVER` オプションは、初回のライセンス認証のみを目的としています。以前にこのバージョンの Tableau にサインインしたことがある場合は、`WorkGroupServer` (Windows) または `WorkgroupServer` (macOS) オプションを使用します。たとえば、Windows で Tableau Desktop を使用していて、以前に正常にサインインしたことがある場合は、`WorkGroupServer` オプションを使用してアクティベーション サーバーを指定します。macOS の Tableau Desktop では、`WorkgroupServer` オプションを使用します。macOS では、このオプションは大文字と小文字を区別し、小文字の "g " が使用されます。

レジストリの編集によって Tableau Desktop でログインベースのライセンス管理を変更します

Tableau Desktop が既にインストールされている場合は 、Windows レジストリを編集して ログインベースのライセンス管理 設定を変更できます。

ログインベースのライセンス管理 をオフにするには :

`reg.exe add HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ATR /f /v LBLM /d disabled`

ログインベースのライセンス管理唯一のログインオプションを作成するには:

`reg.exe add HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ATR /f /v LBLM /d required`

または、レジストリディレクトリを編集して、ログインベースのライセンス管理 を有効、無効、または必須オプションに設定できます。

1. Tableau Desktop を実行しているコンピューターの管理者として、変更を加える前にレジストリ ファイルのバックアップを作成してください。
2. レジストリを編集し、 `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau`で ATR という名前のハイブを見つけ、必要な設定を反映するように LBLM 値を変更します。
    
    1. 名前: LBLM。
    2. データ:enabled、disabled、または required。
3. Tableau を再起動して変更を有効にします。

ログインベースのライセンス管理 設定を Tableau Desktop macOS で変更する

macOS 上で ログインベースのライセンス管理 設定を変更するには、ターミナル ウィンドウで次のコマンドを実行して preferences ファイルを更新した後、Tableau Desktop をインストールまたは再起動します。

ログインベースのライセンス管理 をオフにするには :

`sudo defaults write /Library/Preferences/com.tableau.ATR LBLM "disabled"`

ログインベースのライセンス管理唯一のログインオプションを作成するには:

`sudo defaults write /Library/Preferences/com.tableau.ATR LBLM "required"`

macOS で ログインベースのライセンス管理 を使用するときに、ユーザーがアクティブ化に使用する Tableau Server の既定の URL を設定します。

初回アクティブ化:

`sudo defaults write /Library/Preferences/com.tableau.ATR LBLM "required"`

2 回目以降のアクティブ化:

`sudo defaults write /Library/Preferences/com.tableau.Tableau-<version> Settings.WorkgroupServer "https://<tableau_server_url>"`

**注:** macOS の Tableau Desktop では、`WorkgroupServer` オプションを使用します。macOS では、このオプションは大文字と小文字を区別し、小文字の "g " が使用されます。

#### ログインベースのライセンス管理設定

次の設定を使用して ログインベースのライセンス管理を変更し、ATR 期間を設定し、アクティブ化サーバーの URL を設定します。

<table class="simple-table" style="width: 100%;">
                        <colgroup><col style="width: 154px;">
                        
                        <col style="width: 155px;">
                        
                        <col style="width: 587px;">
                        
                        </colgroup><tbody>
                            <tr>
                                <td><b>設定</b>
                                </td>
                                <td><b>値</b>
                                </td>
                                <td><b>説明</b>
                                </td>
                            </tr>
                            <tr>
                                <td><code>LBLM</code>
                                </td>
                                <td>enabled、disabled、または required</td>
                                <td>
                                    <p><code>enabled</code> (既定値) に設定すると、ライセンス発行画面に 2 種類のライセンス認証オプション (プロダクト キー、認証資格情報) が表示されます。</p>
                                    <p><code>disabled</code> に設定すると、<span class="mc-variable Variables.IBA_lowercase variable">ログインベースのライセンス管理</span> がライセンス画面に表示されません。</p>
                                    <p><code>required</code> に設定すると、<span class="mc-variable Variables.IBA_lowercase variable">ログインベースのライセンス管理</span> が <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> をライセンス認証する唯一の方法になります (ライセンス発行画面が表示されるとき、認証資格情報によるライセンス認証のオプションだけが表示されます)。</p>
                                    <p class="note"><b>注:</b><code>LBLM</code> が enabled または required に設定されている場合は、レポート作成も有効になります。</p>
                                </td>
                            </tr>
                            <tr>
                                <td><code>ATRREQUESTEDDURATIONSECONDS</code>
                                </td>
                                <td>1209600</td>
                                <td>
                                    <p>実行の承認 (ATR) の期間 (秒) を設定します。これは、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> と Tableau Prep Builder のインスタンスが実行を承認される期間です。既定値は 1209600 秒 (14 日) です。値で区切り文字としてコンマを使用しないでください。</p>
                                </td>
                            </tr>
                            <tr>
                                <td><code>ACTIVATIONSERVER</code>
                                </td>
                                <td>
                                    <p>http://&lt;tableau_online_site_url&gt;</p>
                                </td>
                                <td>初回アクティブ化の場合、ユーザーがアクティブ化に使用する <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> のサイトの既定の URL を設定します。</td>
                            </tr>
                            <tr>
                                <td><code>WorkGroupServer</code> (Windows) <code>WorkgroupServer</code> (macOS)</td>
                                <td>
                                    <p>http://&lt;tableau_server_url&gt;</p>
                                </td>
                                <td>
                                    <p>Windows レジストリまたは macOS plist を更新する場合は、ユーザーが <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> のアクティブ化に使用する既定の URL を設定します。</p>
                                    <p class="note"><b>注:</b> macOS の <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> では、WorkgroupServer オプションを使用します。macOS では、このオプションは大文字と小文字を区別し、小文字の "g " が使用されます。</p>
                                </td>
                            </tr>
                            <tr>
                                <td><code>REPORTINGFREQUENCYSECONDS</code>
                                </td>
                                <td>3600</td>
                                <td><span class="mc-variable Variables.IBA_lowercase variable">ログインベースのライセンス管理</span> レポートを <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> または <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> に送信する頻度の既定値 (秒単位) を設定します。設定できる最小値は 60 秒で、デフォルトは 3,600 秒 (1 時間) です。この設定を変更して、<span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> の負荷を軽減 したり、ネットワーク トラフィックを削減したりします。実行承認 (ATR) リース期間の設定値に関わらず、<code>REPORTINGFREQUENCYSECONDS</code> で、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> または <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span> クライアントが <span class="mc-variable Variables.IBA_lowercase variable">ログインベースのライセンス管理</span> ライセンス認証を <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> または <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> に報告する時間間隔を設定します。</td>
                            </tr>
                        </tbody>
                    </table>

仮想展開の追加構成

Tableau Desktop と Tableau Prep Builder は、Tableau CloudまたはTableau Serverに定期的に連絡し、Tableau がライセンスベースで実行を許可されていることを検証します。Tableau CloudまたはTableau Serverは、ATR サービスに連絡し、ライセンスと承認ウィンドウの長さを検証します。

Tableau Desktop または Tableau Prep Builder の仮想（永続的ではない）展開を設定する際は、使用超過のアクティブ化エラーメッセージを回避するために、期間は 4 時間または 8 時間などの低い値のいずれかに設定する必要があります。仮想マシン (VM) が返された後、ATR サービスは、アクティブ化の監視を処理します。

Tableau Desktop をエンド ユーザーにパブリッシュする前に、ソース画像で次のフラグを使用する必要があります。各エンド ユーザーは、新しい VM が配信される都度 Tableau Server または Tableau Cloud にログインすることでソフトウェアをアクティブ化します。エンド ユーザーが Tableau Server またはTableau Cloud で Tableau Creator である場合は、プロダクト キーを入力する必要はありません。

VM上の Tableau Desktop または Tableau Prep Builder でログインベースのライセンス管理を使用している場合、Tableau Desktop または Tableau Prep Builder で新しい VM を起動するたびにライセンス情報が変更されたというエラー メッセージが表示されることがあります。このエラーによって再起動が強制的に実行され、Tableau Desktop を有効にするよう求めるメッセージが表示されます。このエラーは、ATR サービスがライセンス キャッシュと一致しない新しいトークンを送信するために発生します。

#### Microsoft Windows

Microsoft Windows でこの問題が発生しないようにするには、Windows インストーラーで `SYNCHRONOUSLICENSECHECK` および `SILENTLYREGISTERUSER`オプションを使用します。例:

`tableau-setup-std-tableau-2024 SYNCHRONOUSLICENSECHECK="true" SILENTLYREGISTERUSER="true" ATRREQUESTEDDURATIONSECONDS=14400`

または

`tableauDesktop-64bit-2024-2-0.exe /quiet /norestart ACCEPTEULA=1 ATRREQUESTEDDURATIONSECONDS=14400 ACTIVATIONSERVER=http://<tableau_online_site_url> SYNCHRONOUSLICENSECHECK="true" SILENTLYREGISTERUSER="true"`

Tableau Prep Builder と Tableau Desktop を 1 つの仮想デスクトップに配信する場合、`ATRREQUESTEDDURATIONSECONDS` を設定する必要があるのは Tableau Desktop のインストール中だけです。ただし、Tableau Prep Builder をスタンドアロンとしてインストールする予定の場合は、`ATRREQUESTEDDURATIONSECONDS` を Tableau Prep Builder のインストール中に設定する必要があります。

または、次のレジストリ キーをマスター画像で編集できます。

`Reg key path: HKLM\SOFTWARE\Tableau\<Tableau version>\Settings\`

`Reg key (String value, need to set to true to make that feature enabled)`

`SynchronousLicenseCheck`

`SilentlyRegisterUser`

#### MacOS

macOS でエラーが発生しないようにするには、次のコマンドを実行して `LicenseCache.Desktop` フラグを `'false'` に設定します。

`sudo defaults write ~/Library/Preferences/com.tableau.Tableau-<version>.plist LicenseCache.Desktop false`

### (オプション) ステップ 2: 実行の承認 (ATR) の期間を変更する

実行承認 (ATR) 期間の ログインベースのライセンス管理 デフォルト設定はほとんどの環境に適していますが、必要に応じてこれらのデフォルト設定を変更できます。ログインベースのライセンス管理 、実行の承認 (ATR) の期間として既定値の 1,209,600 秒 (14 日) が使用されます。これは、Tableau Desktop と Tableau Prep Builder のインスタンスが実行を承認される期間です。つまり、最初の認証からライセンス認証の有効期限が切れるまでに、Tableau をネットワーク接続なしで 14 日間使用できます。

ログインベースのライセンス管理 の既定の期間の値は、エンド ユーザーに非永続的な VM 配信ソリューションを配信するのには適切ではありません。ATR 期間は、VM の使用に応じて 4 時間または 12 時間に下げる必要があります。新しい VM がエンド ユーザーに配信されると、トークンを実行するための新しい権限が作成されます。VM が返されると、このトークンも返され、要求を実行する新しい VM 承認で使用できます。

**注:** ログインベースのライセンス管理では、ATR 期間を決定するときに以下の階層が使用されます。

1. **ATR サービス** – すべてのユーザー/インストールに適用される最小 (4 時間/14,400 秒) と最大 (90 日/7,776,000 秒) の ATR 期間を確立します。Tableau Server や Tableau Desktop で値が指定されていない場合は、既定の ATR 期間 (14 日/1,209,600 秒) が指定されます。
2. Tableau Desktop – オプションで、インストール先の PC 用の ATR 期間 (`ATRREQUESTEDDURATIONSECONDS`) を指定できます。必要に応じて、既定の ATR 期間 (14日/1,209,600 秒) を ATR サービスの最小 (4 時間/14,400 秒) および最大 (90 日/7,776,000秒) の範囲の設定に変更できます。このローカル ATR 期間は、ATR サービスや Tableau Server によって設定された期間より優先されます。ただし、この既定の ATR 期間は、Tableau Server で設定されている最大 ATR 期間より大きくすることができません。

レジストリを編集して Tableau Desktop の ATR 期間を変更する

既定の 14 日/1,209,600 秒以外の期間を使用するには、`ATRRequestedDurationSeconds` レジストリ設定を更新します。例:

1. Tableau Desktop を実行しているコンピューターの管理者として、変更を加える前にレジストリ ファイルのバックアップを作成してください。
2. レジストリを編集し、 `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ATR`で ATRRequestedDurationSeconds を次のように更新します (0 は既定の設定を使用します)。
    1. 名前:「`ATRRequestedDurationSeconds`」という名前の文字列値を検索します。
    2. データ: 期間が持続する秒数を追加します。たとえば、43200 を追加して 12 時間の期間を設定します。
3. Tableau を再起動して変更を有効にします。

macOS で Tableau Desktop の ATR 期間を変更する

既定の 14 日/1,209,600 秒以外の期間を使用するには、`ATRRequestedDurationSeconds` 環境設定を含めます。例:

`sudo defaults write /Library/Preferences/com.tableau.ATR ATRRequestedDurationSeconds -string "43200"`

### ステップ 3: Tableau Desktop 有効化する

1. Tableau Desktop セットアップを実行します。
2. \[Tableau のライセンス認証\] 画面には、\[サーバーへのサインインによってライセンス認証する\] オプションが含まれます。
    
    ![Tableau ライセンスの有効化ウィンドウ。](/tableau/current/ja-jp/online/ja-jp/Img/license_lblm.png)
3. \[サーバーへのサインインによってライセンス認証する\] をクリックし、Tableau Cloud リンクをクリックします。
    
    プロンプトが表示されたら、有効な認証資格情報を入力して、Creator ロールのサブスクリプションを持つユーザーとして Tableau Cloud サイトにログインし、\[OK\] をクリックします。

## ログインベースのライセンス使用状況の表示

Tableau Cloud または Tableau Server に関するログインベースのライセンス使用状況を表示できます。レポートには、ユーザー、ホスト、ユーザー ロール、製品、バージョン、ライセンス認証、使用中の Creator シート、使用中でない Creator シート、Creator シートが最後に使用された日時が表示されます。過去 30 日～ 183 日間のデータを表示できます。

ログインベースのライセンス管理 ライセンス使用状況管理ビューを表示するには、次の手順を実行します。

1. Tableau Cloud または Tableau Server のナビゲーション ペインで、\[サイトのステータス\] をクリックします。
    
    ![サイトのアクティビティを監視するダッシュボードのリストを表示するサイト ステータス ページ。](/tableau/current/ja-jp/online/ja-jp/Img/lblm.png)
2. \[サイトのステータス\] ページで、\[ログインベースのライセンス使用率\] をクリックします。
3. オプション。レポート画面では、シートが最後に使用された日時を示す時間枠の変更、アクションのフィルター、ユーザー名のフィルター、列による並べ替えを行うことができます。
    
    ![ログインベースのライセンス管理使用状況レポートの例。](/tableau/current/ja-jp/online/ja-jp/Img/lblm_usage_report.png)

## トラブルシューティング

ログインベースのライセンス管理 の使用中に、次のいずれかのエラー メッセージが表示される場合があります。以下の情報を使用して問題を解決してください。

ログインベースのライセンス管理 が Tableau Desktop でアクティブ化オプションとして利用できるが Tableau Cloud サイトでは有効になっていない場合は、次のエラー メッセージが表示されることがあります。

_接続しているサーバー上で ログインベースのライセンス管理 が有効になっていません。別のサーバーを選択して接続するか、プロダクト キーを使用してライセンス認証してください。または、すぐに作業を始めるには試用版を起動してください。_

管理者や Tableau アカウント マネージャーに連絡し、Tableau Cloud サイトで ログインベースのライセンス管理 が有効になっていることを確かめます。

### ログインベースのライセンス管理 が Tableau Desktop で有効になっていない

ログインベースのライセンス管理 が Tableau Desktop で有効になっていない場合、認証資格情報を使用して Tableau をライセンス認証することができません。

インストール中または更新プログラムで ログインベースのライセンス管理 オプションがオフになっている場合は、[「手順 1: ログインベースのライセンス管理を有効にする」](#Step_1)を参照してください。

### 年間サブスクリプションを購入しても、プロダクト キーの有効期限は変更されません

Tableau Cloud の更新を購入した後、Tableau Desktop のライセンスの有効期限が間近に迫っているように表示されますが、実際、有効期限は更新されています。\[プロダクト キーの管理\]では、Tableau Cloud の新しいサブスクリプションの有効期限は、前のサイトの有効期限の 2 週間前までは更新されません。

### Creator ライセンスがない

Tableau Desktop からライセンス認証を試みると、次のエラー メッセージが表示される場合があります。

_Creator ライセンスがありません。管理者に問い合わせてライセンスを取得してください。_

このエラーは、Creator のロールが割り当てられていない場合に表示されます。Tableau Cloud または Tableau Server で複数のサイトに属している場合は、ログインベースのライセンス管理 を使用する際に Creator のロールを持つサイトにサインインする必要があります。そうしなければ、このエラーが発生します。

サーバーでアクティブ化したプロダクトキーに Creator ライセンスが含まれていることを確認するには、TSM Web UI を開き、\[構成\]、\[ライセンス発行\] の順にクリックします。

### 最大数の PC でライセンス認証した

Tableau Desktop からライセンス認証を試みると、次のエラー メッセージが表示される場合があります。

_認証した Tableau のライセンス数がご契約アカウントで許可されている上限に達しました。他のコンピューターで Tableau ライセンス認証の有効期限が切れるまで、もう一度ライセンス認証することはできません。_

このエラーは、複数の PC から同じ Creator ユーザーの認証資格情報を使用して Tableau をライセンス認証しようとした結果、ライセンス認証の最大数を超過したときに表示されます。新しい PC でライセンスを認証する前に、既存の PC のいずれかで実行の承認 (ATR) トークンの有効期限が切れるまで待つ必要があります。非永続的な仮想マシン (VM) を使用している場合は、このエラーが再度発生しないように ATR 期間を短くすることができます。

#### アクティブ化を最大にする ATR トークン期間を短縮するには

非永続的な仮想展開を使用する場合にこの最大使用エラーが発生した場合は、ATR の期間を 4 時間 (14400 秒) に短縮すると、今後のエラーを回避できます。

次のステップでは、ログインベースのライセンス管理 を使用して以前アクティブ化された、今後使用されなくなるコンピューターのリースを短縮して解放し、新しいコンピューターでアクティブ化できるようにします。

1. 使用されなくなる Tableau Desktop コンピューターで管理者としてコマンド プロンプトを開きます。
2. 次のコマンドを使用し、Tableau バイナリ (\\bin) ディレクトリに移動します。
    
    Windows: `cd Program Files\Tableau\Tableau <version>\bin`
    
    Mac: `cd /Applications/Tableau\ Desktop\ <version>.app/Contents/MacOS`
3. 次のコマンドを実行して、期間を 4 時間に設定します (秒単位で 14400)。
    
    Windows: `atrdiag.exe -setDuration 14400`
    
    Mac: `sudo ./atrdiag -setDuration 14400`
4. 次のコマンドを使用して、前の ATR トークンを削除します。
    
    Windows: `atrdiag.exe -deleteAllATRs`
    
    Mac: `./atrdiag -deleteAllATRs`
5. 次に、既存の ATR トークンを上書きします。Tableau Desktop を開きます。Tableau は、「ライセンスが変更されました」というメッセージを表示します。\[終了\] をクリックして、Tableau Desktop をもう一度開きます。
6. 登録ダイアログ ボックスで、\[アクティブ化\] をクリックしてから、既存のトークンを上書きする ログインベースのライセンス管理 を使用して Tableau Server 経由で Tableau Desktop をもう一度アクティブ化します。
7. Tableau Desktop を閉じて ATR 期間が経過するまで待機し (4 時間など)、ATR トークンの有効期限が切れてユーザー シートが解放されるようにします。ATR 期間が経過するまで Tableau Desktop は開かないでください。ATR 期間が経過したことを確認してください。ATR トークンの TTL End には、将来の日付と時刻が表示されます (たとえば、今から 4 時間後)。
    
    Windows: `atrdiag.exe`
    
    Mac: `./atrdiag`
8. ATR トークンの有効期限が切れたら、新しいコンピューターで Tableau Server に正常にサインインできます。

#### コンピューターをライセンス認証されていない状態に戻すには

1. 管理者としてコマンド プロンプトを開きます。
2. 次のコマンドを使用し、Tableau バイナリ (\\bin) ディレクトリに移動します。
    
    `cd Program Files\Tableau\Tableau <version>\bin`
3. 次のコマンドを実行します。
    
    Windows: `atrdiag.exe –deleteAllATRs`
    
    Mac: `./atrdiag.exe –deleteAllATRs`

**注:** これにより、コンピューターから ATR トークンのみが削除されます。ユーザー シートは開放されません。ユーザー シートは、削除された ATR トークンの有効期限が切れた後にのみ開放されます。

### Tableau 認証資格情報が無効である

Tableau Desktop からライセンス認証を試みると、次のエラー メッセージが表示される場合があります。

_Tableau 認証資格情報が無効です。管理者に問い合わせてアカウントをリセットしてください。_

このエラーは、Tableau のライセンスが認識されない場合に表示されます。管理者にお問い合わせください。

### PC の時計が現在の時刻と同期されていない

Tableau Desktop からライセンス認証を試みると、次のエラー メッセージが表示される場合があります。

_PC の時計が現在時刻と同期していません。PC の時計を現在時刻と同期してから Tableau をもう一度ライセンス認証してください。_

このエラーは、PC の時計が現在の時刻と同期していない場合に表示されます。PC の時計をインターネット上のタイム サーバーと同期するか、自動時刻同期を有効にします。