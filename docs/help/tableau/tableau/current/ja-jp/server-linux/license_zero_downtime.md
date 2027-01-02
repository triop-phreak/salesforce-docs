---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58292fea2bd8a460dcbf111cf209d09e0a1370fcd0240b4efb9f7702dd69a184
title: ゼロ ダウンタイム のライセンス発行
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/license_zero_downtime.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/license_zero_downtime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e28d883ad610d2bc0d956b369cbe1ac8877517da1984105e4dc3686c2c8c4d9
description: Apply most Tableau Server licensing changes without restarting using zero downtime licensing.
---
[メイン コンテンツに進む](#main-content)

# ゼロ ダウンタイム のライセンス発行

Tableau Server バージョン 2021.1 で導入されたゼロ ダウンタイム のライセンス発行では、ライセンスの終了日、容量、またはインストール済みの機能の変更時に再起動する必要はなく、ライセンスのほぼすべての変更内容を Tableau Server に適用できます。

## Tableau Server を再起動する必要がある場合

再起動を必要としないライセンス更新を適用すると、Tableau Server に次のメッセージが表示されます。「サーバー全体でライセンスの更新内容が適用されています」。ただし、ライセンス更新を適用する場合に、Tableau Server の再起動が必要な場合があります。たとえば、機能を減らすプロダクト キーや、許可されたデータ ソース接続を変更するプロダクト キーをアクティブまたは非アクティブにする場合は、変更を加えた後に Tableau Server を再起動する必要があります。再起動が必要な場合、Tableau Server には、次のメッセージが表示されます: 「ライセンスの更新内容を適用するには、サーバーを再起動してください」。次の表は、ライセンスの変更時に Tableau Server の再起動が必要か不要かを示したものです。

<table style="width: 100%;" class="simple-table"><colgroup><col> <col></colgroup><tbody><tr><th>ライセンスの変更</th><th>再起動が必要/不要</th></tr><tr><td>ライセンス期間の延長</td><td>なし</td></tr><tr><td>ユーザー ライセンスの容量の追加または削減</td><td>なし</td></tr><tr><td>コア ライセンスの容量の追加</td><td>なし</td></tr><tr><td>コア ライセンスの容量の削減</td><td>あり</td></tr><tr><td><span class="mc-variable Variables.DM_sku variable">データ管理</span> または <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ライセンスの追加</td><td>なし</td></tr><tr><td><span class="mc-variable Variables.DM_sku variable">データ管理</span> または <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ライセンスの削除</td><td>あり</td></tr><tr><td>許可されるデータ ソースの変更</td><td>あり</td></tr><tr><td>期限切れのプロダクト キー</td><td>あり</td></tr></tbody></table>