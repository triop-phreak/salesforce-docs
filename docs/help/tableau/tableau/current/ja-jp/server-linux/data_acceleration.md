---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f22b73c8ffd373595ad7aab96c685142be52295e90d90410d04e7807a256948a
title: ビューの高速化
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/data_acceleration.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/data_acceleration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 240239f6b65609cb4794c11dc8ee4cb156a81cb52cc5be90823c088224a23294
description: Understand View Acceleration to precompute view queries, now retired in Tableau Cloud and Server.
products:
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# ビューの高速化

**Tableau のビュー アクセラレーションとデータ アクセラレーションの重要な変更点**

Tableau のビュー アクセラレーション機能とデータ アクセラレーション API は廃止されました。これらの機能は、Tableau Cloud では 2026 年 6 月に、Tableau Server ではバージョン 2026.2 で廃止されました。

Creator または Explorer のライセンスを持つ管理者とワークブックの所有者は、Tableau Server でワークブックを高速化できます。管理者は、個々のビューを中断したり、サイトの高速化をオフにしたりすることができます。ビューの高速化では、バックグラウンド プロセスでワークブックのデータを事前に計算して取り出しておくことで、ビューを高速に読み込みます。ビューを読み込む際の潜在的なボトルネックは 2 つあります。

1. クエリ (データ ソースからのデータの取り出し)。
2. レンダリング (図形の描画やマップのレンダリングなどのビジュアルの作成)。

ワークブックの読み込み時間は、この 2 つのステップにかかる合計時間によって決まります。ただし、すべてのビューを高速化できるわけではありません。ビューの高速化によって、最初のステップ (クエリ) のパフォーマンスが向上します。ビューの読み込みがクエリ以外の理由で遅い場合、ビューの高速化ではワークブックのパフォーマンスは向上しません。

ユーザーが高速化されたビューの上にカスタム ビューを作成すると、最も使用される 10 個のカスタム ビューが自動的に事前計算されます。これらの高速化されたカスタム ビューは、ビューの制限数にはカウントされません。過去 14 日間アクセスされていないカスタム ビューは高速化されません。カスタム ビューを直接高速化すると、元のビューとカスタム ビューの両方が高速化されます。

## ビューの高速化

1. Tableau Server のサイトにサインインします。
2. \[ホーム\] ページまたは \[探索\] ページから、高速化したいビューに移動します。
3. \[アクセラレート\] アイコンを選択し、\[アクセラレート\].に切り替えます。

![\[ビューの高速化\] ウィンドウ](Img/view_acceleration.png)

**注:** 高速化スイッチをオフにすると、ユーザーはビューを高速化できなくなりますが、ビューから高速化オプションは削除されません。

次の 3 つの方法のいずれかで、ワークブック ページからビューを高速化することもできます。

1. 目的のビューを選択し、\[アクション\] メニューから \[高速化\]、\[オン\] の順に選択します。  
    ![ワークブック ページの \[アクション\] メニューの \[高速化\] オプション](Img/viewacc_3.png)
2. 目的のビューの \[その他のオプション\] (...) メニューを選択し、\[高速化\]、\[オン\] の順に選択します。  
    ![ワークブック ページの \[その他のオプション\] メニューの \[行レベルの高速化\] オプション](Img/viewacc_2.png)
3. ワークブック内のすべてのビューを高速化するには、\[その他のオプション\] (...) メニューから \[高速化\]、\[オン\] の順に選択します。  
    ![ワークブック ページの \[その他のオプション\] メニューの \[高速化\] オプション](Img/viewacc_1.png)

**注:** ビューの高速化は、Tableau Desktop では使用できません。

## ビューの高速化が利用できない、停止している、効果がない理由

### ビューの高速化を利用できない

