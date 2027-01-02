---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 38d0bf9985de5d9629b121bd36bc58821175a066d5df79bc9810bda6abc01761
title: "Mule アプリケーションプロジェクトでの連動関係の更新 (Flow Designer):page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/manage-dependency-versions-design-center.md
canonical_url: https://docs.mulesoft.com/jp/design-center/manage-dependency-versions-design-center
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 18ab4406e71e2aedc07773b52f70ae17af2e4993b566c26780ac52c59b76eead
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# Mule アプリケーションプロジェクトでの連動関係の更新 (Flow Designer):page-support-status: eolScheduled

連動関係とは、Mule とは独立してバージョン設定されるコネクタと他のフロー部分との関係です。たとえば、Sharepoint Connector 3.1.1 をフローと Mule 4.1.5 で使用している場合、コネクタのバージョンを変更しても、Mule 4.1.5 を使い続けることができます。コネクタの最新バージョンの機能を Mule アプリケーションで使用したい場合などに、バージョンを切り替えます。

バージョンを切り替えても、プロジェクトは、コネクタ用に作成されている再利用可能な設定を削除しません。ただし、切り替えた先のバージョンに設定の変更を含むような更新がある場合には、コネクタ設定の編集が必要になることもあります。編集が必要かどうかは、コネクタのリリースノートで確認してください。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-important" title="Important"></i>
</td>
<td class="content">
<div class="paragraph">
<p>新バージョンの Mule Runtime がリリースされた後で既存の Mule アプリケーションプロジェクトを開くと、アプリケーションはその新バージョンを使用します。Flow Designer はアプリケーションをすぐに更新し、デザイン環境でのみ再起動します。Flow Designer はアプリケーションを更新できない場合、アプリケーションを再起動しません。</p>
</div>
<div class="paragraph">
<p>このプロセスにより、Mule アプリケーションは常に最新バージョンの Mule Runtime を使用していることが保証されます。</p>
</div>
<div class="paragraph">
<p>更新により、アプリケーションで使用しているコネクタの更新が必要になる場合があります。その場合は、コネクタを更新するまでアプリケーションを再デプロイすることはできません。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#手順)手順

1. 連動関係アイコン: ![manage dependency versions design center d96c7](/mulesoft/current/ja-jp/design-center/_images/manage-dependency-versions-design-center-d96c7.png) をクリックします。
    
    **結果:**​ プロジェクトのすべての連動関係のリストが表示されます。
2. 連動関係にカーソルを置きオプションアイコン: ![manage dependency versions design center 018a5](/mulesoft/current/ja-jp/design-center/_images/manage-dependency-versions-design-center-018a5.png) をクリックします。
3. **\[Change version (バージョンを変更)\]**​ を選択して、バージョンを選択します。

## [](#次のステップ)次のステップ

アプリケーションが期待どおりに動作するように、アプリケーションを新バージョンでテストします。