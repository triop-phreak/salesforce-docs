---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ac47afcfdf92972053546d9f2d814a9c50a19f20449b26e6870d81b4fc536afd
title: ボットの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/botmanagement-manage.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/botmanagement-manage
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 92a08135e51ebe75d28826d10c9d261ac2db85cc6cb8e572f8054c9a48684d78
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# ボットの管理

新しくインストールされたボットは RPA Manager に自動的に接続されます。

ボット管理者は、ボットの次のプロパティを管理できます。

- ボットに名前を付けて説明を入力する。
- サービス時間を割り当ててボットの動作時間を決める。
- ボットをプロジェクトのフェーズに制限する。
- ボットが使用できるセッションの最大数を設定する。
- ボットを新しいバージョンに更新します。

ボットが正常に動作しない場合は、以下を行うことができます。

- ログファイルをダウンロードする。
- ボットを再起動する。
- ボットを削除する。

## [](#始める前に)始める前に

- 最低 1 つのボットが別のコンピューターにインストールされている必要があります。
- ボットがインストールされている、自動化を実行したいコンピューターで、システムデータを確認してください。
    
    - オペレーティングシステム
    - RAM
    - ターミナルサーバーソフトウェア
    - ボットのログイン情報
    - RPA Bot コンフィグレーターの設定