ビューの高速化を利用できないシナリオがいくつかあります。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">問題</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">解決策</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビューには、クエリの実行に必要な時間の履歴データがありません。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ビューが読み込まれるたびに、viz データが使用可能になるまでに数分かかります。新しく作成したビューの場合は、ビューを読み込んでから数分間待って高速化を試みます。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビューのクエリの実行にかかる過去の時間は 2 秒未満です。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">このようなビューでは、高速化によってビューのパフォーマンスが大幅に向上するわけではないため、高速化はサポートされていません。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビューには認証資格情報が埋め込まれていません。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">データを事前に計算するには、Tableau はユーザーによる操作を必要とすることなく、バックグラウンドで自動的にデータ ソースに接続する必要があります。その結果、ビューの高速化を利用できるのは、接続の認証資格情報が埋め込まれているワークブックのみです。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビューにユーザーベースの関数が含まれているか、ビューにユーザーベースの関数を含むデータ ソースがあります。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">現在、Tableau はそのようなビューの高速化をサポートしていません。ユーザーベースの関数の例としては、USERDOMAIN() や USERNAME() があります。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビューの所有者が非アクティブです。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">データを事前に計算するには、ビューの所有者がアクティブなユーザーである必要があります。Tableau は、所有者が非アクティブなビューの高速化をサポートしていません。アクティブなユーザーに<a href="https://help.tableau.com/current/server/ja-jp/owner.htm#change-the-owner-of-a-content-resource" target="_blank">所有権を変更</a>します。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビューのデータ鮮度ポリシーが 2 時間未満です。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">頻繁に更新されるビューの高速化はコストが高くなる可能性があり、Tableau はサイトのパフォーマンスに過負荷をかけることを望んでいません。詳細については、<a href="https://help.tableau.com/current/server/ja-jp/data_freshness_policy.htm" target="_blank">「データ鮮度ポリシーの設定」</a>を参照してください。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">サイトが高速化できるビュー数の制限に達しました。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><a href="https://help.tableau.com/current/server/ja-jp/data_acceleration.htm#manage-view-acceleration-on-your-site" target="_blank">サイト設定を更新</a>して、高速化できる最大ビュー数を増やすか、[制限なし] を選択します。</td></tr></tbody></table>

### ビューの高速化が停止している

高速化が停止するシナリオがいくつかあります。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">問題</td>
                            <td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">解決策</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビューの高速化が停止しました。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/server/ja-jp/data_acceleration.htm#view-and-manage-accelerated-workbooks" target="_blank">ビューの高速化をもう一度有効化</a>します。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ビューのデータを事前に計算するためにバックグラウンドで高速化ジョブが実行されています。</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p>ジョブが定期的に失敗すると、ビューは自動的に一時停止します。次のような場合、ジョブは失敗する可能性があります。</p>
                                <ul>
                                    <li>ビューの認証資格情報の有効期限が切れています。<a href="https://help.tableau.com/current/server/ja-jp/manage_stored_credentials.htm#update-saved-credentials" target="_blank">ビューの認証資格情報を更新</a>します。</li>
                                    <li>ビューの所有者が非アクティブになります。アクティブなユーザーに<a href="https://help.tableau.com/current/server/ja-jp/owner.htm#change-the-owner-of-a-content-resource" target="_blank">所有権を変更</a>します。</li>
                                    <li>ビューのデータ ソースが削除されました。ビューの所有者に連絡して、データ ソースを更新してください。</li>
                                    <li>データを事前に計算するジョブに時間がかかりすぎてタイムアウトになります。ビューの高速化の最長実行時間は 30 分です。ビューの所有者に連絡して、ワークブックを最適化してください。</li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

### ビューの高速化の効果がない

ビューの高速化により、ビューのクエリの実行にかかる時間が短縮されます。クエリの実行にかかる時間が viz の読み込み時間のボトルネックになっていない場合、viz の読み込みでパフォーマンスが大幅に向上することはありません。加えて、ビューには通常、多くのクエリが含まれます。now() などの一時的な関数や相対日付フィルターを使用するクエリは、高速化することができません。一時的な関数に長時間を要するクエリがビューにある場合、viz の読み込みでパフォーマンスの向上は得られません。

## 高速化されたビューの更新

### 高速化されたビューのイベント ベースの更新

抽出を含むワークブックでは、抽出更新が完了すると、すべての高速化されたビューが更新されます。ワークブックが再パブリッシュまたは名前変更されると、ワークブック内のすべての高速化されたビューが更新されます。

### 高速化されたビューのスケジュール ベースの更新

