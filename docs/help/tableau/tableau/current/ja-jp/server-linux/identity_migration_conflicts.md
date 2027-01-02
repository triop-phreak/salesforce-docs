---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a1c7279b5a04a8871a050ed62585d6f3495ea6942c8e54782c547fc38cf595c
title: アイデンティティ移行時の競合の解決
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/identity_migration_conflicts.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/identity_migration_conflicts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56050e1b19eab8e91ce1a77dae3bf9bd24975105144fae82ab845d856b0e04e6
description: Resolve identity conflicts that block the Tableau Server identity migration.
products:
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# アイデンティティ移行時の競合の解決

Tableau Server でアイデンティティ サービスを使用するようにアイデンティティを移行するとき、特定のユーザー アイデンティティについては移行できない場合があります。移行できないユーザー アイデンティティは競合となり、管理者が手動で解決する必要があります。

ユーザー アイデンティティが正しく移行されるようにするには、アイデンティティの移行を完了する前に、専用の \[アイデンティティ移行\] ページですべてのアイデンティティの競合を解決または対処する必要があります。

## ステップ 1: アイデンティティの競合を解決する

アイデンティティの競合を解決するには、競合の種類に応じていくつかの方法があります。競合の種類がどれであっても、以下の「[ステップ 2](#step2)」に進む前に、またアイデンティティの移行プロセスを完了する前に、ユーザー アイデンティティの競合はすべて解決または対処する必要があります。

アイデンティティの競合が発生すると、アイデンティティの移行プロセスが競合を種類別にグループ化します。これらの種類は、移行プロセスがユーザー アイデンティティを自動的に移行できない理由を絞り込むのに役立ちます。

アイデンティティの競合が発生する理由はいくつかあります。たとえば、1 つの Tableau Server ユーザーが、外部アイデンティティ ストアの複数のユーザー アイデンティティに対応すると移行プロセスが特定した場合、アイデンティティの競合が発生する可能性があります。

特定されたアイデンティティの競合に対処するには、次のいずれかのオプションを実施します。

- **移行の再試行** - このオプションは、選択したユーザー アイデンティティをキューに戻してもう一度移行します。移行ジョブを再実行すると、アイデンティティの競合が自動的に解決されるか、元のアイデンティティの競合が再度発生するか、新しいアイデンティティの競合が発生する可能性があります。
- **確認** - このオプションは、選択したユーザー アイデンティティを \[確認済み\] タブに移動します。ユーザー アイデンティティの確認を行うと、1）一致するユーザー アイデンティティがアイデンティティ ストアにないため、このユーザーは移行されないこと、および 2）以下の[ステップ 3](#step3) でアイデンティティ サービスを有効すると、このユーザーは Tableau Server にサインインできなくなることを了承することになります。
- **再評価** - 確認済みの競合について、\[確認済み\] タブでこのオプションを使用すると、選択したユーザー アイデンティティが競合状態に戻ります。このオプションを使用すると、元の競合を調べたり、競合を解決したり、もう一度アイデンティティの競合を確認したりできます。

### クイック リファレンス: アイデンティティ の競合

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">競合の種類</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">構成への適用</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">競合の理由</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;font-weight: bold;">アクション</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">すべての失敗</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">すべて</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">このタブでは、アイデンティティの競合をすべて捕捉します。アイデンティティの競合は、[一致なし]、[あいまい]、[重複]、[ローカルではない]、および [不明] タブに分類されます。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">移行の再試行または確認</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">一致なし</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD、LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">このユーザー アイデンティティに対応するユーザーが、外部アイデンティティ ストアにありません。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">移行の再試行または確認</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">あいまい</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD、LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">このユーザー アイデンティティに対応する可能性のあるユーザーが、外部アイデンティティ ストアに複数あります。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">移行の再試行、確認、または提案されたユーザー アイデンティティの 1 つを選択</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">重複</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1 つの AD アカウントを使用して 2 つのユーザー アイデンティティが作成されました。これは、アイデンティティ サービスではサポートしていないレガシー機能の産物です。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">移行の再試行または確認</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ローカルではない</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ローカル</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ローカルではないユーザー アイデンティティがアイデンティティ ストアに関連付けられています。この競合は、サポートしていない手動の変更が行われたために発生します。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">移行の再試行または確認</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">不明</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">すべて</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">この競合は、Tableau Server の内部エラー、またはこの表に記載されていない理由によって引き起こされたアイデンティティ の競合を示している可能性があります。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">移行の再試行または確認</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">確認</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">すべて</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">このタブでは、移行しないすべてのユーザー アイデンティティを捕捉します。アイデンティティ サービスを使用するように Tableau Server を設定すると、これらのユーザーは Tableau Server にサインインできなくなります。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">移行の再試行または確認</td></tr></tbody></table>

競合を解決するには、次の手順を行います。

1. Tableau Server に管理者としてサインインします。
2. 左側のナビゲーション ペインで、\[ユーザー\] (またはマルチサイト Tableau Server の場合は \[すべてのサイト\] > \[ユーザー\]) を選択し、\[Identity Migration (アイデンティティの移行)\] ページをクリックします。

1. \[すべての失敗\] タブまたは固有の競合のタブのいずれかで、1 つまたは複数のユーザー アイデンティティを選択します。
2. \[アクション\] ドロップダウン メニューから、\[移行の再試行\] または \[確認\] をクリックします。
    
    \[移行の再試行\] を選択すると、ユーザー アイデンティティによっては別の競合の種類が生成される可能性があります。この場合、下の画像のように \[All failures (すべての失敗)\] タブに「0」が表示されるまで、必要に応じて競合に対処します。
    
    ![失敗がゼロであることを示す ID 移行の概要。](/tableau/current/ja-jp/server-linux/ja-jp/Img/id_mig_failures_acknowledge.png)
    
    **注:** 確認されたユーザー アイデンティティは、今後の Active Directory (AD) および LDAP のグループ同期では無視されます。これらのユーザー アイデンティティに関連付けられたユーザーが後で Tableau Server にアクセスする必要がある場合、詳細については「[アイデンティティ移行に関する問題のトラブルシューティング](https://help.tableau.com/current/server-linux/ja-jp/identity_migration_troubleshoot.htm#acknowledged)」を参照してください。

## ステップ 2: アイデンティティの移行を完了する

アイデンティティの移行を完了するには、アイデンティティの競合をすべて解決または対処することに加えて、すべての移行ジョブを実行する必要があります。その後、Tableau Server のアイデンティティ サービスを有効にすることができます。

1. 次の_いずれか_を実行します。
    
    - アイデンティティの移行ジョブをその場で実行するには、\[移行の概要\] 見出しの横にある \[スケジュールの編集\] ドロップダウン矢印をクリックし、\[今すぐ実行\] を選択します。
        
        ![無効化または今すぐ実行のオプションを含む移行スケジュールを編集するためのドロップダウン メニュー。](/tableau/current/ja-jp/server-linux/ja-jp/Img/id_mig_overview_runnow.png)
    - または、次回スケジュールした時刻に移行が実行されるのを待つこともできます。
2. \[アイデンティティ移行\] ページで、\[移行の概要\] に \[100% 完了\] と表示されていることを確認します。
    
    ![ID の移行の進行状況バーは 100% 完了を示しています。](/tableau/current/ja-jp/server-linux/ja-jp/Img/id_mig_complete.png)

## ステップ 3: アイデンティティ サービスを使用するように Tableau Server を構成する

アイデンティティの移行が完了したら、アイデンティティ サービスを使用するように Tableau Server を構成します。これにより、ユーザーのプロビジョニングと認証プロセスでより安全で不変のアイデンティティ構造が確保されます。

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

## ステップ 4: アイデンティティ プールが有効になっていることを確認する

1. 次のコマンドを実行します。
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**注:** これらのコマンドを実行すると、Tableau Server が再起動されます。