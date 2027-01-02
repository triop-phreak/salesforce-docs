---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d2885758a309dcae4ad3bc3e1d05f497bd2177f71b5c13e3dae01e8a694d6da1
title: ユーザーアクセス権限の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/exchange/to-set-permissions.md
canonical_url: https://docs.mulesoft.com/jp/exchange/to-set-permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b9a789b9d7b91756522bfdc12f696392ca3f709b64c2b0baac6875ab217cf3c7
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
# ユーザーアクセス権限の設定

Exchange には、アクセス管理をセットアップしてチーム間のコラボレーションを提供し、ガバナンス要件を満たすための複数の方法があります。Anypoint Platform には、Anypoint Platform の \[Access Management (アクセス管理)\] セクションで設定してユーザーに異なるアクセスレベルを提供できる、定義済みの権限およびロールが付属しています。

## [](#exchange-権限)Exchange 権限

ビジネスグループ内のアセットへのアクセスを制御するには、Exchange 権限のロールグループにユーザーまたはチームを追加します。

次の権限は、すべてのビジネスグループレベルに関連します。

Exchange Viewers (Exchange 閲覧者)

ユーザーがビジネスグループ内のアセットを表示およびダウンロードできるようにします。この権限を持つユーザーは、新しいアセットの追加、アセットポータルコンテンツの編集、他のユーザーとのアセットの共有を行うことはできません。特定のビジネスグループのアセットをコンシュームするユーザーにこの権限を割り当てます。

Exchange Contributors (Exchange コントリビュータ)

ユーザーがビジネスグループ内のアセットを表示、作成、およびダウンロードできるようにします。この権限を持つユーザーは、既存のアセットバージョンのアセットポータルコンテンツを編集できます。この権限を使用して、アセットポータルの説明を編集および管理するユーザーを招待します。

Exchange Administrators (Exchange 管理者)

ユーザーがビジネスグループ内のアセットを表示、作成、およびダウンロードできるようにします。この権限を持つユーザーは、「Exchange Contributors (Exchange コントリビュータ)」および「Exchange Viewers (Exchange 閲覧者)」権限を持つユーザーとすべて同じアクセス権があり、アセットを別のユーザーと共有したり、アセットを非推奨にしたり、アセットを削除したりできます。この権限を使用して、特定のビジネスグループ内のすべてのアセットに対して Exchange Administrators (Exchange 管理者) をセットアップします。

Exchange Creator (Exchange 作成者)

ユーザーがビジネスグループのカタログ内でアセットを新規作成できるが、ビジネスグループの他のユーザーが作成したアセットまたはアセットバージョンを変更することはできないようにします。この権限を持つユーザーがアセットを作成すると、作成したアセットに対するアセット管理者ロールが自動的に割り当てられます。アセット管理者ロールにより、これらのユーザーは自分が作成したアセットのみ変更できます。この権限を使用して、このユーザーが作成したアセット以外のアセットの変更を禁止すると同時に、ビジネスグループの全チームのすべての開発者が Exchange でアセットを新規作成できるようにします。 接続アプリケーションの場合、環境は異なります。アセットが接続アプリケーションを使用して作成されている場合、アセット管理者ロールが接続アプリケーションのオーナーに付与されます。接続アプリケーションと「Exchange Creator (Exchange 作成者)」権限を使用して、既存のアセットの新規バージョンを作成することはできません。

## [](#アセット権限)アセット権限

個々のアセットへのアクセスを制御するには、アセット権限のロールグループにユーザーまたはチームを追加します。

次の権限は、ユーザーにビジネスグループレベルで割り当てられた権限に加えて、アセットに対してもアクセス権を拡大します。

Asset Viewers (アセット閲覧者)

ユーザーがアセットを表示およびダウンロードできるようにします。この権限を持つユーザーは、アセットポータルコンテンツの編集または他のユーザーとのアセットの共有を行うことはできません。この権限を使用して、アセットを表示およびダウンロードするビジネスグループ外のユーザーを招待します。

Asset Contributors (アセットコントリビュータ)

ユーザーがアセットの表示、新規バージョンの追加、およびダウンロードを行えるようにします。この権限を使用して、アセットのポータルコンテンツを表示、ダウンロード、追加、および編集するビジネスグループ外のユーザーを招待します。

Asset Administrators (アセット管理者)

ユーザーがアセットを表示、作成、ダウンロード、非推奨化、削除できるようにします。この権限を持つユーザーは、「Exchange Administrators (Exchange 管理者)」権限を持つユーザーと同じアクセス権がありますが、1 つのアセットのみに限られます。この権限は、デフォルトでアセット作成者に割り当てられます。この権限を使用して、アセットに対する管理者権限をその他のユーザーにまで拡大します。

## [](#exchange-権限の概要)Exchange 権限の概要

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">権限</th>
<th class="tableblock halign-left valign-top">表示</th>
<th class="tableblock halign-left valign-top">アクション</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange Viewers (Exchange 閲覧者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ビジネスグループ内のすべてのアセット。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">表示、ダウンロード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange Contributors (Exchange コントリビュータ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ビジネスグループ内のすべてのアセット。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">表示、ダウンロード、ポータルの編集</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange Administrators (Exchange 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ビジネスグループ内のすべてのアセット。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">表示、ダウンロード、ポータルの編集、削除、共有、アセットバージョンの非推奨化、API インスタンスの管理</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange Creator (Exchange 作成者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ビジネスグループ内でこのユーザーが作成したアセットのみ。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">表示、ダウンロード、アセットの編集、共有、API インスタンスの管理、削除</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Asset Viewers (アセット閲覧者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">任意のビジネスグループ内の特定のアセット。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">表示、ダウンロード</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Asset Contributors (アセットコントリビュータ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">任意のビジネスグループ内の特定のアセット。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">表示、ダウンロード、ポータルの編集</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Asset Administrators (アセット管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">任意のビジネスグループ内の特定のアセット。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">表示、ダウンロード、ポータルの編集、削除、共有、アセットバージョンの非推奨化、API インスタンスの管理</p></td>
</tr>
</tbody>
</table>

- Exchange Viewers (Exchange 閲覧者) は、ビジネスグループ内の表示権限があり、アセットの表示およびダウンロードが可能です。
- Exchange Contributors (Exchange コントリビュータ) は、ビジネスグループ内の表示権限があり、アセットの表示およびダウンロードが可能です。この権限は、 アセットの説明を編集することもできます。
- Exchange Administrators (Exchange 管理者) は、ビジネスグループ内の表示権限があり、アセットの表示、ダウンロード、説明の編集、非推奨化、削除、および共有が可能です。
- Exchange Creator (Exchange 作成者) は、ビジネスグループ内の表示権限があり、所有するアセットのみの表示、ダウンロード、説明の編集、非推奨化、削除、および共有が可能です。
- Asset Viewers (アセット閲覧者) は、ビジネスグループ内のアセットの表示権限があり、アセットの表示およびダウンロードが可能です。
- Asset Contributors (アセットコントリビュータ) は、ビジネスグループ内のアセットの表示権限があり、アセットの表示およびダウンロードが可能です。この権限は、 アセットのコンテンツを編集することもできます。
- Asset Administrators (アセット管理者) は、ビジネスグループ内のアセットの表示権限があり、アセットの表示、ダウンロード、コンテンツの編集、非推奨化、削除、および共有が可能です。