高速化されたビューを更新するスケジュールを設定できるのは、ワークブックに少なくとも 1 つのライブ データ ソースがある場合です。

ライブ データ ソースを利用するワークブックの高速化されたビューは、ワークブックのデータ鮮度ポリシーに基づいて更新されます。データを更新するスケジュールが設定されていない場合は、デフォルトのデータ鮮度ポリシーが使用されます。詳細については、[「ワークブックのデータ鮮度ポリシーの編集」](https://help.tableau.com/current/online/ja-jp/data_freshness_policy.htm#edit-a-workbook-data-freshness-policy)を参照してください。

## サイトのビューの高速化を管理する

ビューの高速化は既定で許可されます。

1. Tableau Server のサイトにサインインします。
2. 左側のペインで、\[設定\] を選択します。
3. \[全般\] タブで、 \[ビューの高速化\] セクションまでスクロールします。
4. Creator と Explorer がワークブックでビューを高速化できるように、チェックボックスをオンにします。サイトのビューの高速化をオフにするには、チェック ボックスをオフにします。  
    **注:** チェックボックスをオフにすると、ユーザーはワークブック内のビューを高速化できなくなりますが、ビューから高速化オプションは削除されません。
5. サイトで高速化できるビューの最大数を入力するか、\[制限なし\] を選択します。  
    ![ビューの高速化の設定](/tableau/current/ja-jp/server-linux/ja-jp/Img/admin_view_acceleration.png)

## お勧めビューをアクセラレートする

ワークブックのクエリ時間と使用量に基づいて、Tableau は、速度が遅くなっている人気のビューやダッシュボードのパフォーマンスを向上させるためにアクセラレーションを推奨することがあります。ビューでアクセラレーションが利用できる場合、ユーザーは、30 日ごとにビューのアクセラレーションを推奨できます。

ユーザーがビューにアクセスすると、サイト管理者またはワークブック所有者にアクセラレーションを推奨するオプションが表示されます。

![\[View Acceleration (ビューのアクセラレーション)\] ウィンドウ。アクセラレーションにより、実行時間の長いクエリを含むビューの初期読み込み時間が短縮されます。このビューをアクセラレートするには、ワークブック所有者に推奨を送信します。\[Recommend Acceleration (アクセラレーションの推奨)\] ボタン](Img/view_acceleration_recommend.png)

サイト管理者またはワークブック所有者が同じビューにアクセスすると、ビューを高速化するオプションに加えて、高速化を推奨しているユーザーの数が表示されます。

![\[View Acceleration (ビューのアクセラレーション)\] ウィンドウ。アクセラレーションにより、実行時間の長いクエリを含むビューの初期読み込み時間が短縮されます。1 人のユーザーが推奨したアクセラレーション](Img/view_acceleration_recommended.png)

### アクセラレーションが推奨されているビューを管理する

サイト管理者は、Tableau がビューのアクセラレーションをいつ推奨したかを確認できます。

1. Tableau サイトにサインインします。
2. 左側のペインで、\[タスク\] を選択します。
3. \[Acceleration status (アクセラレーションのステータス)\] 列から、\[Recommended (推奨)\] ステータスを持つビューを確認します。右側のペインの \[フィルター\] を使用して、\[推奨\] ステータスを持つビューをフィルターすることもできます。

ワークブック所有者または管理者としてアクセラレーションの推奨をパーソナライズできます。

1. Tableau サイトにサインインします。
2. ページの右上から、アカウント メニューのアイコンを選択します。
3. \[マイ コンテンツ\] を選択します。
4. \[パフォーマンス\] タブを選択します。
5. \[アクション\] 列から \[アクセラレート\] を選択します。

## リソースを節約するためにアクセラレーションを自動的に一時停止する

リソースを節約するために、管理者は常に失敗しているビューのアクセラレーションを自動的に一時停止できます。管理者は、アクセラレーションを自動的に一時停止する前に、1 日、1 週間、または 1 か月あたりのアクセラレーション タスクの失敗回数のしきい値を設定できます。

1. Tableau サイトにサインインします。
2. 左側のペインで、\[設定\] を選択します。
3. \[全般\] タブで、 \[ビューの高速化\] セクションまでスクロールします。
4. \[Automatically suspend accelerated views to save resources (アクセラレートされたビューを自動的に一時停止してリソースを節約する)\] で、\[Allow auto-suspension (自動停止を許可する)\] を確認します。
5. ビューの高速化が一時停止されるまでの間にアクセラレーションが失敗した回数を入力します。
6. サンプリングする時間範囲 (日、週、月) を選択します。  
    たとえば、数値として 25 を入力し、期間として週を入力した場合、ビューが 7 日間で 25 回以上失敗すると、ビューの高速化が一時停止されます。
7. \[保存\] を選択します。  
    
    ![高速化の最大失敗数を設定するダイアログ](/tableau/current/ja-jp/server-linux/ja-jp/Img/viewacc_4_Server.png)

## 高速化されたワークブックの表示と管理

1. Tableau サイトにサインインします。
2. 左側のペインで、\[タスク\] を選択します。
3. \[アクセラレートされたビュー\] タブを選択します。
4. \[アクション\] メニュー (...) を選択して、選択した 1 つまたは複数のビューの高速化を再開または一時停止します。
![\[タスク\] ページの \[ビューの高速化\] タブ](Img/admin_acceleration_tasks.png)

## ビューの高速化の通知を管理する

管理者は、ビューが自動的に一時停止された場合の通知を受け取るかどうかを管理できます。

1. Tableau サイトにサインインします。
2. 左側のペインで、\[設定\] を選択します。
3. \[全般\] タブで、 \[通知の管理\] セクションまでスクロールします。
4. 自動的に一時停止されたビューの通知を受け取るには、\[ビューの高速化\] のチェックボックスをオンにします。
5. \[保存\] を選択します。

ビューが自動的に一時停止された場合、サイト管理者とサーバー管理者に通知が送られます。通知には、ビューが一時停止された理由とその時間に関する情報が含まれます。通知を選択すると、\[タスク\] ページの \[アクセラレートされたビュー\] タブに移動します。管理者は、このページでアクセラレーションのステータスをフィルターして、自動的に一時停止されたビューを見つけることができます。

## 事前に計算を行うためのユーザー コンテキストを理解する

高速化を有効にしたワークブックの事前計算は、ユーザー 1 人によるユーザー コンテキストで実行されます。このユーザーは次のいずれかです。

- ワークブックの所有者 (ワークブックまたはデータ ソースにユーザー フィルターがない場合、またはデータ ソースにユーザー フィルターはあるが、データ ソースがパブリッシュされている場合)。  
    \- または -
- 前回ワークブックをパブリッシュしたときに、サムネイルの生成のために選択したユーザー (ワークブックにユーザー フィルターがあり、データ ソースがパブリッシュされていない場合)。

## ビューの高速化のコスト

この機能を有効にすると、ビューの高速化のバックグラウンド プロセスによりデータ ソースから必要なデータがフェッチされるため、Tableau Server のバックグラウンドで処理される計算負荷とジョブ数が増加します。この機能を有効にしたワークブックのデータを事前に計算するバックグラウンド ジョブは、次のいずれかが発生した場合に実行されます。

- ワークブックとパブリッシュされたデータ ソースがもう一度パブリッシュされます (これには Web 編集の保存も含まれます)。
- ワークブックで使用する抽出を更新する。

管理者は、多数のワークブックでビューの高速化を有効にしたり、高速化ジョブのスケジュールを頻繁に設定する前に、これらのコストを検討する必要があります。

- ワークブックを頻繁に編集してパブリッシュを繰り返す場合は、パブリッシュするたびに事前計算が行われるため、高速化には不向きです。高速化は、情報を開示するためにパブリッシュするワークブックに使用することをお勧めします。
- ワークブックで複数の抽出を使用している場合は、その更新によってデータの事前計算がトリガーされます。設計上、ビューの高速化ジョブは抽出更新が正常に完了した後に実行されるため、有効なワークブックに対して頻繁に抽出更新を行うと、バックグラウンダー ジョブの負荷が急増する可能性があります。
- ワークブックの事前に計算されたデータは、Hyper にマテリアライズされたビューとして保存されます。