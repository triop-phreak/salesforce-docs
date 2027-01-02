---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 79a9b61d8456c2ce09f467419a4777da3059ca4e902a84c8e3d6439820b9b01b
title: RPA の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/index.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0639ec57ef42eb5c95910e201ff0dc97550d46ed911280f9767c954538bd6de5
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
# RPA の概要

MuleSoft Robotic Process Automation (RPA) では、時間を節約でき、人間のミスの影響を回避するのに役立つボットを使用して、ビジネスプロセスとタスクを自動化できます。

MuleSoft RPA では、人間の入力が必要なプロセスを自動化でき、API が利用できないシステムと連携することもできます。RPA Bot は、アプリケーションとの連携、データの抽出、画像の読み取り、コンピューター入力の操作などを、人間よりもすばやく正確に操作できます。

MuleSoft RPA は、Exchange を介して自動化アセットを共有および再利用できるようにする Anypoint Platform や、アプリケーションおよびデータを自動化プロジェクトに接続する MuleSoft Composer と統合します。

- Anypoint Platform アカウントの作成手順については、​[「Anypoint Platform アカウントを作成する」](https://docs.mulesoft.com/jp/access-management/managing-your-account#how-to-create-your-account)​を参照してください。
- Composer アカウントのセットアップ手順については、​[「MuleSoft Composer: はじめに」](https://docs.mulesoft.com/jp/composer/ms_composer_prerequisites)​を参照してください。

## [](#ユースケース)ユースケース

RPA をプロセスに実装すれば、時間の節約やコストの削減、手入力によるエラーの防止など、さまざまな面でメリットがあります。

RPA の最も一般的なユースケースには次のようなものがあります。

- データ抽出とデータ入力
    
    PDF、CSV などのファイル形式からデータを抽出して、このデータを他のシステムに送信します。
- 給与処理
    
    給与データ入力を自動化して、複数のシステムの情報を検証します。
- 価格比較
    
    仕入れ価格や競合他社の価格の監視を自動化します。
- 返金処理
    
    顧客の返金要求の処理を自動化することで、より迅速な処理を実現し、顧客に最高の体験を提供します。
- 顧客情報の更新
    
    API を使用しておらず、UI を使用してのみアクセスできるさまざまなシステムで顧客情報を自動的に更新します。

## [](#rpa-ライフサイクル)RPA ライフサイクル

MuleSoft では、次のようなフェーズが含まれる RPA 開発ライフサイクルを管理するための包括的なソリューションを提供しています。

- 評価
    
    このフェーズでは、RPA Manager の \[Process Evaluation (プロセス評価)\] モジュールを使用して、プロセスの複雑さ、安定性などの重要な値に基づいてコストの削減や自動化をビルドするメリットを評価し、ビジネスプロセスが自動化に適しているかどうかを判断します。
- 設計
    
    評価が完了し、プロセスが自動化に適していれば、実行するアクションやこれらのアクションが実行される条件を指定する自動化のワークフローの設計を開始できます。RPA Manager では、Business Process Model and Notation (BPMN) を使用してワークフローを作成します。RPA Manager のドラッグアンドドロップツールを使用してワークフローを手動で設計することも、RPA Recorder を使用して自動的に設計することもできます。
- ビルド
    
    ビルドフェーズでは、以前に作成したプロセスに人間とボット向けの特定の手順を入力します。RPA Builder を使用すれば、RPA Manager で生成された BPMN ダイアグラムをインポートして、操作をドラッグアンドドロップするか、キー入力を記録してアクションステップを指定できます。プロセスのビルドが完了したら、RPA Manager にアップロードします。
- テスト
    
    テストフェーズ中に、自動化プロジェクトのさまざまなテストシナリオを作成して、適切に機能することを確認できます。このフェーズは、開発プロセスにおける品質保証ステップとなります。このフェーズでは、さまざまなパラメーターを使用して現実のテストシナリオを作成し、エラーがある場合は失敗したステップをトラブルシューティングできます。
- デプロイメント
    
    自動化プロジェクトでテストフェーズが正常に完了したら、デプロイの準備が整います。デプロイメントフェーズでは、RPA Manager を使用して本番のパラメーター値をセットアップし、プロセスの実行スケジュールを設定して、プロセスを実行する RPA Bot を選択します。自動化プロセスは 1 つまたは複数の RPA Bot に割り当てることができます。
- 監視
    
    RPA Manager には、デプロイした自動化の管理や監視を行うオプションがさまざまに用意されています。デプロイした自動化のパフォーマンスを監視し、問題がある場合のアラートや通知を設定して、こうした問題の発生源を特定できます。

## [](#rpa-アプリケーション)RPA アプリケーション

MuleSoft RPA では、自動化プロジェクトの開発ライフサイクル全体を管理するのに役立つ次のようなアプリケーションが用意されています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 33.3333%;">
<col style="width: 50.0001%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アプリケーション</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">機能</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Manager</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Manager とは、Anypoint Platform に統合される自動化のクラウドベースのコントロールプレーンです。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>ユーザーアクセスや権限を管理します。</p>
</li>
<li>
<p>自動化実装の実行可能性や金銭的なメリットを評価します。</p>
</li>
<li>
<p>RPA プロセスを設計して文書化します。</p>
</li>
<li>
<p>自動化をテストしてデプロイします。</p>
</li>
<li>
<p>デプロイした自動化を管理して監視します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Builder</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Builder とは、プロセスのステップを指定することで自動化をビルドできるオンプレミスアプリケーションです。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>自動化アセットをダウンロードして RPA Manager にアップロードする。</p>
</li>
<li>
<p>自動化ロジックをプロセスに追加する。</p>
</li>
<li>
<p>自動化のローカルテストを実行する。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Recorder</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Recorder とは、ローカル環境からのアクションステップを自動的に記録することで、プロセスのビルドフェーズ中に役立つオンプレミスツールです。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>ユーザーアクションに基づいて BPMN ダイアグラムをビルドします。</p>
</li>
<li>
<p>キーボード入力、マウスクリック、使用されたアプリケーションを捕捉します。</p>
</li>
<li>
<p>記録中にコメントや変数を追加します。</p>
</li>
<li>
<p>マウスクリックごとに自動的にスクリーンショットを撮ります。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot とは、オンプレミス環境で実行され、割り当てられた自動化を実行するソフトウェアロボットです。ボットは RPA Manager から管理できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>自動化を実行します。</p>
</li>
<li>
<p>テキストや画像を読み取ります。</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [ハードウェアおよびソフトウェアの要件](https://docs.mulesoft.com/jp/rpa-home/hardware-software-requirements)
- [チュートリアル: 自動化ビルドの最初から最後まで](https://docs.mulesoft.com/jp/rpa-home/automation-tutorial-introduction)
- [ユースケース: レガシーシステムからのデータ抽出](#automation-usecase-legacysystemdataextraction.adoc)
- [RPA Manager の概要](https://docs.mulesoft.com/jp/rpa-manager/)
- [RPA Builder の概要](https://docs.mulesoft.com/rpa-builder/latest/)
- [RPA Recorder の概要](https://docs.mulesoft.com/rpa-recorder/latest/)
- [RPA Bot の概要](https://docs.mulesoft.com/rpa-bot/latest/)
- [Anypoint Exchange](https://docs.mulesoft.com/jp/exchange/)