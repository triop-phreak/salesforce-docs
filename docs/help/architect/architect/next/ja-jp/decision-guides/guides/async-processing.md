---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: ae373ce9a5dd94c0e7265280871f4746fca6d1508c209ea2c4046d379b3d5aa6
title: Lightning Platform の非同期処理に関する決定ガイド
collection: architect
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/architect/next/ja-jp/decision-guides/guides/async-processing.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/ja-jp/decision-guides/guide/async-processing.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 1391c0ad66a4bbbf0349fd2378e0e11b7b1d91c554f345688f5188e17e9d2aea
products:
  - 決定ガイド
  - Architect Site Content Repo
updated_at: 2026-03-01T00:00:00Z
---
# 非同期処理

このガイドを使用して、各使用事例に適した Salesforce 非同期処理方法を選択してください。

## ガイドの概要

このガイドは、Salesforce Platform での非同期処理の要件に適したアプローチを評価するのに役立ちます。各アプローチについて説明し、それぞれの長所と制限事項を詳しく説明します。ほとんどのアプローチは商品機能に沿っていますが、一部のアプローチでは複数の機能を連携して使用します。このガイドには、各アプローチをいつ使用すべきかを示すユースケースが含まれています。

非同期処理には、アーキテクチャにとって 2 つの大きな利点があります。まず、非同期プロセスのガバナ制限が高くなるため、拡張性が向上します。次に、非同期要求は独自のスレッドで実行されるため、ユーザーはバックグラウンドで非同期 ToDo を実行しながら他の作業を実行できます。