- セキュアセッションを使用する場合は、以下の情報を確認してください。
    
    - ライセンスされているセキュアセッションが 1 つしかないボットで実行設定をデプロイする場合は、その前に、セッションを切断せずに指定されたユーザーをサインアウトしてください。
    - ボットに複数のセキュアセッションを割り当てる場合は、ターミナルサーバーソフトウェアがボットのコンピューターにインストールされていることを確認し、​[システムとハードウェアの要件ドキュメント](https://docs.mulesoft.com/rpa-bot/latest/hardware-software-requirements#requirements-for-secure-session-technology)​を参照してボットの最大セキュアセッション数を決定してください。
    - ライセンスされているセキュアセッションが 1 つあるボットでプロセスが実行されるコンピューターにはサインインしないでください。
- デスクトップセッションを使用する場合は、以下の情報を確認してください。
    
    - 実行設定をデプロイするには、指定されているユーザーがこのセッションにログインしている必要があります。 ボットがプロセスを実行している間、コンソールセッションは開いたままで、最小化されていない必要があります。
- ボットにサービス時間を割り当てる場合は、先に ​**\[ボットの管理\]**​ モジュールの ​**\[サービス時間\]**​ ビューでサービス時間を作成しておく必要があります。
- ボットにプロセスアプリケーションを割り当てる場合は、先に ​**\[プロセスの自動化\]**​ モジュールの ​**\[プロセスアプリケーション\]**​ ビューでプロセスアプリケーションを作成しておく必要があります。
- 組織のアクセス管理の管理者に必要な権限を割り当ててもらうよう依頼してください。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アクション</th>
<th class="tableblock halign-left valign-top">RPA Permission (RPA 権限)</th>
<th class="tableblock halign-left valign-top">非推奨の RPA 権限</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[ボットの管理]</strong>​ モジュールを開いてボットを表示する。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Bots Manager (RPA ボットマネージャー)、RPA Operations Viewer (RPA 動作閲覧者)、RPA Operations Manager (RPA 操作マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bot Management Open (ボット管理のオープン)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ボットをライセンス、編集、更新、削除する。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Bots Manager (RPA ボットマネージャー)、RPA Operations Manager (RPA 操作マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Bot Management Administration (ボット管理の管理)</p></td>
</tr>
</tbody>
</table>

## [](#assign-sessions-to-bots-ボットへのセッションの割り当て)Assign Sessions to Bots (ボットへのセッションの割り当て)

ボットは、ボットがインストールされているコンピューター上のセッションでプロセス設定を実行します。

ボットを隠しセッションで実行する必要がある場合は、1 つ以上のセキュアセッションをボットに割り当てます。

ボットに割り当てて使用できるセキュアセッションの数は、ボットがインストールされているコンピューターのハードウェアに依存します。 ボットのセキュアセッションの最大数を算定するには、システムとハードウェアの要件を参照してください。

RPA Bot コンフィグレーターで同じ設定を有効にすると、この設定は制限されますが、上書きはされません。

1. **\[ボットの管理\]**​ モジュールの ​**\[ボット\]**​ ビューで、​**\[セキュアセッションの割り当て\]**​ をクリックします。
2. ボットが使用できるセッション数を設定します。
    
    - セッション割り当て >= 1:
        
        - ボットは指定されている数までのセキュアセッションを消費します。
    - セッション割り当て = 0 ボットはデスクトップセッションを消費します。
3. **\[保存\]**​ をクリックします。

## [](#bot-assign-servicetimes-applications)ボットにサービス時間とプロセスアプリケーションを割り当てる

サービス時間をボットに割り当てることで、ボットがプロセスを実行できる時間を決めます。

サービス時間とは、サービスが利用できる時間を定めた反復可能な期間です。サービス時間をボットに割り当てることで、ボットがプロセスを実行できる時間を決めます。 サービス時間は 1 つのタイムゾーンで指定します。サービス時間を割り当てるボットが異なるタイムゾーンを使用するコンピューターにインストールされている場合、サービス期間はボットのタイムゾーンに変換されます。サービス時間を異なるタイムゾーンの複数のボットに割り当てた場合、すべてのボットがプロセスを同時に実行します。期間は夏時間によって異なる場合もあります。

たとえば、ブエノスアイレス時間 (ART (UTC -3)) で午前 9:30 に始まり午後 5:30 に終わるサービス時間を指定し、ボットがベルリン (CET (UTC +1)) のコンピューターにインストールされている場合、ボットはベルリン時間の午後 1:30 から午後 9:30 の間にプロセスを実行します。

[サービス時間を管理](https://docs.mulesoft.com/jp/rpa-manager/botmanagement-support#manage-service-times)​する方法について確認してください。

また、ボットがアクセスできるプロセスアプリケーションを割り当てます。

プロセスは、必要なアプリケーションが割り当てられているボットにデプロイできます。

ダウンタイムとは、アプリケーションが利用できない時間を定めた反復可能な期間です。アプリケーションが現在ダウンしているプロセスは、完了するまで実行され、ダウンタイム期間が終了するまで再開されません。

ダウンタイムはそのダウンタイムが発生するタイムゾーンで指定します。ダウンタイムを割り当てるボットが異なるタイムゾーンを使用するコンピューターにインストールされている場合、ダウンタイム期間はボットのタイムゾーンに変換されます。アプリケーションを異なるタイムゾーンの複数のボットに割り当てた場合、すべてのボットがそのアプリケーションを同時に使用するプロセスの実行を同時に一時停止します。期間は夏時間によって異なる場合もあります。

たとえば、東京時間 (JST (UTC +9)) で午前 1:30 に始まり午前 5:30 に終わるダウンタイムを指定し、ボットがサンフランシスコ (PST (UTC -8)) のコンピューターにインストールされている場合、ボットはサンフランシスコ時間の午前 8:30 から午後 12:30 の間、プロセスを実行しません。

[アプリケーションを管理](https://docs.mulesoft.com/jp/rpa-manager/processautomation-prepare-project-application)​する方法について確認してください。

1. **\[ボットの管理\]**​ モジュールの ​**\[ボット\]**​ ビューで、編集するボットの行にある ​**\[編集\]**​ (​![ペンと紙の記号](/mulesoft/current/ja-jp/rpa-manager/_images/edit-icon.png)​) をクリックします。
2. フォーム ​**<ボット名>**​ で、ボットに割り当てるすべてのサービス時間とアプリケーションをクリックします。
3. **\[保存\]**​ をクリックします。

## [](#ボットを更新する)ボットを更新する

ボットを最新バージョンに更新することで、最新の機能、バグ修正、セキュリティ強化を利用できます。ボットは更新前にすべてのプロセスを完了し、更新後に再開してデータ損失を防ぎます。

また、RPA Manager の ​**\[ホーム\]**​ モジュール内の ​**\[アプリケーションをダウンロード\]**​ ペインから、新しいバージョンをダウンロードして個別に更新することもできます。

ボットを自動更新するには、以下の条件を満たしている必要があります。

- ボットの状況が \[OK\] である。
- ボットのバージョンが 1.5 以上である。

1 つ以上のボットを自動的に更新する手順は、次のとおりです。

1. **\[ボットの管理\]**​ モジュールの ​**\[ボット\]**​ ビューで、​**\[更新\]**​ をクリックします。
2. **\[ボットを選択\]**​ ペインで、更新するボットを選択します。
3. **\[更新\]**​ をクリックします。

RPA Manager は、各ボットの更新タスクを作成し、できるだけ早く更新されるようにします。

更新タスクの状況は、​**\[ボットの管理\]**​ モジュールの ​**\[ボット\]**​ ビューの詳細画面で確認できます。

## [](#ボットを編集する)ボットを編集する

ボットを編集してプロパティを変更します。ホスト名、IP アドレス、バージョン、タイムゾーンは、ボットがインストールされているコンピューターから取得された固定値です。

1. **\[ボットの管理\]**​ モジュールの ​**\[ボット\]**​ ビューで、編集するボットの行にある ​**\[編集\]**​ (​![ペンと紙の記号](/mulesoft/current/ja-jp/rpa-manager/_images/edit-icon.png)​) をクリックします。
2. **<ボット名>**​ フォームを編集します。
3. **\[保存\]**​ をクリックします。

## [](#ボットを削除する)ボットを削除する

ボットをアンインストールまたは再設定しても、そのボットは ​**\[ボット\]**​ ビューに表示されたままになります。ビューからボットを手動で削除する必要があります。削除したボットは、プロセス設定から消去されます。アクティブなプロセスはすべて終了します。

1. **\[ボットの管理\]**​ モジュールの ​**\[ボット\]**​ ビューで、削除するボットの行にある ​**\[削除\]**​ (​![ごみ箱の記号](/mulesoft/current/ja-jp/rpa-manager/_images/delete-icon.png)​) をクリックします。
2. 削除を確認します。

まだ実行中であるボットを間違えて削除してしまった場合、ボットはシャットダウンし、ボットのコンピューターの API キーは削除されます。新しい API キーを使用して、ボットをアンインストールして再インストールする必要があります。この場合は、ライセンス、名前、説明、割り当て済みのプロセスアプリケーションとサービス時間、タスクを再び割り当ててください。

## [](#関連情報)関連情報

- [RPA - セキュアセッション](https://docs.mulesoft.com/rpa-home/automation-security-securesessions)
- [RPA Bot - ハードウェアおよびソフトウェア要件](https://docs.mulesoft.com/rpa-bot/latest/hardware-software-requirements)
- [RPA Bot コンフィグレーター](https://docs.mulesoft.com/rpa-bot/latest/configuration)
- [ボットのトラブルシューティング](https://docs.mulesoft.com/jp/rpa-manager/botmanagement-troubleshoot)
- [設定のデプロイ](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy)