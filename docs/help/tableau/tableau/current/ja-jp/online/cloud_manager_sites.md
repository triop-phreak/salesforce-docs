---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d650f09f042cd004955518efc6ce738b9a00c5dcd91558bb64610459c26355bf
title: サイトの追加、名前変更、削除、有効化
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/cloud_manager_sites.md
canonical_url: https://help.tableau.com/current/online/ja-jp/cloud_manager_sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbfcb460b54fa734ff5ac6ad78006a3b7bacd218e3ea2e848e03b6b161a7cfc3
description: Add, rename, delete, and activate Tableau Cloud sites in Tableau Cloud Manager.
---
[メイン コンテンツに進む](#main-content)

# サイトの追加、名前変更、削除、有効化

Tableau Cloud Manager (TCM) で管理するサイトは、組織内の Tableau Cloud サイトに対応します。既定では、1 つのテナントには最大 3 つのサイトが含まれますが、この容量はライセンスの種類に応じて増加します。[Enterprise ライセンス](https://help.tableau.com/current/online/ja-jp/to_tab_enterprise_features.htm)では最大 10 サイト、[Tableau+](https://help.tableau.com/current/online/ja-jp/to_tab_plus_features.htm) ライセンスでは最大 50 サイトが含まれます。

**注:** マルチサイト パイロット プログラムのお客様は、Tableau Cloud Manager を使用して複数のサイトを管理することはできません。利用できる機能の詳細については、Tableau アカウント担当者にお問い合わせください。

\[サイト\] ページでは、サイトの場所、ユーザー数、ストレージ使用量など、テナント内の各サイトのデータを確認できます。TCM を使用するとサイトとユーザーを管理できますが、コンテンツやサイト設定までは管理できません。それらの管理はサイト管理者のロールを持つユーザー専用であり、サイト レベルでのアクセス権とパーミッションが必要です。

このトピックでは、TCM で新しいサイトを追加し、既存のサイトを変更する手順について説明します。

## サイトを追加する

Cloud 管理者は、新しいサイトを追加することで Tableau Cloud 内で組織の能力を拡張できます。Tableau では、特定のユーザーの集まりとそのコンテンツを他のユーザーとは別に管理する必要がある場合に、サイトを作成することをお勧めします。次のような場合にサイトを作成することを検討します。

- **環境の分離:** 開発環境、テスト環境、本番環境を区別する場合。
- **プロジェクトの隔離:** 機密性が必要なプロジェクトや、既存のプロジェクトから独立したプロジェクトの場合。
- **地域的な要件:** 新しい地域に拡大する場合や、特定のデータ保存およびプライバシーに関する法律に準拠する場合。

サイトを追加するには、次の手順に従います。

1. Tableau Cloud Manager に Cloud 管理者としてサインインします。
2. \[サイト\] ページで \[新しいサイト\] をクリックします。
3. \[新しいサイト\] ダイアログのフィールドに次を入力します。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/tcm_sites_new.png)
    
    1. **サイト名:** Tableau Cloud サイトの名前。サイト名は、組織名や、営業やマーケティングなどの特定のチーム名にすることができます。わかりやすい名前を付けると、ユーザーはサイトの目的をすぐに理解できるようになります。
        
        - Tableau Cloud Manager (TCM) とテナントをホスティングしている Tableau Cloud ポッド内で一意である必要があります。
        - Unicode の文字、数字、および `!@$%*.?-_,'()&/:#` 記号のみを含めることができます。
        - 80 文字以下にする必要があります。
    2. **サイト URI:** ユーザーがサイトにサインインするために入力する統一リソース識別子 (URI)。
        
        - すべての Tableau Cloud ポッドで一意である必要があります。
        - 文字 (`A-Z`、 `a-z`)、数字 (`0-9`)、ハイフン (`-`)、アンダースコア (`_`) のみを含めることができます。
        - 文字または数字で始まり、文字または数字で終わる必要があります。
    3. **サイトの場所:** Tableau Cloud サイトがホスティングされている地域またはポッド。ユーザーの拠点に最も近い場所を選択することをお勧めします。
    4. **初期サイト管理者:** 最初のサイト管理者のメール アドレス。サイトの分析と設定にアクセスできるように、自分自身を最初のサイト管理者として追加します。他のサイト管理者は後で追加できます。
4. 値を確認して \[作成する\] をクリックします。

最初のサイト管理者は、サイトにサインインするための手順が記載された電子メールを受け取ります。詳細については、[Tableau Cloud へのサインイン](https://help.tableau.com/current/online/ja-jp/to_signin.htm)を参照してください。

### サイト認証を変更する

サイト認証は、サイト管理者のみがサイト レベルで直接設定できます。Cloud 管理者の場合は、認証設定を変更できるサイト管理者の権限も必要です。詳細については、[Tableau Cloud サイトの認証を設定する](https://help.tableau.com/current/online/ja-jp/cloud_manager_auth.htm#configure-site-auth)を参照してください。

### 新しいサイトを追加できません。

テナントにサイトを追加すると、次のエラーが表示されます。

_利用可能な容量がないため、サイトを作成できませんでした。デフォルトのサイト制限を編集するか、クラウド制限をカスタマイズして、もう一度お試しください。_

この問題は、新しいサイトの作成に利用できる最小容量が不足している場合に発生する可能性があります。テナント上のすべてのサイトを実行するには、容量の最小割り当てが必要です。この問題を解決するには、表で最小容量制限 (Tableau による定義) を確認し、新しいサイトで利用可能な容量を増やします。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>容量のタイプ</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>最小容量の制限</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">抽出の並列処理</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">抽出 API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">サブスクリプションの並列処理</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API のパブリッシュ&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フローの同時実行数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VizQL Data Service API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビジュアライゼーション (容量ベースのモデルでライセンスされている場合)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse ダイジェスト (容量ベースのモデルでライセンスされている場合)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

利用できる容量を増やすには、他のサイトから容量を移して、まだ割り当てていない容量を増やすことを検討します。

1. [Tableau Cloud Manager](https://cloudmanager.tableau.com/) に Cloud 管理者としてサインインします。
2. 左側のナビゲーション ペインで \[容量\] ページに移動します。
3. \[容量\] ページで \[サイト制限のカスタマイズ\] ボタンをクリックします。
4. 利用可能にできる容量があるサイトと容量のタイプを特定します。
5. 値を入力するか、容量タイプの横にある下矢印ボタンを選択して、容量の上限を引き下げます。
6. 完了したら、\[保存\] をクリックします。

容量制限をカスタマイズして容量を確保したら、新しいサイトを再び追加します。サイトの追加の詳細については、[サイトの追加、名前変更、削除、有効化](#)を参照してください。

## サイトの名前変更

サイトの名前を変更して、組織に関する変更を反映させることができます。サイトの名前を変更すると、サイトの統一資源識別子 (URI) が更新され、既存のサイト参照が無効になります。

**重要:** サイトの名前変更は、すべてのサイト コンテンツへのアクセスに影響を与える破壊的なプロセスです。変更後、サイト管理者とユーザーに、新しいサイト URI を使用してブックマーク、埋め込みビュー、外部アプリを更新するように指示してください。

最初にテスト サイトの名前を変更して、影響を把握します。テストすることにより、本番環境サイトの名前を変更する前に、リンクとアプリが機能することを確認したり、ユーザーの準備を整えたりできます。

サイトの名前を変更するには、次の手順に従います。

1. Tableau Cloud Manager に Cloud 管理者としてサインインします。
2. \[サイト\] ページで、名前を変更するサイトを選択します。
3. \[アクション\] メニューまたは省略記号アイコン (**...**) をクリックし、\[名前の変更\] を選択します。
4. \[Rename Site (サイトの名前変更)\] ダイアログのフィールドに入力します。
    
    1. **新しいサイト名:** Tableau Cloud サイトの新しい名前。
        
        - Tableau Cloud Manager (TCM) とテナントをホスティングしている Tableau Cloud ポッド内で一意である必要があります。
        - Unicode の文字、数字、および `!@$%*.?-_,'()&/:#` 記号のみを含めることができます。
        - 80 文字以下にする必要があります。
    2. **新しいサイト URI:** ユーザーがサイトにサインインするために入力する新しい URI。この URI は新しいサイト名に一致するように自動的に更新されますが、カスタムの値を入力することもできます。
        
        - すべての Tableau Cloud ポッドで一意である必要があります。
        - 文字 (`A-Z`、 `a-z`)、数字 (`0-9`)、ハイフン (`-`)、アンダースコア (`_`) のみを含めることができます。
        - 文字または数字で始まり、文字または数字で終わる必要があります。
5. 値を確認して \[名前の変更\] をクリックします。

## サイトを削除する

サイトを削除すると、そのサイトは直ちに無効化され、30 日後に削除されるようにスケジュールされます。この期間中、ユーザーはサイトにアクセスできませんが、30 日以内であればいつでもサイトをもう一度有効化できます。サイト管理者は、削除を続行する前に、必要なすべてのワークブックとデータ ソースをバックアップするようにコンテンツ所有者に通知してください。サイトの削除は 30 日を過ぎると元に戻すことはできず、パブリッシュされたすべてのコンテンツは永久に削除されます。

**注:** 誤ってサイトを削除した場合は、サイトをもう一度有効化することを試みる前に、動作が完了するまで最大 24 時間お待ちください。

サイトを削除するには、次の手順に従います。

1. Tableau Cloud Manager に Cloud 管理者としてサインインします。
2. \[サイト\] ページに移動し、削除するサイトの横にあるチェック ボックスを選択します。
3. \[アクション\] メニューまたは省略記号アイコン (**...**) をクリックし、\[削除\] を選択します。
4. 確認ダイアログで、\[削除\] をクリックします。サイトの削除がスケジュールされたことを示す通知が表示されます。

サイトの削除がスケジュールされると、そのサイトには「削除保留中」ステータスが反映され、削除されると Cloud Manager の \[サイト\] ページから削除されます。削除までの残り日数を確認するには、\[ステータス\] 列の情報アイコンにカーソルを合わせます。

![](/tableau/current/ja-jp/online/ja-jp/Img/tcm_sites_delete_info.png)

## サイトを有効化する

Cloud 管理者は、30 日以内に削除がスケジュールされたサイトを有効化して、永久に削除されるのを防ぎ、引き続き利用できるようにすることができます。

サイトを有効化するには、次の手順に従います。

1. Tableau Cloud Manager に Cloud 管理者としてサインインします。
2. \[サイト\] ページに移動し、有効化するサイトの横にあるチェック ボックスを選択します。
3. \[アクション\] メニューまたは省略記号アイコン (**...**) をクリックし、\[有効化\] を選択します。
4. 確認ダイアログで、\[有効化\] をクリックします。

サイトを有効化すると、そのサイトには「有効」ステータスが反映され、ユーザーがもう一度アクセスできるようになります。サイトを有効化すると、既存のワークブックとデータ ソースはすべて変更されずに保持されます。

### ユーザーの有効化とサイト ロール

サイトを有効化すると、ユーザーは、サイトの削除がスケジュールされる前に保持していたロールに復元されます。保留中のステータスの間に他のサイトがライセンスを消費するなど、使用可能なライセンスが不足している場合は、使用可能なライセンス数がなくなるまでユーザーが追加されます。残りのユーザーはサイト上でライセンスが付与されません。

影響を受けたユーザーにライセンスを付与するには、サイト間でサイト ロールの制限を調整します。詳細については、[サイト ロール制限の管理](https://help.tableau.com/current/online/ja-jp/cloud_manager_site_role_limit.htm)を参照してください。