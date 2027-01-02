---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eaa4244bc08f75005169df6142c9d3a8152aefd63648f0cd62c85879344d3128
title: アイデンティティの移行を管理する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/identity_migration_manage.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/identity_migration_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55e31dba7a39c4af8abe9052373c1f7ddc536a6f0ef3855fff8ff28aa3ad894d
description: Monitor and manage identity migration jobs and settings on Tableau Server.
products:
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# アイデンティティの移行を管理する

管理者は、Tableau Server の \[ユーザー\] ページから利用できる専用の \[アイデンティティの移行\] ページを使用して、移行ジョブの実行時の変更を含む、アイデンティティの移行を監視および管理できます。このページは、移行プロセスの期間中に使用できます。

![アイデンティティ移行の概要ページ。](/tableau/current/ja-jp/server-linux/ja-jp/Img/id_mig_main.png)

移行ジョブは、Tableau Server の使用を中断または妨害することなくバックグラウンドで実行されるように設計されています。ただし、必要に応じて、移行ジョブの実行頻度、移行ジョブの実行日時、および移行ジョブの実行時間に影響を与える調整を行うことができます。

通常、移行には 3 分から 10 日かかる場合があります。所要時間は、Tableau Server の展開サイズと、移行中に行った既定設定への変更に応じて異なります。たとえば、10,000 人のユーザーがいる場合、移行には約 30 分かかることがあります。

**注:** 移行ジョブの実行中は、すべての認証およびユーザー関連の機能が正常に機能します。

## アイデンティティの移行ジョブを管理する

アイデンティティの移行の次の側面を管理できます。

アイデンティティの競合を解決する

