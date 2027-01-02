---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0069f06823c624d0f611fa523cd9177709b4b2e583f7dfb73d9ec33dd812f15c
title: ユーザーロールと権限
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/automation-userrolesandpermissions.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/automation-userrolesandpermissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7ef79e6b4ce6a48644f97eafd8ae29d6ebd85ffec6dcb032805fd735ff9aa406
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
# ユーザーロールと権限

プロセスの自動化には、分野の垣根を越えたチームが必要になります。知識、スキル、責任が複数の異なるユーザーに分散されます。セキュリティ上の理由により、全員がすべての作業を行うことも、すべての情報を把握することもできません。RPA Manager では、これらの制約がユーザーロールと権限として実装されます。

## [](#ユーザー権限スコープ)ユーザー権限スコープ

権限により、RPA 製品のユーザーが表示および実行できる内容が決まります。

- 表示およびオープン
    
    - モジュール
    - ビュー
    - オブジェクトとそのデータ
- ビューでのアクションの実行
- オブジェクトの作成
- データの編集
- オブジェクトの移行
- 決定
- 製品の使用
- データの分析
- 監視
    
    - 使用状況
    - パフォーマンス
- 結果のレポート

## [](#ユーザー権限種別)ユーザー権限種別

権限ごとにスコープと目的が異なります。権限は組み合わせることができます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 40%;">
<col style="width: 40%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>権限種別</strong></th>
<th class="tableblock halign-left valign-top"><strong>スコープ</strong></th>
<th class="tableblock halign-left valign-top"><strong>例</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>権限</strong>​ / ​<strong>RPA (非推奨) 権限</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>データを表示および処理するために事前定義された粒度の細かい許可。</p>
</li>
<li>
<p>個々のロールにまとめることができます。</p>
</li>
<li>
<p>権限に加えて、個別の許可や割り当てが必要になるタスクもあります。</p>
</li>
<li>
<p>RPA Manager から Anypoint Access Management への移行後は非推奨となります。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>次の例の権限の目的は名前から推測できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>Process Automation Open (プロセス自動化のオープン)</code>​</p>
</li>
<li>
<p><code>Project Management (プロジェクト管理)</code>​</p>
</li>
<li>
<p><code>Process Evaluation Approval to a Project Manager (プロジェクトマネージャーへのプロセス評価承認)</code>​</p>
</li>
<li>
<p><code>Open Evaluation Templates (評価テンプレートのオープン)</code>​</p>
</li>
<li>
<p><code>Builder Usage (Builder の使用)</code>​</p>
</li>
<li>
<p><code>Create Global Variables (グローバル変数の作成)</code>​</p>
</li>
<li>
<p><code>Edit Evaluation Templates (評価テンプレートの編集)</code>​</p>
</li>
<li>
<p><code>Change Project Manager (プロジェクトマネージャーの変更)</code>​</p>
</li>
<li>
<p><code>Upcoming Process Changes Administration (予定されているプロセスの変更の管理)</code>​</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>RPA の権限</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>ロールのような権限</p>
</li>
<li>
<p>権限に加えて、個別の許可や割り当てが必要になるタスクもあります。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>次の例の権限の目的は名前から推測できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>RPA Automations Designer (RPA 自動化デザイナー)</code>​</p>
</li>
<li>
<p><code>RPA Performance Analyzer</code>​</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Roles (ロール)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>権限の組み合わせ。</p>
</li>
<li>
<p>ユーザーは複数のロールを持つことができます。</p>
</li>
<li>
<p>RPA Manager から Anypoint Access Management への移行後は非推奨となります。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>[Business User (ビジネスユーザー)]</code>​ ロールには、​<code>[Activity Library Administration (アクティビティライブラリの管理)]</code>​、​<code>[Activity Library Open (アクティビティライブラリのオープン)]</code>​、​<code>[Dashboard Open (ダッシュボードのオープン)]</code>​、​<code>[Process Automation Open (プロセス自動化のオープン)]</code>​、​<code>[Process Recording (プロセスのレコーディング)]</code>​ 権限が含まれる可能性があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Assignments (割り当て)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>プロジェクトのライフサイクルのフェーズに有効な許可。</p>
</li>
<li>
<p>ユーザーはプロジェクトの責任を引き受けることができます。</p>
</li>
<li>
<p>割り当ては権限と組み合わされます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><code>センターオブエクセレンス</code>​としてマークされているユーザーグループに含まれるユーザーの場合、プロセスの自動化を開始するには、​<code>「Process Create (プロセスの作成)」</code>​権限が必要です。</p>
</li>
<li>
<p>RPA 開発者には、新しく設計されたプロセスのうちどのプロセスを構築できるのかを確認するために​<code>「Process Automation Open (プロセス自動化のオープン)」</code>​権限が必要です。​<code>「Builder Usage (Builder の使用)」</code>​権限と、チームメンバーとして RPA Builder でのプロセスの実装を作業するためにビルドフェーズの権限が必要です。RPA Manager でテストを実行する前にまず上級 RPA 開発者がビルドをチェックする必要がある場合、プロジェクトマネージャーは高度な権限​<code>「テストにリリース」</code>​を割り当てることができます。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Individual Permission (個々の権限)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>セキュリティ関連プロセス要素の権限。</p>
</li>
<li>
<p>要素作成時に選択されたユーザーにのみ付与されます。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ログイン情報は、作成時に選択したユーザーのみが使用できます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Transferred Permission (移行される権限)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>API キーは、REST API でタスクを完了するために ID と権限セットが使用されるユーザーに割り当てられます。</p>
</li>
<li>
<p>API キーには有効期限があります。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API キーは、RPA Manager の呼び出し可能な設定がコンポーザーフローに含まれる場合に必要となります。</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [RPA Manager の概要](https://docs.mulesoft.com/jp/rpa-manager/)
- [ユーザーに権限を割り当てる](https://docs.mulesoft.com/jp/rpa-manager/usermanagement-manage#assign-privileges-to-a-user)
- [モジュールごとの権限のリスト](https://docs.mulesoft.com/jp/rpa-home/automation-userrolesandpermissions-privilegesbymodule)
- [ユーザーグループをセンターオブエクセレンスとして指定する](https://docs.mulesoft.com/jp/rpa-manager/usermanagement-assemble#designate-user-groups-as-centers-of-excellence)
- [プロセスチームメンバーに権限を割り当てる](https://docs.mulesoft.com/jp/rpa-manager/processautomation-manage#projectdata-processteam)
- [ログイン情報の管理](https://docs.mulesoft.com/jp/rpa-manager/processautomation-prepare-deployment-credential)
- [ユーザーの API キーを作成する](https://docs.mulesoft.com/jp/rpa-manager/usermanagement-connect#create-an-api-key-for-a-user)​。
- [Anypoint アクセス管理](https://docs.mulesoft.com/access-management/)