---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 17b612263f2fd4ec3a809d77f76de5818d8a69674dbf4e97dba50f732416a6c9
title: 自動化するプロセスの検討
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/processevaluation-consider.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/processevaluation-consider
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 171ae9843ec6e07bda5da30501a1146ac87357d67b22447270dc78de9e522247
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# 自動化するプロセスの検討

ボットによるプロセスの自動化を開始する前に、以下の側面を検討してください。

- 標準
- 修飾子
- 利点
- 順序

## [](#標準)標準

会社で同じタスクを処理する場合には、いくつかの方法が存在する場合があります。そのため、プロセスの自動化を提案する前に、以下の手順に従ってください。

1. 収集
    
    特定のタスクをどのように完了しているかについて、すべての従業員から情報を収集します。
2. 比較
    
    収集した回答を比較して必要なステップを決定します。
3. 編纂
    
    可能であれば、必要なステップを 1 つのプロセス記述として編纂して、会社での標準とします。

ビジネスプロセスを標準化することで、自動化の準備に役立つうえ、1 つのタスクを複数の方法で自動化してしまうことを回避できます。

## [](#修飾子)修飾子

修飾子とは、プロセスを自動化できるかどうかと、どのくらい容易に自動化できるのかを判断するのに役立つプロセスのプロパティです。

プロセスが次の要件に適合するほど自動化は容易になります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>Qualifier (修飾子)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Description (説明)</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">データ駆動型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">テキストや数値に基づいたプロセスは、画像や音声を理解する必要があるプロセスよりも容易に自動化できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ルールベース</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ルールを使用してプロセスを記述できる割合が高いほど、自動化は容易になります。プロセスに判断ベースとルールベースの部分の両方がある場合は、部分的な自動化が可能です。ボットはルールベースのプロセス部分を実行してから、人間の判断を待ちます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">構造化デジタル入力の使用</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">関連文書がすべて構造化されたデジタル形式で用意されていれば、プロセスの自動化は容易になります。RPA Builder ツールを使用して文書をデジタル化できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">安定</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロセスは、常に想定どおりに、つまり​<em>安定して</em>​実行される場合にのみ自動化できます。</p></td>
</tr>
</tbody>
</table>

## [](#利点)利点

利点は、プロセスの自動化が会社にとってどれほど有益であるかを判断するのに役立つプロセスのプロパティです。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>利点</strong></th>
<th class="tableblock halign-left valign-top"><strong>説明</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">高い手動実行コスト</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 回の手動実行に長い時間がかかったり、手動実行の頻度が非常に高かったりする場合には、プロセスのコストが高いと言えます。コストの高いプロセスを自動化することで、従業員の時間を解放して自動化できない作業に振り分けることができます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">エラーが派生しやすい</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エラーの防止に役立つ自動化により、プロセスの結果の品質を高めることができます。エラーが少なければプロセスのコストが下がり、顧客満足度も高まります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">リスク</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リスクには、法令違反とそれに伴う罰則、詐欺行為、顧客や売上の損失、非効率性/貧弱な意思決定/修正措置によるコスト、会社の評判低下、従業員の病気や損失など、コスト増や損失に繋がるあらゆる出来事が含まれます。自動化によってリスクを削減できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">レガシーシステムの使用</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">レガシーシステムを最新のシステムに接続または移行するようにプロセスを自動化します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">スピード重視</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すばやく完了する必要があるプロセスを自動化します。ボットは人間より速く処理を実行できます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">不規則性</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">不定期に発生し、量も不規則なプロセスは、従業員の利用効率を下げてしまいます。ボットであれば、出番が来るまでいつまでも待ち続け、需要のピーク時にも柔軟に対応できます。</p></td>
</tr>
</tbody>
</table>

## [](#順序)順序

学習曲線に合わせて、すばやく結果を生成するような単純なプロセスから開始しましょう。ドキュメントが整理されて、経験豊富な設計者が揃えば、複雑なプロセスにも取り組めるようになります。

プロセスの実行頻度が高いほど、コストも高くなり、自動化の効果も高くなります。そのため、​**\[Process Evaluation (プロセス評価)\]**​ ビューの ​**\[Process Matrix (プロセスマトリックス)\]**​ ヒートマップでのプロセスの位置付けと、プロセスコストの両方を検討して、プロセスを自動化すべきかどうかと、自動化するタイミングを決定してください。

## [](#関連情報)関連情報

- [プロセス評価](https://docs.mulesoft.com/jp/rpa-manager/processevaluation-overview)
- [プロセス評価の設定](https://docs.mulesoft.com/jp/rpa-manager/processevaluation-configure)
- [自動化するプロセス候補の提案](https://docs.mulesoft.com/jp/rpa-manager/processevaluation-propose)
- [プロセスの自動化の承認](https://docs.mulesoft.com/jp/rpa-manager/processevaluation-approve)