移行中に発生する可能性のあるアイデンティティの競合を確認するには、「[アイデンティティ移行時の競合の解決](https://help.tableau.com/current/server-linux/ja-jp/identity_migration_conflicts.htm)」を参照してください。

毎日の移行ジョブ スケジュールを変更する

1. Tableau Server に管理者としてサインインします。
2. 左側のナビゲーション ペインで、\[ユーザー\] (またはマルチサイト Tableau Server の場合は \[すべてのサイト\] > \[ユーザー\]) を選択し、\[Identity Migration (アイデンティティの移行)\] ページをクリックします。

1. \[移行の概要\] 見出しの横にある \[スケジュールの編集\] ボタンをクリックします。
2. \[スケジュールの編集\] ダイアログボックスで、ジョブを実行できる日時と頻度を変更します。
    
    **注:** このダイアログ ボックスの \[Priority (優先度)\] オプションと \[実行\] オプションは無視することができます。
    
    ![移行の頻度を編集するためのオプションを含む \[スケジュールの編集\] ダイアログ。](Img/id_mig_schedule.png)
3. 終了したら、\[更新\] をクリックします。

移行ジョブを開始する

1. Tableau Server に管理者としてサインインします。
2. 左側のナビゲーション ペインで、\[ユーザー\] (またはマルチサイト Tableau Server の場合は \[すべてのサイト\] > \[ユーザー\]) を選択し、\[Identity Migration (アイデンティティの移行)\] ページをクリックします。

1. 任意のタブから、1 人または複数のユーザーを選択します。
2. \[アクション\] メニューから、実行する必要がある内容に応じて、\[Retry Migration (移行の再試行)\] または \[Acknowledge (確認)\] を選択します。
    
    ![移行を再試行するか了承するかのオプションを含む、アイデンティティ移行アクションのドロップダウン メニュー。](/tableau/current/ja-jp/server-linux/ja-jp/Img/id_mig_actions.png)
3. \[移行の概要\] 見出しの横にある \[スケジュールの編集\] ドロップダウン矢印をクリックします。
4. \[今すぐ実行\] を選択します。
    
    ![移行スケジュールを編集するためのドロップダウン メニューで、実行するオプションが強調表示されています。](/tableau/current/ja-jp/server-linux/ja-jp/Img/id_mig_runnow.png)

アイデンティティの移行を一時停止する

1. Tableau Server に管理者としてサインインします。
2. 左側のナビゲーション ペインで、\[ユーザー\] (またはマルチサイト Tableau Server の場合は \[すべてのサイト\] > \[ユーザー\]) を選択し、\[Identity Migration (アイデンティティの移行)\] ページをクリックします。

1. \[移行の概要\] 見出しの横にある \[スケジュールの編集\] ドロップダウン矢印をクリックします。
2. \[Disable (無効にする)\] を選択します。

アイデンティティの移行を再開する

1. Tableau Server に管理者としてサインインします。
2. 左側のナビゲーション ペインで、\[ユーザー\] (またはマルチサイト Tableau Server の場合は \[すべてのサイト\] > \[ユーザー\]) を選択し、\[Identity Migration (アイデンティティの移行)\] ページをクリックします。

1. \[移行の概要\] 見出しの横にある \[スケジュールの編集\] ドロップダウン矢印をクリックします。
2. \[Enable (有効にする)\] を選択します。

## アイデンティティの移行設定を変更する

アイデンティティの移行が Tableau Server に与える可能性のある制約を軽減するために、移行は以下にリストされている既定設定で実行されるように構成されています。

### 移行設定

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">タイプ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">TSM コマンド</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">既定</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>手順</b>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ジョブのスケジュール</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">N/A</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">毎日午前 3 時、完了するまで</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">[アイデンティティ移行] ページから設定できます。上記の<a href="#schedule" class="xref">毎日の移行ジョブ スケジュールを変更する</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1 秒あたりのユーザー アイデンティティのリクエスト (レート)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–rate</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5 まで</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="2">
                                <p>必要に応じて、<code>tsm authentication identity-migration</code> コマンドを使用して、以下のステップに従って、上記の移行設定を変更できます。</p>
                                <ol>
                                    <li value="1">クラスタの最初のノード (TSM がインストールされているノード) で管理者としてコマンド プロンプトを開きます。</li>
                                    <li value="2">
                                        <p><a href="https://help.tableau.com/current/server-linux/ja-jp/cli_authentication_tsm.htm#tsm_identity_mig_config"><code>tsm authentication identity-migration</code></a> で説明されているコマンドの 1 つまたは両方を実行します。</p>
                                        <p>たとえば、個々のジョブの実行時間とレートを既定値から変更するには、次のコマンドを実行できます。</p>
                                        <p><code>tsm authentication identity-migration configure --job-run-time 180 --rate 3</code>
                                        </p>
                                    </li>
                                </ol>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">個々のジョブの実行時間</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–job-run-time</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">120 分</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a name="enable"></a>アイデンティティの移行を有効にする</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>tsm configuration set -k features.IdentityMigrationBackgroundJob</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>false</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p>アイデンティティの移行を有効にすると、Tableau Server はアイデンティティ サービスを使用してユーザー アイデンティティ情報を保存および管理できるようになります。</p>
                                <ol>
                                    <li value="1">
                                        <p>クラスタの最初のノード (TSM がインストールされているノード) で管理者としてコマンド プロンプトを開きます。</p>
                                    </li>
                                    <li value="2">
                                        <p>次のコマンドを実行します。</p>
                                        <p><code>tsm configuration set -k features.IdentityMigrationBackgroundJob -v true</code>
                                        </p>
                                    </li>
                                </ol>
                                <p><b>注:</b> アイデンティティの移行とアイデンティティ サービスは、<a href="https://help.tableau.com/current/server-linux/ja-jp/identity_pools.htm" target="_blank">アイデンティティ プール</a>などの特定の機能の前提条件です。tsm コマンドの詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm#identity_migration" class="xref">features.IdentityMigrationBackgroundJob</a>を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### アイデンティティの移行を無効にする

Tableau Server バージョン 2021.4.21、2022.1.17、2022.3.9、および 2023.1.5 にアップグレードした場合は、アイデンティティの移行を無効にすることが必要になる場合があります。アイデンティティの移行を無効にすると、Tableau Server はアイデンティティ サービスを使用してユーザー アイデンティティ情報を保存および管理できなくなります。

1. クラスタの最初のノード (TSM がインストールされているノード) で管理者としてコマンド プロンプトを開きます。
2. 次のコマンドを実行します。
    
    `tsm configuration set -k features.IdentityMigrationBackgroundJob -v false`

**注:** アイデンティティの移行とアイデンティティ サービスは、[アイデンティティ プール](https://help.tableau.com/current/server-linux/ja-jp/identity_pools.htm)などの特定の機能の前提条件です。

## アイデンティティの移行を完了し、アイデンティティ サービスを構成します

すべてのユーザーの競合を解決または対処し、移行ジョブを実行したら、アイデンティティ サービスを使用してアイデンティティ移行プロセスを完了するように Tableau Server を構成する必要があります。

### ステップ 1: アイデンティティの移行を検証して完了する

1. Tableau Server に管理者としてサインインします。
2. 左側のナビゲーション ペインで、\[ユーザー\] (またはマルチサイト Tableau Server の場合は \[すべてのサイト\] > \[ユーザー\] を選択し、\[Identity Migration (アイデンティティの移行)\] ページをクリックして、移行が開始されたことを確認します。
    
    Tableau Serverの \[ユーザー\] ページから、専用の \[アイデンティティの移行\] ページを使用して、進行状況を監視および管理できます。詳細については、「[アイデンティティの移行を管理する](#)」を参照してください。
3. 「[アイデンティティ移行時の競合の解決](https://help.tableau.com/current/server-linux/ja-jp/identity_migration_conflicts.htm)」の説明に従って、すべての ID 競合を解決または確認して、下の画像のように \[All failures (すべての失敗)\] タブに「0」が表示されるようにします。
    
    ![失敗がゼロであることを示す ID 移行の概要。](/tableau/current/ja-jp/server-linux/ja-jp/Img/id_mig_failures_acknowledge.png)
4. 次の_いずれか_を実行します。
    
    - アイデンティティの移行ジョブを今すぐ実行するには、\[Migration Overview (移行の概要)\] 見出しの横にある \[Edit Schedule (スケジュールの編集)\] ドロップダウン矢印をクリックし、\[今すぐ実行\] を選択します。
        
        ![無効化または今すぐ実行のオプションを含む移行スケジュールを編集するためのドロップダウン メニュー。](/tableau/current/ja-jp/server-linux/ja-jp/Img/id_mig_overview_runnow.png)
    - または、次にスケジュールされた時間に移行ジョブが実行されるのを待つこともできます。
5. 移行が完了したら、\[アイデンティティの移行\] ページで、\[移行の概要\] に \[100％ 完了\] が表示されていることを確認します。
    
    ![ID の移行の進行状況バーは 100% 完了を示しています。](/tableau/current/ja-jp/server-linux/ja-jp/Img/id_mig_complete.png)

### ステップ 2: アイデンティティ サービスを使用するように Tableau Server を構成する

1. クラスターの初期ノード (TSM がインストールされているノード) で、管理者としてコマンド プロンプトを開きます。
2. 実行している Tableau Server のバージョンに応じて、次のコマンドを実行します。
    
    - Tableau Server バージョン 2022.1.8 以降、2022.3.10 以降、2023.1.6 以降の場合:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v false
        ```
    - Tableau Server バージョン 2022.1 ～ 2022.1.7、2022.3 ～ 2022.3.9、2023.1 ～ 2023.1.5 の場合:
        
        ```
        tsm authentication legacy-identity-mode disable
        ```
    
    **注:** 上記のコマンドのいずれかを実行すると、専用の \[ID 移行\] ページが削除され、アクセスできなくなります。ページにアクセスできるのは、`tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled` が `true` であるか、`tsm authentication legacy-identity-mode` が有効になっている場合のみです。

Tableau Server をアイデンティティ サービスを使用するように構成した後、ユーザーが Tableau Server にサインインすると、Tableau Server は構成されたアイデンティティ ストア内の識別子を使用してユーザー アイデンティティを検索します。識別子からユニバーサル一意識別子 (UUID) が返され、既存の Tableau Server ユーザー アイデンティティと照合するために使用されます。次に、このプロセスはユーザーのセッションを生成し、認証ワークフローを完了します。

### ステップ 3: アイデンティティ プールを有効にする

1. 次のコマンドを実行します。
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**注:** これらのコマンドを実行すると、Tableau Server が再起動されます。