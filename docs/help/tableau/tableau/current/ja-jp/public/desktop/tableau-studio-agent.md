---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4f74b8e4b132c91053dbdd7d25c233323936f653b2ff5fce254458cd524f5bf
title: Tableau Studio で Tableau Agent を使用する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/tableau-studio-agent.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/tableau-studio-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9b4e341afd371c832a429909744830095503b3a104d3ca8837dad846b3b6513
description: Tableau Agent は、Tableau Studio に組み込まれた AI を活用した作成アシスタントであり、自然な会話を通じてビジュアライゼーションを作成および微調整できます。チャート、計算フィールド、ワークシートを一から手動で設定する代わりに、実現したい内容を記述するだけで、Tableau Agent が残りの作業を処理し、接続されたデータ ソースを活用して Tableau Studio で直接変更を提案、作成、適用します。
---
[メイン コンテンツに進む](#main-content)

# Tableau Studio で Tableau Agent を使用する

Tableau Agent は、Tableau Studio に組み込まれた AI を活用した作成アシスタントであり、自然な会話を通じてビジュアライゼーションを作成および微調整できます。チャート、計算フィールド、ワークシートを一から手動で設定する代わりに、実現したい内容を記述するだけで、Tableau Agent が残りの作業を処理し、接続されたデータ ソースを活用して Tableau Studio で直接変更を提案、作成、適用します。

## 一般的な要件

次の要件を満たしていることを確認してください。

1. Tableau Desktop バージョン 2026.3.1 をダウンロードしてインストールし、プロダクト キーが Tableau Studio 用にプロビジョニングされていることを確認してください。
2. Creator 以上のサイト パーミッションがあることを確認します。
3. サイトで Tableau Agent を有効にします。
4. 対象のライセンスを持つ Tableau サイトにサインインします。
    
    **Tableau Cloud**: Tableau Cloud+、Tableau+、または Tableau Cloud トライアル版サイトが必要です。詳細については、[「Tableau Cloud サイトで AI を有効にする」](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm)を参照してください。
    
    **Tableau Server** (バージョン 2026.3 以降): Tableau Server+ が必要です。OAuth 認証でカスタム ゲートウェイを使用している場合、ダッシュボードの Tableau Agent は使用できません。詳細については、[「Tableau Server サイトで AI を有効にする」](https://help.tableau.com/current/server/ja-jp/sites_gai_server.htm)を参照してください。

**注**: Tableau+、Tableau Cloud+、または Tableau Server+ をお持ちでない場合は、Tableau Cloud の新しいサイトのトライアルを使用して Tableau Studio を探索できます。トライアル版では、既存のサイトとは別の新しい Tableau Cloud サイトが作成されます。開始するには、[トライアル版に登録してください](https://www.tableau.com/ja-jp/products/trial)。次に、サイト管理者としてトライアル サイトにサインインし、Tableau Agent をオンにします。詳細については、[「Tableau Cloud の新しいサイトのトライアルで Tableau の AI を有効にする」](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)を参照してください。  
  
Tableau+、Tableau Cloud+、または Tableau Server+ のユーザーである場合、トライアル版は必要ありません。最新バージョンの Tableau Desktop をダウンロードし、認証資格情報を使用してサインインします。サイト管理者は、すべてのユーザーに対して Tableau Agent のサイト設定を有効にする必要があります。

## Tableau Agent の設定

Tableau Agent を初めて起動するときは、Anthropic EULA に同意し、プロジェクト ファイルを保存するプロジェクト ディレクトリを選択する必要があります。

### Tableau Agent の呼び出し

エージェントは 2 つの方法で開くことができます。

- \[拡張\] メニュー: \[拡張\] メニューを展開し、\[Tableau Agent\] を選択します。
- \[Tableau Agent\] アイコン: Tableau Studio のツールバーの右側にある \[Agent\] アイコンを選択します。

### Anthropic EULA に同意する

Tableau Studio で Tableau Agent を使用する前に、プロンプトが表示されたら Anthropic EULA に同意してください。

1. Tableau Studio を起動します。
2. Tableau Agent を呼び出します。
3. Anthropic EULA を確認して同意し、続行します。
4. 組織でポリシーを一元管理している場合は、さらに管理者による承認が必要かどうかを確認してください。

### Tableau Agent によるデータの保護方法

Tableau Agent では、接続している Tableau サイトが Tableau Cloud か Tableau Server かに基づいて、データと通信が保護されます。

- **Tableau Cloud:** Tableau Agent は Einstein Trust Layer を活用しています。エージェントを操作する際、データや会話は LLM に保存されず、グローバルモデルのトレーニングに顧客のデータが使用されることはありません。
- **Tableau Server**: Tableau Agent は組織が指定した LLM プロバイダーに直接接続します。これらのリクエストは Einstein Trust Layer をバイパスするため、個人情報保護、データ保持、セキュリティは、組織と LLM プロバイダーとのエンタープライズ契約によって厳格に管理されます。

カスタムの Salesforce 組織を接続せずに既定の Tableau Agent 設定を使用する場合、セキュリティで保護された共有の Salesforce 組織に自動的に接続されます。この既定の構成では、Einstein Trust Layer と生成 AI があらかじめ有効化されており、設定不要ですぐにデータ保護が確保されます。

設定済みの Salesforce 組織に接続している場合、Einstein Trust Layer は、プロンプトが LLM に送信される前にパターンベースのデータマスキングを使用して、個人を特定できる情報 (個人情報) を保護します。

Einstein Trust Layer は、Salesforce プラットフォームに組み込まれた安全な AI アーキテクチャです。これは、生成 AI ソリューションを探索する際に企業を安全に保つために使用される一連の契約、セキュリティ技術、データおよびプライバシー制御です。

追加のセキュリティ レイヤーとして、Einstein Trust Layer により、処理直後に LLM がプロンプトと回答の両方を忘れることが保証されます。

詳細については、[「Tableau の AI と信頼」](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_einstein_trust.htm)を参照してください。

## Tableau Agent を使用してデータを視覚化する

組み込みのチャート テンプレート、Tableau スキル、Tableau の作成画面との緊密な統合を備えた Tableau Agent は、生データから有意義なインサイトを得るまでのプロセスを加速するように設計されています。

Tableau Agent ウィンドウを開いた状態で、自然言語を使用して Viz の作成、計算のトラブルシューティング、ストーリーを伝える最適な方法のブレインストーミングを行います。

棒グラフ、折れ線グラフ、ウォーターフォール、箱ヒゲ図など、希望するチャートをリクエストしてください。一致するテンプレートが選択され (チャットに「一致するテンプレート」と表示されます)、データ ソースとフィールドに再バインドされます。Agent のみがテンプレートを使用できるため、参照できるテンプレート ギャラリーはありません。Studio では、ブックマーク フォルダーのブックマーク (.tbm ファイル) をテンプレートとして使用することもできます。

\[Tableau スキル\] は、特定の種類のタスクについて記述された手順です。\[スキル\] ライブラリで確認してください。Agent では適したスキルがあれば使用されますが、自身で /skill-name を使用してスキルを呼び出すこともできます。

### チャット履歴へのアクセス

新しいセッションごとに最初からやり直すのではなく、チャット履歴を使用して以前の作業を続行できます。

1. Agent 画面の右上にある \[チャット履歴\] を開きます。
2. 過去のチャットをトピック別に検索します。
3. まっさらのコンテキストが必要な場合は、新しいチャットを開始します。
4. 作業の重複を防ぐため、必要に応じて過去の出力やアセットを再利用してください。

Tableau Agent では、好みや業務に関するコンテキストなど、複数のチャットにわたる詳細が記憶され、その記憶を使用して応答が調整されます。Tableau Agent の画面でメモリを表示したり管理したりすることはできません。これらは、マイ Tableau リポジトリ「マイ Tableau リポジトリ/Tableau Agent/.memories」内のフォルダーに書き込まれます。

### エージェント モードの使用

Tableau Studio では、タスクの複雑さと速度に応じてさまざまな作業方法がサポートされています。

#### 計画モード

時間がかかるタスク、推論を多く必要とするタスク、またはトークン消費量が多いタスクには、計画モードを使用します。

- 複数ステップの分析や曖昧さの高いリクエストに最適です。
- アクションの前に、エージェントによる慎重な推論を促します。
- 反復的な計画と微調整を想定している場合に役立ちます。

#### 自動実行モード

自動実行モードを使用します

- 定型的なフローでは、エージェントは中断が少なく実行されます。
- エンド ツー エンドの実行を高速化したい場合に最適です。
- 信頼性の高いプロジェクト設定と明確なプロンプトを組み合わせるのが最適です。

### スキルの使用

Tableau Studio スキルは、Tableau Agent が Tableau Studio で専門的なタスクを遂行できるように設計された、再利用可能なワークフローと厳選された機能です。データ品質の監査、破損した計算のトラブルシューティング、ワークブックのレビュー、重複したワークシートのクリーニングなど、反復的または複雑なプロセスを手動で完了するのではなく、自然な言葉で目的を説明することができます。その後、Tableau Agent は、作成ワークフロー内で適切なスキルを自動的に識別し、直接適用します。

スキルには主に 2 つのカテゴリがあります。組み込みスキルとカスタム スキルです。

#### 組み込みスキル

Tableau Studio には、Tableau が作成した多くのスキルがインストールされているため、すぐに使い始めることができます。組み込みスキルは頻繁に追加されています。

#### カスタム スキル

Tableau Agent を既定の機能を超えて拡張するには、独自のスキルを構築するか、特定の業務に適した、事前に作成されたスキルを Tableau Exchange で探すことができます。

### 以前のメッセージの編集

以前のメッセージを編集して、チャットの以前の時点に戻り、別の方向に進むことができます。プロンプト パスが軌道から外れた場合、または別の方向を比較したい場合に使用します。

メッセージを編集すると、会話のみが変更されます。エージェントがワークブックに加えた変更は元に戻されないため、作成されたシート、計算、書式設定はそのまま残ります。ワークブックの変更を元に戻すには、Tableau で \[元に戻す\] を使用します。

1. Tableau Agent ウィンドウで、変更したいメッセージにカーソルを合わせます。
2. \[編集\] アイコン (鉛筆) を選択します。
3. メッセージを更新し、\[送信\] を選択します。変更を破棄するには、\[キャンセル\] を選択します。

**注**: チャットの最初のメッセージは編集できません。そこまで戻る必要がある場合は、代わりに新しいチャットを開始してください。