このガイドでは、Salesforce Platform 内の非同期処理テクノロジーの選択のみに焦点を当てています。意思決定プロセスに役立つその他のリソースは、\[[リソース] セクション](#リソース)に表示されます。

## このガイドの対象商品

<table>
  <tbody>
    <tr>
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/salesforce.svg" alt="Salesforce Platform"></td>
      <td><a href="https://www.salesforce.com/platform/agentforce-platform">Salesforce Lightning Platform</a>は、従業員、自律型AIエージェント、会社のデータ、アプリケーションを単一の信頼できるシステムに統合し、生産性とカスタマー エクスペリエンスを向上させる包括的なAI駆動型プラットフォームです。Customer 360アプリケーション、Data Cloud、Slackを接続してエンドツーエンドの自動化を実現することで、「エージェント エンタープライズ」の作成を可能にします。</td>
    </tr>
  </tbody>
</table>

このドキュメントでは、MuleSoft、Informatica、Commerce Cloud、Tableau、Marketing Cloud など、他のエコシステムのテクノロジーは扱っていません。

## ポイント

- **非同期処理を使用する前に、使用事例がパターンに適合していることを確認してください。**非同期パターンには SLA がなく、複数のガバナメカニズムが適用され、ライセンスに基づいて業務量制限が定義されている可能性があります。また、Salesforce Platform 内の非同期インフラストラクチャに割り当てられるリソースの有限性が原因で処理遅延が発生する可能性があります。ユーザーが作業を続行する前にシステムからの応答を必要とするシナリオで非同期処理を使用する場合は、次の制限事項を考慮してください。
- **Salesforce による非同期処理は、無限の拡張ニーズに対応するソリューションではありません。**Salesforce Platform は無限に拡張されず、非同期パターンには制限があります。非同期処理では、CPU が命令ストリームを実行するために必要なコンテキスト情報が含まれるスレッドが使用されます。スレッドは並列で実行できます。どの CPU でも使用可能なスレッド数は限られているため、プラットフォームには使用可能なスレッドをできるだけ効率的に使用するメカニズムがあります。プラットフォームの[フロー制御メカニズム](https://staging.architect.salesforce.com/docs/architect/ja-jp/fundamentals/guide/async-fundamentals#%E3%83%95%E3%83%AD%E3%83%BC%E5%88%B6%E5%BE%A1)により、組織が大量のスレッドを消費して他の組織に悪影響が及ぶことを防ぎます。プラットフォームの[適正使用アルゴリズム](https://staging.architect.salesforce.com/docs/architect/ja-jp/fundamentals/guide/async-fundamentals#%E5%85%AC%E6%AD%A3%E3%81%AA%E4%BD%BF%E7%94%A8%E9%87%8F)は、組織が特定のメッセージ種別ごとに使用できるスレッドの数も制御します。
- **極端な負荷を引き起こす可能性のあるイベントを考慮します。**非同期プロセスを設計する場合、負荷の急増と停滞を予測どおりに管理できることを確認します。実装で停電などの予期しないイベントをどのように処理するかを検討し、データの損失や機能の損失を軽減する保護策を設計します。

## 商品比較

次の表に、Salesforce での非同期処理に使用できるツールの概要を示します。次の表を参照して、意思決定プロセス中に各ツールの主要な特性を確認してください。アーキテクチャに適したツールの選択については、「[使用事例](#使用事例)と[判断ポイント](#決定ポイント)」を参照してください。

<table style="border-color:white;overflow-x:scroll;">
  <thead>
    <tr>
      <th>アプローチ</th>
      <th>説明</th>
      <th>必要なスキル</th>
      <th>ライセンスと制限</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Queueable Apex</b></td>
      <td>実行時間の長いデータベース操作や外部 Web サービスのコールアウトが含まれるプロセスに使用します。Queueable Apex には、ジョブ ID、プリミティブ型以外の種別のサポート、ジョブのチェーンなどの機能があります。</td>
      <td>プロコード</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">ライセンス数によって制限が増加する可能性があります。</a></td>
    </tr>
    <tr>
      <td><b>Apex の一括処理</b></td>
      <td>レコードセットを分割して管理可能なチャンクで処理することで、数百万件のレコードが含まれる複雑で実行時間の長いプロセスを構築します。</td>
      <td>プロコード</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">ライセンス数によって制限が増加する可能性があります。</a></td>
    </tr>
    <tr>
      <td><b>スケジュール済み Apex</b></td>
      <td>cron 式で定義されたスケジュールされた時間に Apex を実行します。cron 式を使用して Apex をスケジュールする動作は非同期プロセスですが、基盤となるコードはジョブの開始時に同期して実行されます。</td>
      <td>プロコード</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">ライセンス数によって制限が増加する可能性があります。</a></td>
    </tr>
    <tr>
      <td><b>Apex 継続コールアウト</b></td>
      <td>同期トランザクション コンテキストで実行されている Apex メソッドからコールアウトを実行します。</td>
      <td>プロコード</td>
      <td>いいえ</td>
    </tr>
    <tr>
      <td><b>非同期パス (レコードトリガーフロー)</b></td>
      <td>独自のタイミングで実行したい操作を実行します。フローをトリガーしたレコードに含まれていない関連レコードの値を更新したときに発生する混在 DML エラーを回避します。</td>
      <td>ローコード</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">ライセンスの数と種類によって制限が増加する可能性があります。</a></td>
    </tr>
    <tr>
      <td><b>スケジュール済みパス (確定後フロー)</b></td>
      <td>トリガーイベント (レコードの作成、更新、削除など) 後の動的にスケジュールされた時間に実行します。</td>
      <td>ローコード</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">ライセンスの数と種類によって制限が増加する可能性があります。</a></td>
    </tr>
    <tr>
      <td><b>スケジュール済みフロー</b></td>
      <td>指定した時刻と、毎日、毎週、または一度といった繰り返し頻度で、バックグラウンドでフローを実行し、バッチ内のレコードに対してアクションを実行します。</td>
      <td>ローコード</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">ライセンスの数と種類によって制限が増加する可能性があります。</a></td>
    </tr>
    <tr>
      <td><b>プラットフォームイベントトリガー</b></td>
      <td>Salesforce を外部システムと疎結合し、Salesforce Platform 内の非同期コンポーネント間で通信します。</td>
      <td>ローコード + プロコード</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm">大規模プラットフォームイベントの使用事例にはアドオンライセンスが必要</a></td>
    </tr>
    <tr>
      <td><b>変更データキャプチャ</b></td>
      <td>データベーストランザクションがコミットされた後に、変更イベントを非同期で取得して処理します。</td>
      <td>プロコード</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_allocations.htm">ベースラインの割り当てを超える拡張を行うには、アドオン ライセンスが必要です。</a></td>
    </tr>
    <tr>
      <td><b>Bulk API</b></td>
      <td>多数のレコードを非同期で挿入、更新、アップサート、クエリ、削除し、その結果を後で処理します。</td>
      <td>プロコード</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.260.0.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_bulkapi.htm">制限があります。</a></td>
    </tr>
    <tr>
      <td><b>Lightning アクション</b></td>
      <td>Lightning ページで、ユーザーにページの完全な更新を強制せずにサーバーとやりとりできるようにします。</td>
      <td>ローコード</td>
      <td>いいえ</td>
    </tr>
  </tbody>
</table>

## 決定ポイント

次の表に、使用する非同期ツールを決定するときの考慮事項の概要を示します。

<table>
  <tbody>
    <tr>
      <td><b>必要なスキル</b></td>
      <td>このガイドで説明されているツールには、コードが必要なものと、宣言的に設定できるものがあります。選択肢を検討するときに、チームメンバーのスキルセットについて考えます。最初の実装時（例えば、実装パートナーを通じて）に開発者が対応可能であったとしても、将来、ソリューションの変更が必要になる場合があります。メンテナンスチームに開発者が不在の場合は、ローコードの選択肢がより適している可能性があります。</td>
    </tr>
    <tr>
      <td><b>適用されるプラットフォーム制限の種別</b></td>
      <td>実行に適用される<a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm">制限</a>の種類を決定します。ソリューション設計時には、トランザクションのボリュームと頻度が、選択されたアプローチのガバナ制限にどのように反映されるかを慎重に検討してください。毎日実行される実行数を計算します。選択したツールに関連付けられた制限内に計算値が含まれていることを確認します。</td>
    </tr>
    <tr>
      <td><b>遅延</b></td>
      <td>処理の結果をプラットフォームでどの程度迅速に使用できるかを決定します。一部のアプローチでは、変更はほぼ即座に行われますが、別のアプローチでは数分から数時間かかる場合があります。</td>
    </tr>
  </tbody>
</table>

## 使用事例

非同期処理のツールを選択する場合、まず組織の要件と使用可能なリソースを評価します。目標は、実装コストとメンテナンスコストを最小限に抑えながら、拡張性を確保し、制限違反の可能性を最小限に抑えるツールを選択することです。この目標は、以前に説明した技術的な考慮事項と、チームの構成によって異なります。

Salesforce の非同期注文プロセスについて考えてみます。注文が保存されると、品目の梱包および配送方法に関する特別な指示を含むメッセージが外部倉庫管理システムにトリガーされます。注文を行ったユーザーは、倉庫管理システムからすぐに応答する必要がないため、要求を非同期で送信できます。非同期処理により、ユーザーは応答を待たずに作業を続行できます。

この使用事例では、Apex を使用して実装することを検討してください。この方法は、プロコード・ソリューションを保守できる Apex 開発者がチームにいる場合にのみ機能します。それ以外の場合は、宣言型のアプローチがより理にかなっています。また、ツールごとに異なる[制限](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm)が適用されます。

次の表は、一般的な使用事例を左端の列にリストし、その後に説明を示します。_First Choice_列には、この使用事例を満たすために最も一般的に採用されるアプローチと、その根拠が示されています。これを分析の開始点として使用します。最初の選択肢のアプローチでは、使用事例で使用できない制限がある場合があります。

<table>
  <thead>
    <tr>
      <th>使用事例</th>
      <th>説明</th>
      <th>First Choice Approach (第一選択肢アプローチ)</th>
      <th>根拠</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>高パフォーマンスのバッチ処理</b></td>
      <td>何千、何百万ものレコードを効率的に処理する必要がある自動化</td>
      <td>Batch <b>Apex</b></td>
      <td>Batch Apex は、プラットフォームとのインタフェースと未フォーマット時の処理速度を実現する豊富な API を提供します。</td>
    </tr>
    <tr>
      <td><b>データクレンジングジョブ</b></td>
      <td>データをクリーンアップするために定期的またはオンデマンドで実行されるジョブ。たとえば、重複除外、住所検証、データ統合などがあります。</td>
      <td>Batch <b>Apex</b></td>
      <td>Batch Apex は、プラットフォームとのインタフェースと未フォーマット時の処理速度を実現する豊富な API を提供します。</td>
    </tr>
    <tr>
      <td><b>夜間積み上げ集計ジョブ</b></td>
      <td>営業日の終わりに積み上げ集計データを計算するジョブ。</td>
      <td>Batch <b>Apex</b></td>
      <td>Batch Apex は、プラットフォームとのインタフェースと未フォーマット時の処理速度を実現する豊富な API を提供します。</td>
    </tr>
    <tr>
      <td><b>レコードトリガーロジック</b></td>
      <td>レコードの更新に応じてロジックを実行します。</td>
      <td><i>不特定</i></td>
      <td>コンパニオン決定ガイド「<a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/decision-guides/guide/record-triggered">Record Triggered Events Automation</a>」を参照してください。これには、キュー可能 Apex、バッチ Apex、スケジュール済み Apex、スケジュール済みフロー、非同期パスフロー、変更データキャプチャなどの非同期ユースケースのディシジョンツリーが含まれます。</td>
    </tr>
    <tr>
      <td><b>オブジェクトグラフを用いたカスケード更新</b></td>
      <td>ユーザーの保存アクションが迅速に完了し、他のオブジェクトへのカスケード更新が非同期で実行されるようにします。</td>
      <td>Queueable <b>Apex</b></td>
      <td>Queueable Apex には、更新のチェーンを一連の非同期トランザクションに分割するロジックを可能にする強力なチェーン機能があります。</td>
    </tr>
    <tr>
      <td><b>レコード固有のスケジュール済み処理</b></td>
      <td>レコードに固有の将来の動的な日付 (完了予定日の 3 日前など) での自動化。</td>
      <td><b>フロー</b>（スケジュール済みパス付き）</td>
      <td>スケジュール済みパスは、レコードのデータが変更された場合にプラットフォームが自動的にこれらのパスのスケジュール、キャンセル、再スケジュールを処理するため、フローに独自の強みを提供します。</td>
    </tr>
    <tr>
      <td><b>複数の低速外部サービスの並列呼び出し</b></td>
      <td>同期実行中は、全体的な実行時間を最適化するために複数の外部サービスが並列で呼び出されます。</td>
      <td><b>Apex</b> 継続コールアウト</td>
      <td>実行に時間がかかる複数のコールアウトを並列で実行できるようにすることで、作業の完了までの全体的な時間を最小限に抑えます。</td>
    </tr>
    <tr>
      <td><b>外部システムからのレコードのデータ移行</b></td>
      <td>外部システムから大量のレコードを Salesforce Platform に移動します。一度限りのプロセスまたは定期的に実行されるプロセス。</td>
      <td><b>Bulk</b> <b>API</b></td>
      <td>これは、データ移行において最も効率的かつ制限に配慮したアプローチです。</td>
    </tr>
    <tr>
      <td><b>外部システムでの追加ロジックの実行</b></td>
      <td>プラットフォームのイベントを外部システムに通知し、そのシステムでイベントを非同期で処理できるようにする、ファイアーアンドフォーゲットパターン。</td>
      <td><b>プラットフォームイベント</b>または<b>変更データキャプチャ</b></td>
      <td>pub-sub モデルはここで最適に機能し、準備が整ったら外部システムでイベントを処理できます。このパターンについての詳細は、「<a href="https://staging.architect.salesforce.com/docs/architect/ja-jp/decision-guides/guide/event-driven">イベント駆動型アーキテクチャ</a>」を参照してください。</td>
    </tr>
  </tbody>
</table>

ユースケーステーブルは、各ユースケースに最適なアプローチのガイドです。ただし、First Choice テクノロジーが使用事例の特定のニーズにどの程度適合しているかを検証する必要があります。特に、選択したアプローチが組織のガバナ制限に準拠することができるかどうかを判断します。

使用事例のアプローチの候補が特定されたら、『[Asynchronous Processing Fundamentals Guide](https://staging.architect.salesforce.com/docs/architect/ja-jp/fundamentals/guide/async-fundamentals) (非同期処理の基礎ガイド)』でソリューションを完全に検証できます。

## リソース

決定プロセスに役立つその他のリソースは次のとおりです。

- 各プラットフォームの非同期テクノロジーの詳細: [非同期処理の基礎](https://staging.architect.salesforce.com/docs/architect/ja-jp/fundamentals/guide/async-fundamentals)
- レコード トリガーの Apex とフローの選択:[レコードトリガー イベントの自動化](https://staging.architect.salesforce.com/docs/architect/ja-jp/decision-guides/guide/record-triggered)
- 非同期インテグレーションパターンに関する情報: [イベント駆動型アーキテクチャ](https://staging.architect.salesforce.com/docs/architect/ja-jp/decision-guides/guide/event-driven)
