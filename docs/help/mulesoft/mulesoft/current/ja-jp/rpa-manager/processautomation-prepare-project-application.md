---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3b2232765eab416ce6d07b32eeb59ee06b2082b2e98987f4e0c0b03d282342d7
title: アプリケーションの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/processautomation-prepare-project-application.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/processautomation-prepare-project-application
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4f8936dcb99654db009de0e12ad9d77e218a15d5461bf1d1f8a8fb2863982097
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# アプリケーションの管理

プロセスアプリケーションは、ビジネスエキスパートがプロセスを実行するために使用するサードパーティアプリケーションのインストールです。

すべてのアプリケーションとそれぞれのダウンタイムのリストを管理します。

アプリケーションの各インスタンスに対して新規エントリを作成します。例: `FinWiz - Mythical University - Computer 1 - Tokyo`​、​`FinWiz - Mythical University - Computer 42 - San Francisco`​。

アプリケーションは、ダウンタイム中または非アクティブ化されている間は使用できません。

混乱を避けるため、アプリケーションまたはダウンタイムの名前の末尾にタイムゾーンの名前を付加してください。たとえば、アプリケーションには ​`Words - Tokyo`​、ダウンタイムには ​`Electrical Power Outage Tokyo`​ といった名前を付けます。

プロジェクトチームのメンバーは、プロセス自動化の作成時またはフェーズの移行時に、​**\[プロセス管理\]**​ ビューで​[必要なアプリケーションをプロセスに割り当てます](https://docs.mulesoft.com/jp/rpa-manager/myrpa-start#required-process-applications)​。

システム管理者は、​**Bot Management**​ モジュールで、アプリケーションにアクセスできる​[ボットに必要なアプリケーションを割り当てます](https://docs.mulesoft.com/jp/rpa-manager/botmanagement-manage#bot-assign-servicetimes-applications)​。

プロセスチームのメンバーは、必要なアプリケーションが割り当てられているボットにプロセスをデプロイできます。アプリケーションが使用できなくなると、ボットはそのアプリケーションを使用しているプロセスの実行を完了し、ダウンタイムまたは非アクティブ期間の終了後にプロセスを再起動します。

## [](#始める前に)始める前に

- 組織のアクセス管理の管理者に必要な権限を割り当ててもらうよう依頼してください。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>アクション</strong></th>
<th class="tableblock halign-left valign-top"><strong>RPA 権限</strong></th>
<th class="tableblock halign-left valign-top"><strong>非推奨の RPA 権限</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Process Automation</strong>​ モジュールを開く</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Automations Designer (RPA 自動化デザイナー)、RPA Automations Contributor (RPA 自動化コントリビューター)、RPA Automations Manager (RPA 自動化マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Process Automation Open (プロセス自動化のオープン)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロセスアプリケーションを作成および変更する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Automations Designer (RPA 自動化デザイナー)、RPA Automations Contributor (RPA 自動化コントリビューター)、RPA Automations Manager (RPA 自動化マネージャー)、RPA Bots Manager (RPA ボットマネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Application Create (アプリケーションの作成)、Application Edit (アプリケーションの編集)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロセスアプリケーションを削除する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Automations Manager (RPA 自動化マネージャー)、RPA Bots Manager (RPA ボットマネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Application Delete (アプリケーションの削除)</p></td>
</tr>
</tbody>
</table>
- 各アプリケーションがインストールされているコンピューターのタイムゾーンをメモします。

## [](#すべてのアプリケーションを表示する)すべてのアプリケーションを表示する

自動化プロジェクトのすべての既存アプリケーションを表示するには、​**Process Automation**​ モジュールの ​**\[プロセスアプリケーション\]**​ ビューを開きます。

## [](#プロセスアプリケーションを作成する)プロセスアプリケーションを作成する

プロセスの実行に必要な各アプリケーションインスタンスの 1 つ以上のエントリを作成します。

プロセスアプリケーションを作成する手順は、次のとおりです。

1. **Process Automation**​ モジュールの ​**\[プロセスアプリケーション\]**​ ビューを開きます。
2. **\[作成\]**​ をクリックします。
3. ​**\[新規アプリケーションを作成\]**​ フォームに入力します。
    
    - **Time Zone (タイムゾーン)**​:
        
        ダウンタイムを指定するためのタイムゾーン。
        
        ダウンタイムはそのダウンタイムが発生するタイムゾーンで指定します。ダウンタイムを割り当てるボットが異なるタイムゾーンを使用するコンピューターにインストールされている場合、ダウンタイム期間はボットのタイムゾーンに変換されます。アプリケーションを異なるタイムゾーンの複数のボットに割り当てた場合、すべてのボットがそのアプリケーションを同時に使用するプロセスの実行を同時に一時停止します。期間は夏時間によって異なる場合もあります。
        
        たとえば、東京時間 (JST (UTC +9)) で午前 1:30 に始まり午前 5:30 に終わるダウンタイムを指定し、ボットがサンフランシスコ (PST (UTC -8)) のコンピューターにインストールされている場合、ボットはサンフランシスコ時間の午前 8:30 から午後 12:30 の間、プロセスを実行しません。
        
        混乱を避けるため、ダウンタイムの名前の末尾にタイムゾーンの名前を付加してください。たとえば、ダウンタイムに ​`Electrical Power Outage Tokyo`​ という名前を付けます。
    - **ダウンタイム**​:
        
        **\[作成\]**​ をクリックしてダウンタイムをアプリケーションに追加します。
4. **\[保存\]**​ をクリックします。

## [](#アプリケーションを編集する)アプリケーションを編集する

アプリケーションを編集してデータやダウンタイムを変更します。

1. **Process Automation**​ モジュールの ​**\[プロセスアプリケーション\]**​ ビューを開きます。
2. **\[作成\]**​ をクリックします。
3. **\[アプリケーションを編集\]**​ フォームを編集します。
    
    プロパティの説明は、​[​**「アプリケーションを作成する」**](#form-create-process-applications)​を参照してください。
4. **\[保存\]**​ をクリックします。

## [](#プロセスアプリケーションを非アクティブ化またはアクティブ化する)プロセスアプリケーションを非アクティブ化またはアクティブ化する

アプリケーションが一時的に使用できなくなっている場合や、いつもう一度使用できるようになるのかわからない場合にアプリケーションを非アクティブ化します。

ダウンタイムを使用して、メンテナンスおよび計画的なダウンタイムをスケジュールします。非アクティブ期間はダウンタイムのリストには追加されません。

アプリケーションは、ダウンタイム中または非アクティブ化されている間は使用できません。プロセスチームのメンバーは、必要なプロセスが割り当てられているボットにプロセスをデプロイできます。アプリケーションが使用できなくなると、ボットはそのアプリケーションを使用しているプロセスの実行を完了し、ダウンタイムまたは非アクティブ期間の終了後にプロセスを再起動します。

アプリケーションが使用できなくなった場合は、非アクティブ化してください。

1. **Process Automation**​ モジュールの ​**\[プロセスアプリケーション\]**​ ビューを開きます。
2. 非アクティブ化するアプリケーションのパネルで ​**\[非アクティブ化\]**​ (​![切り替えオンの記号](/mulesoft/current/ja-jp/rpa-manager/_images/deactivate-icon.png)​) をクリックします。

アプリケーションのパネルに ​**\[非アクティブ\]**​ と表示されます。

非アクティブ化したアプリケーションが再び使用できるようになったら、アクティブ化します。

1. **Process Automation**​ モジュールの ​**\[プロセスアプリケーション\]**​ ビューを開きます。
2. アクティブ化するアプリケーションのパネルで ​**\[アクティブ化\]**​ (​![切り替えオフの記号](/mulesoft/current/ja-jp/rpa-manager/_images/activate-icon.png)​) をクリックします。

アプリケーションのロゴの下に ​**\[アクティブ\]**​ と表示されます。

## [](#プロセスアプリケーションを削除する)プロセスアプリケーションを削除する

使用できなくなったアプリケーションを削除します。

1. **Process Automation**​ モジュールの ​**\[プロセスアプリケーション\]**​ ビューを開きます。
2. 削除するアプリケーションのパネルで ​**\[削除\]**​ (​![ごみ箱の記号](/mulesoft/current/ja-jp/rpa-manager/_images/delete-icon.png)​) をクリックします。
3. 削除を確認します。

アプリケーションが割り当てられているすべてのプロセスとボットから、アプリケーションが削除されます。

## [](#関連情報)関連情報

- [自動化プロジェクトへのプロセスアプリケーションの割り当て](https://docs.mulesoft.com/jp/rpa-manager/processautomation-manage#projectdata-processapplications)
- [プロセスアプリケーションへのボットの割り当て](https://docs.mulesoft.com/jp/rpa-manager/botmanagement-manage#bot-assign-servicetimes-applications)