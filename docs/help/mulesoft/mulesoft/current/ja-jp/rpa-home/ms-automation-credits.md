---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 17db8ccd268767feb84f6a669a4fe22b6e2124695351c1bc127a879ec291bb43
title: MuleSoft Automation のクレジット
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/ms-automation-credits.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/ms-automation-credits
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e2ce958176d873abf13dd619e6a8bd1060d0a779e54b45822551cc74ea83e092
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
# MuleSoft Automation のクレジット

MuleSoft Automation サブスクリプションプランには、MuleSoft RPA、MuleSoft Composer、または両製品の組み合わせで使用可能な自動化クレジットのクォータが含まれています。プロセスを使用して自動化を作成するたびに、クレジットクォータの合計から差し引かれます。

自動化クレジットとさまざまなアクティビティの間の換算率を次の表に示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">RPA Bot の実行総時間数(分)</th>
<th class="tableblock halign-left valign-top">RPA API コール</th>
<th class="tableblock halign-left valign-top">Composer タスク</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 MuleSoft Automation のクレジット = 2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 MuleSoft Automation のクレジット = 100</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 MuleSoft Automation のクレジット = 50</p></td>
</tr>
</tbody>
</table>

MuleSoft は、期間のすべての RPA 実行時間 (秒単位) を加算し、合計を小数第 2 位の精度で分数に変換します。MuleSoft は、小数第 2 位の精度で自動化クレジットをレポートします。

たとえば、それぞれの実行に 30 秒かかる 5 個のプロセスを実行した場合、MuleSoft は合計実行時間 (150 秒) を分に変換して最後の 2 桁で丸め (150/60 = 2.5 分)、この分を自動化クレジットに変換して最後の 2 桁で丸めます (2.5/2 = 1.25 クレジット)。

これらのアクティビティの任意の組み合わせを使用できますが、これらはサブスクリプションの期間中に集計され (セッションごとではありません)、ここで示しているクレジットに換算されます。続いて、クレジットがサブスクリプション期間の割り当てられたクォータから差し引かれます。

詳細な定義と詳細情報は、 [「MuleSoft Product Subscription Plans (MuleSoft 製品サブスクリプションプラン)」](https://www.mulesoft.com/prod-subscription-plans)​を参照してください。

## [](#関連情報)関連情報

- [自動化クレジットの使用量とレート](https://docs.mulesoft.com/jp/rpa-home/ms-automation-credits-usage-types)
- [使用状況レポートを作成する](https://docs.mulesoft.com/jp/rpa-home/ms-automation-credits-usage-types#usage-report)
- [アカウントの概要 (月次) メール](https://docs.mulesoft.com/jp/rpa-home/ms-automation-credits-usage-types#monthly-summary-mails)