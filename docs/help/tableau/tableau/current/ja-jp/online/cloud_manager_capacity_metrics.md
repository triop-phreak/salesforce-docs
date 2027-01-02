---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2094ee749f6efa3b4390a1f3353a34036a6577f424b2f974f9d13432f11a5d3d
title: Tableau Cloud Manager の容量メトリクス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/cloud_manager_capacity_metrics.md
canonical_url: https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3468396015fb208f3606d49805893d8fe29802e069173d75ce10dce537705f22
description: Monitor capacity metrics in Tableau Cloud Manager to see how site capacity resources are consumed over time.
---
[メイン コンテンツに進む](#main-content)

# Tableau Cloud Manager の容量メトリクス

Tableau Cloud Manager (TCM) のキャパシティ メトリクスを使用すると、Cloud 管理者はサイトのキャパシティ リソースが時間の経過とともにどのように消費されているかを把握できます。サイトがいつ限界に近づいているかを特定し、使用率の高さが通常のパターンか単発の事象かを把握して、キャパシティを再割り当てする必要があるかどうかを判断するのに役立ちます。

TCM の 2 か所で容量メトリクスを確認および監視できます。

- **\[容量\] ページ:** テナント上のすべてのサイトにおける過去 24 時間の消費量データを表示します。
- **\[容量\] メトリクス ページ:** 特定のサイトにおける過去 24 時間と 48 時間の詳細な傾向データ (追加の並列処理メトリクスを含む) を表示します。

## \[キャパシティ\] ページの容量メトリクス

\[容量\] ページには、テナント上のすべてのサイトにおけるリソースの割り当てと消費量の概要が表示されます。表示されているデータは、過去 24 時間のものです。

\[容量\] ページの容量管理ダッシュボードには、各サイトに割り当てられている利用可能な容量と、現在消費されている容量が表示されます。各サイト行には、容量タイプごとに構成された上限値と併せて使用量の値が表示されます。消費量が Tableau で定義されたしきい値に達すると、黄色またはオレンジ色のインジケーターで強調表示されます。

これらのインジケーターの詳細については、[警告、重大、エラーの各インジケーター](#indicators)セクションを参照してください。

## \[容量のメトリクス\] ページの容量のメトリクス

\[容量のメトリクス\] ページには、特定のサイトにおける過去 24 時間と 48 時間のより詳細な消費量データが表示されます。この追加の期間を使用することで、一時的なピークと潜在的な傾向を区別しやすくなります。

\[容量のメトリクス\] ページにアクセスするには:

1. [Tableau Cloud Manager](https://cloudmanager.tableau.com/) に Cloud 管理者としてサインインします。
2. 左側のナビゲーション ペインで \[容量\] ページに移動します。
3. 容量管理ダッシュボードから、メトリクスを確認するサイトをクリックします。
    
    ![TCM の \[キャパシティ メトリック\] ページの画像。](Img/tcm_ccm_homepage_metrics.png)

**注:** さまざまな管理ツールとアクティビティ ログを容量のメトリクス データとともに使用して、サイト上の特定のアクティビティをサイト容量の全体的な消費量と関連付けることができます。このタイプの情報は、抽出の並列処理、サブスクリプションの並列処理、およびフローの並列処理で使用できます。

容量の種類に応じて、次のメトリクスを使用できます。

### 同時実行容量メトリクス

並列処理容量のメトリクスはバックグラウンド ジョブ (抽出更新の並列処理、サブスクリプションの並列処理、フローの並列処理) に適用されます。サイトで同時ジョブの処理能力が完全に使用された時間の長さを測定します。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">容量メトリクス</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">説明</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">原因</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">最大持続同時実行数</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1 時間の時間枠内で同時実行キャパシティが完全に使用された時間の割合 (最大値)。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ピーク時の消費量または容量不足がハイライト表示されます。<p><b>重要:</b> 最大持続コンカレンシー値が 0% を超える場合は、ある時点で最大コンカレンシー容量に達したことを示します。割合が高いということは、最大消費量が持続的に発生したことを意味し、タスクの完了時間やユーザーへの最新データの提供に影響を与える可能性があります。</p><p><b>例</b><br>サイトに 500 個のサブスクリプション ジョブがあり、月曜日の午前 9 時に実行されるように設定されているとします。500 個のサブスクリプションすべてが同時に実行されるため、最大同時実行数に達します。サブスクリプションが送信されるたびに新しいサブスクリプションに置き換わるため、同時実行数の上限が 30 分間連続して消費されます。30 分が経過すると、同時実行数が上限まで消費されることはなくなり、残りのサブスクリプションが順次処理されます。サブスクリプションの容量メトリクスを確認すると、特定の時間枠内の 60 分のうち 30 分間、サブスクリプションの並列処理が完全に利用されていたため、容量メトリクスが 50% と表示されます。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">持続的な同時実行数の中央値</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1 時間のうち、並列処理容量が完全に使用された時間の割合の中央値。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">外れ値を除外し、システムの標準的な負荷を反映します。このメトリクスを使用して、高い並列処理が正常か例外かを把握します。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-weight: bold;">平均持続同時実行数</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">1 時間のうち、並列処理容量が完全に使用された時間の割合の平均値。</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">外れ値の影響を受けやすく、システムの一般的な負荷傾向を反映します。中央値と比較して、ピークが平均を歪めているかどうかを確認します。</td>
                        </tr>
                    </tbody>
                </table>

### 使用状況のメトリクス

API 使用容量メトリクスは、レート制限のある容量タイプ (抽出 API、パブリッシュ API、VizQL データサービス (VDS) API) に適用されます。1 時間あたりの API 呼び出し上限のうち、どれだけ使用されたかを測定します。

容量ベースのライセンス モデルでは、使用容量のメトリクスにビジュアライゼーション (VDS API の呼び出しを含む) と Pulse ダイジェストが含まれます。ビジュアライゼーションのキャパシティ メトリクスは、1 時間あたりのコール許容量のうち、どれだけ使用されたかを測定します。Pulse ダイジェストの容量メトリクスは、毎日のコール許容量がどのくらい使用されたかを示します。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">容量メトリクス</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">説明</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">示される内容</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>最大容量の使用率</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">1 時間あたりに使用された容量の最大割合。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">高い呼び出しレートまたは不十分な容量をハイライトします。値が高い場合は、呼び出しが失敗するリスクがあることを示している可能性があります。</td></tr></tbody></table>

## 警告、重大、エラーの各インジケーター

\[容量\] ページと \[容量メトリクス\] ページでは、注意が必要なサイトや容量をすばやく特定できるようハイライトを使用しています。インジケーターをトリガーするしきい値の範囲は、同時実行タイプと使用容量タイプによって異なります。

**注:**\[キャパシティ\] ページの警告、クリティカル、エラーの各インジケーターは、過去 24 時間を対象としています。\[容量のメトリクス\] ページのインジケーターは、\[過去 24 時間\] の容量のメトリクス カードにのみ表示され、\[過去 48 時間\] の容量のメトリクス カードには表示されません。

### 黄色のインジケーター - 警告

![黄色 (警告) インジケーターの画像。](/tableau/current/ja-jp/online/ja-jp/Img/tcm_ccm_indicator_yellow.png)

- **同時実行キャパシティのタイプ:** 容量タイプのサイト使用量が持続的な飽和状態の 50% ～ 75% に達すると、黄色の (警告) インジケーターが表示されます。これは、サイトに大きな負荷がかかっていることを示す初期の兆候です。
- **利用容量タイプ:** サイトにおける容量タイプの消費量が、割り当てられた上限の 85%～99% に達すると、黄色の (警告) インジケーターが表示されます。これは、サイトで大量の呼び出しが行われており、レートの制限に近づいている初期段階の兆候です。

これらのインジケーターが表示されたら、以下の「[警告、重大、またはエラーのインジケーターが表示される場合](#indicators_next_steps)」セクションを確認するようにしてください。

### オレンジ色のインジケーター - 重大

![オレンジ色 (クリティカル) のインジケーターの画像。](/tableau/current/ja-jp/online/ja-jp/Img/tcm_ccm_indicator_orange.png)

- **同時実行キャパシティ タイプ:** サイトのキャパシティ タイプの使用率が持続的飽和状態の 76%～100% に達すると、オレンジ色 (クリティカル) のインジケーターが表示されます。このレベルでは、バックグラウンド ジョブで重大な遅延が発生する可能性が高く、ユーザーが古いデータを受信するリスクも高くなります。
- **使用容量のタイプ:** サイトの消費量が、割り当てられた上限の 100% に達すると、オレンジ色 (重大) のインジケーターが表示されます。これは、サイトでその種類の使用可能な容量が完全に使い果たされたことを意味します。この場合、コールが遅延または失敗し、ユーザーに混乱をきたす可能性があります。

これらのインジケーターが表示されたら、以下の[警告、重大、またはエラーのインジケーターが表示される場合](#indicators_next_steps)セクションを確認することを強くお勧めします。

### 赤色のインジケーター - エラー

![赤色 (エラー) インジケーターの画像。](/tableau/current/ja-jp/online/ja-jp/Img/tcm_ccm_indicator_red.png)

- **すべての容量タイプ:** サイトの制限の合計がテナントの制限を超えると、赤色の (エラー) インジケーターが表示されます。これは、コンプライアンスの問題を引き起こす Creator ライセンス数に変更がある場合に発生する可能性があります。この問題は、容量を再割り当てることで直ちに解決される必要があります。詳細については、「[サイト制限の引き下げメッセージ](https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#troubleshoot_reduce_limits)」を参照してください。

### 警告、重大、またはエラーのインジケーターが表示される場合

容量管理ダッシュボードに黄色、オレンジ、または赤色のハイライトが表示された場合は、\[推奨事項\] 列を確認してください。

サイト制限の確認が必要なサイトは、容量の再割り当てが推奨されるサイトです。容量を再割り当てする場合は、次の点を考慮してください。

- サイト名をクリックすると、\[容量のメトリクス\] ページが開き、より詳細なビューが表示されます。
- 特定のサイトの場合は、\[アクション\] メニューをクリックし、\[サイト制限のカスタマイズ\] を選択します。詳細については、[Tableau Cloud Manager が管理する容量](https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#allocate)を参照してください。

\[サイトの制限の引き下げ\] が設定されているサイトでは、強調表示されている容量制限が引き下げられます。詳細については、[Tableau Cloud Manager が管理する容量](https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#reduce_limits)を参照してください。容量の上限を引き下げるには、[Tableau Cloud Manager が管理する容量](https://help.tableau.com/current/online/ja-jp/cloud_manager_capacity.htm#allocate)を参照してください。