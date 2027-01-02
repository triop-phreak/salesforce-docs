---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3acbcbade8ada41c6bde5cd7572ad702417810ae1e9ac4a86da9fd230178b6ac
title: Tableau Agent を使用して Tableau Prep フローを構築する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/prep/prep_einstein.md
canonical_url: https://help.tableau.com/current/prep/ja-jp/prep_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4b007637373559a83e15057dc436d7b61aa2cfe6e011842ad655800b9a464b7
description: Build Tableau Prep flows using Tableau Agent generative AI.
---
[メイン コンテンツに進む](#main-content)

# Tableau Agent を使用して Tableau Prep フローを構築する

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

_Tableau Prep Builder、Tableau Cloud バージョン 2025.2 以降の Tableau Prep Web 作成、および Tableau Server バージョン 2025.3 以降でサポートされています。_

Tableau Prep の Tableau Agent は、データのクリーニングと変換を支援する生成 AI 機能です。以前のリリースでは、フローを構築する際に、Tableau Agent を使用して計算フィールドを作成することができました。バージョン 2025.2 以降は、Tableau Agent を使用して、計算フィールドの作成だけでなく、データのクリーニングとフローの構築ができます。この機能は、Tableau Prep Builder、Tableau Cloud の Tableau Prep Web 作成、および Tableau Server (バージョン 2025.3 以降) で利用できます。

Tableau Agent を使用するには、「フライトの詳細フィールドをフライト、日付、クラス、価格の個別のフィールドに分割する」や「オーダー日フィールドの値を月に変更する」などの自然言語を使用して、実行したいことを記述します。Tableau Agent は、タスクの実行方法に関するサマリーと、フローに適用できる一連のステップの提案を返し、必要に応じて計算を作成します。

![フロー内のデータをクリーニングする計画を表示している、Tableau Prep の Taleau Agent。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_plan_superstore.png)

最終的な判断を行うのは人間です。ユーザーは、推奨ステップを確認し、各ステップを個別に適用することも、計画内のすべてのステップを適用することもできます。Tableau Agent がステップを実行し、フローを構築して \[変更内容\] ペインに変更を追加します。計算を編集したり、\[元に戻す\] や \[やり直し\] を使用したりするなど、Tableau Agent が行った変更を手動で操作できるため、常にフローを制御できます。

![適用されたステップと変更内容を表示している Tableau Prep の Tableau Agent。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_plan_superstore_applied.png)

Tableau Agent は、計算フィールドの作成などの単一のアクション、または複数のステップを必要とする複雑なアクションを実行できます。Tableau Agent は、タスクを完了するために必要なアクションに応じて、確認して適用できる単一のアクションを表示するか、より複雑なアクションと複数のステップが必要な場合は計画を返します。Tableau Agent は最大 10 のステップを提供します。アクションを完了させるために 10 を超えるステップが必要な場合は、複数の質問に分けてリクエストしてください。

Tableau Agent は英語 (en\_US) とその他の言語の一部をサポートします。Tableau Cloud または Tableau Server (バージョン 2025.3 以降) で Tableau Agent を使用する場合、生成 AI の応答で使用される言語は、\[マイ アカウント設定\] の \[言語\] 設定に基づいています。\[マイ アカウント設定\] の設定が \[未指定\] に設定されている場合は、代わりにブラウザーの言語設定が使用されます。

Tableau Desktop および Tableau Prep Builder で Tableau Agent を使用する場合、生成 AI の応答で使用される言語は、\[ヘルプ\] > \[言語を選択\] メニューで選択した言語に基づいています。サポートしている言語の詳細については、[「Tableau の AI がサポートする言語とロケール」](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_einstein_trust.htm#supported_language)を参照してください。

## Tableau Agent と Tableau Trust

Tableau Cloud の Tableau Agent は [Einstein Trust Layer](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_einstein_trust_layer.htm) 上に構築されており、そのセキュリティ、ガバナンス、信頼のすべての機能を継承しています。Tableau Agent を操作する際、大規模言語モデル (LLM) に送信されるお客様のデータと会話は LLM に保存されず、モデルのトレーニングにお客様のデータが使用されることはありません。Tableau Prep でリクエストすると、Tableau が作成したプロンプト テンプレートにリクエストが送信されます。プロンプト テンプレートからはタスクを完了するための計画または一連のステップを作成するよう LLM にリクエストが送信されます。これにより、ユーザーは Tableau Agent が返す推奨ステップをフローに適用する前に確認できます。

Tableau Agent は、フローが接続されているデータ ソースでのみ機能します。Tableau Prep の場合は、フロー内のすべてのデータではなく、選択したステップのテーブル データのみがプロンプトと LLM に送信されます。

Tableau Agent は他の Tableau データ ソースを認識しないため、関連するコンテンツを提案したり、データの系列に関する質問や一般知識に関する質問に答えたりすることはできません。行レベルおよび列レベルのセキュリティに関するユーザー定義のポリシーが尊重されます。ユーザーが Tableau Agent を使用してアクセスできるデータは、行レベルまたは列レベルで設定されているセキュリティ ポリシーに従います。

Tableau Agent は、初めて開いたとき、コンテキストを理解するためにデータをインデックス化します。これにより、Tableau Agent は、質問とデータ ソースに基づいて関連する結果を返すことができます。インデックスが作成される情報には、列名とデータ型、およびフロー ステップで参照されるテーブルの 5 つのサンプル行が含まれます。

Einstein Trust Layer を使用すると、個人識別情報 (PII) を LLM に送信する前に、パターンベースのデータ マスキングを使用して秘匿できます。機械学習とパターン マッチングの技術を使用して、リクエスト内の PII は汎用的なトークンに置き換えられ、その後、回答でマスキングが解除されて元の値に戻されます。データ マスキングの設定方法の詳細については、Salesforce ヘルプの「[マスキングするデータを選択する](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5)」を参照してください。追加の保護レイヤーとして、Einstein Trust Layer は、リクエストと回答が LLM によって処理された後、LLM がプロンプトと回答の両方を記憶しないことを保証します。

Tableau Server (バージョン 2025.3 以降) で Tableau Agent を使用している場合、Einstein Trust Layer は使用されません。代わりに、大規模言語モデル プロバイダーに直接接続されます。詳細については、「[Tableau の AI と信頼](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_einstein_trust.htm)」を参照してください。

## Tableau Agent の課金に関する考慮事項

**注**: 2025 年 10 月以降、Tableau の AI では、AI の使用時に Einstein Request クレジットが消費されなくなります。Data 360 サービスなどの他のサービスでは、引き続き他のタイプのクレジットが消費される可能性があります。Data 360 クレジットには、データ サービス クレジットと Flex クレジットが含まれています。消費されるクレジットの種別と数は、Salesforce 組織で選択したクレジットモデルによって異なります。詳細については、Salesforce ヘルプセンターの[「Einstein Request & Flex Credit Rate Card の更新に関する FAQ」](https://help.salesforce.com/s/articleView?id=005197697&type=1)および[「監査とフィードバックに関する請求の考慮事項」](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5)を参照してください。

Tableau Cloud に接続して生成 AI 機能を使用するときに、Tableau の AI 設定の一部として Einstein のデータ収集と保存 (監査証跡とも呼ばれる) 機能を使用すると、Data 360 クレジットが消費される可能性があります。詳細については、[「Tableau の AI の使用量」](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_usage.htm)を参照してください。

事前に構築されたダッシュボードと Digital Wallet を使用して Salesforce 組織でのクレジット消費量を表示したり、Tableau から Data 360 のデータに接続し、Digital Wallet テーブルのデータを使用して Viz を作成したりできます。詳細については、「[クレジットの消費量を表示する](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_usage_view.htm)」を参照してください。

## Tableau Prep でサポートされる Tableau Agent のアクション

Tableau Agent はまだ Tableau Prep のすべての機能にアクセスできるわけではありませんが、フローを操作してこれらのアクションを手動で実行することは可能です。たとえば、Tableau Agent は現在、フローを直線的に構築することしかできません。フローを分岐する必要がある場合は、手動で行う必要があります。

以下は、Tableau Agent が現在サポートできる変換アクションのリストです。Tableau Agent の制限事項については、このトピックで後述する「[Tableau Prep の Tableau Agent に関する制限事項](#Tableau)」を参照してください。

<table style="width: 100%;" class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>変換アクション</th>
                            <th>Tableau Agent でサポートされるアクション</th>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/prep/ja-jp/prep_explore.htm" class="xref">データの調査</a>
                                </p>
                            </td>
                            <td>
                                <ul>
                                    <li>
                                        <p>データのフィルター</p>
                                        <ul>
                                            <li>
                                                <p>フィルター計算の作成 (フロー計画の一部として)</p>
                                            </li>
                                            <li>
                                                <p>NULL 値の削除</p>
                                            </li>
                                            <li>
                                                <p>日付時刻範囲で値をフィルター</p>
                                            </li>
                                            <li>
                                                <p>相対日付フィルターで値をフィルター</p>
                                            </li>
                                        </ul>
                                    </li>
                                    <li>
                                        <p>フィールドの削除</p>
                                    </li>
                                    <li>
                                        <p>データ型の変更</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/prep/ja-jp/prep_clean.htm" class="xref">データのクリーニングと加工</a>
                            </td>
                            <td>
                                <ul>
                                    <li>
                                        <p>クイック クリーニング操作</p>
                                        <ul>
                                            <li>
                                                <p>大文字にする</p>
                                            </li>
                                            <li>
                                                <p>小文字にする</p>
                                            </li>
                                            <li>
                                                <p>タイトルケースにする</p>
                                            </li>
                                            <li>
                                                <p>すべてのスペースの削除</p>
                                            </li>
                                            <li>
                                                <p>余分なスペースの削除</p>
                                            </li>
                                            <li>
                                                <p>文字の削除</p>
                                            </li>
                                            <li>
                                                <p>数値の削除</p>
                                            </li>
                                            <li>
                                                <p>句読点をすべて削除</p>
                                            </li>
                                            <li>
                                                <p>スペースのトリミング</p>
                                            </li>
                                        </ul>
                                    </li>
                                    <li>
                                        <p>計算の作成 (個別にまたはフロー計画の一部として)</p>
                                    </li>
                                    <li>
                                        <p>フィールド名の変更</p>
                                    </li>
                                    <li>
                                        <p>データ形式の変換</p>
                                    </li>
                                    <li>
                                        <p>値の分割</p>
                                    </li>
                                    <li>
                                        <p>重複行の特定</p>
                                    </li>
                                    <li>
                                        <p>シーケンシャル データのギャップを埋める</p>
                                        <ul>
                                            <li>
                                                <p><span class="uicontrol">新しい行</span>ステップを作成して、欠落している行を生成し、構成オプションを設定する</p>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/prep/ja-jp/prep_pivot.htm" class="xref">データのピボット処理</a>
                            </td>
                            <td>
                                <ul>
                                    <li>
                                        <p>列から行へピボット</p>
                                    </li>
                                    <li>
                                        <p>行を列にピボット</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/prep/ja-jp/prep_combine.htm" class="xref">データの集計、結合またはユニオン</a>
                            </td>
                            <td>
                                <ul>
                                    <li>
                                        <p>集計ステップの作成</p>
                                    </li>
                                    <li>
                                        <p>集計ステップの一部としての値の集計とグループ化</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Tableau Agent を使い始める

Tableau Agent は、Tableau Cloud サイトや Tableau Server サイト (バージョン 2025.3 以降) の Web 作成環境の新しい会話ペインから利用できます。または、Tableau Prep で Tableau Agent を有効にできる Tableau Cloud サイトまたは Tableau Server サイトにサインインしている場合は、Tableau Prep Builder で利用できます。

Tableau Agent にアクセスするには、以下の手順を実行します。

- **Tableau Cloud**: Tableau Cloud サイトにサインインします。サイトでは Tableau+ が利用可能で、かつ Tableau Prep で Tableau Agent を使用するために Einstein 生成 AI が設定された Salesforce 組織に接続されている必要があります。また、Tableau Agent にアクセスするためのパーミッションも必要です。詳細については、「[サイトで Tableau の AI を有効にする](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm)」を参照してください。
    
    - Tableau+ をお持ちでない方が Tableau Agentを試してみたい場合は、Tableau Agent 機能が含まれるようになった Tableau Cloud の無料トライアルに[サインアップ](https://www.tableau.com/ja-jp/products/trial)してください。
- **Tableau Server** (バージョン 2025.3 以降): Tableau の AI が Tableau Prep 向けに構成され、有効になっている Tableau Server サイトにサインインします。詳細については、「[Tableau Server サイトで AI を有効にする](https://help.tableau.com/current/server/ja-jp/sites_gai_server.htm)」を参照してください。
    
    **注**: バージョン 2026.3 以降、Tableau Server がカスタム ゲートウェイ経由で LLM プロバイダーに接続して、OAuth 認証を使用している場合は、まず Tableau Agent が有効になっている Web 上の Tableau ワークブックを開き、Tableau Agent を起動して、プロンプトに従って LLM ゲートウェイにサインインする必要があります。その後、Tableau Prep に戻って Tableau Agent を使用できます。
- **Tableau Prep Builder**: Tableau+ が利用可能な Tableau Cloud サイトまたは Tableau Server サイトのいずれかにサインインします。Tableau Prep では、Tableau の AI も有効にする必要があります。

Tableau Agent では、データ ソースへの接続、追加のデータの取り込み、サンプリングの最適化、入力ステップの作成はできません。まず、データに接続して、操作するテーブルをフロー キャンバスに移動します。

### Tableau Prep で Tableau Agent を無料で試す

_Tableau Prep Builder および Tableau Cloud バージョン 2026.3.1 以降の Tableau Prep Web 作成でサポートされています。_

Tableau+ を持っていなくても、既存の Tableau Cloud サイトがあれば、Tableau Prep で Tableau Agent を無料で試すことができます。\[AI を試す\] は 60 日間の無料トライアル版で、このトピックで説明されている、トライアル版以外のユーザーが利用できる機能と同じすべての機能を使用して、Tableau Cloud でフローの構築やデータの変換を試すことができます。

既定では、Tableau Prep の Tableau Agent は、サイト上のすべてのユーザーが利用できます。Tableau Prep の Tableau Agent をテストできるユーザーを限定したい場合は、特定のユーザー グループにアクセス権を制限します。

トライアル版以外では、Tableau Prep の Tableau Agent には Tableau+ ライセンス エディションが必要です。トライアル期間の終了後、Tableau+ ライセンス エディションを購入して引き続きアクセスできるようにするには、営業担当者にお問い合わせください。

\[AI を試す\] は、既存の Tableau サイトで Tableau Prep の Tableau Agent をテストする唯一の方法です。\[AI を試す\] では、Web 作成の Tableau Agent または Tableau ダッシュボードの Tableau Agent など、Tableau の他の AI 機能にはアクセスできません。Tableau のこれらの AI 機能をテストする唯一の方法は、新しい Tableau Cloud サイトのトライアル版を使用することです。詳細については、「[Tableau Cloud の新しいサイトのトライアルで Tableau の AI を有効にする](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm#GenAI_trial)」を参照してください。

Tableau Prep の \[AI を試す\] を有効にする方法については、「[既存のサイトで Tableau Agent を試す](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm#try-tableau-agent--on-an-existing-site)」を参照してください。

![無料トライアル版の残り時間を示すバナーと Tableau Agent が表示された Tableau Prep のフロー](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_tab_agent_try_AI.png)

### Tableau Agent の起動

Tableau Agent は、Tableau Prep Builder のツールバー、Tableau Cloud または Tableau Server (バージョン 2025.3 以降) の Tableau Prep Web 作成、または計算ダイアログから起動できます。計算ダイアログ Tableau Agent を起動する方法については、このトピックの「[Tableau Agent で計算フィールドを作成する](#Create)」を参照してください。

1. フロー ペインで、\[アラート\] の横にあるツールバーから Tableau Agent アイコンを選択します。
    
    **注**: アイコンが表示されない場合は、Tableau Cloud サイト (サーバー > Tableau Prep Builder にサインイン) または Tableau Server サイトににサインインしていること、および Tableau の AI が有効になっていることを確認してください。Tableau Cloud を利用するには Tableau+ が必要であり、Tableau Agent を使用するためのパーミッションも必要です。
    
    ![Tableau Agent アイコンが表示されている Tableau Prep の \[フロー\] ペイン。](Img/prep_en_tab_agent_icon.png)
2. ペインが開いたら、\[同意する\] を選択して免責事項に同意し、開始します。ボタンを表示するには、下にスクロールしなければならない場合もあります。
    
    ![Tableau Agent ペインが表示されている Tableau Prep のフロー ページ。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_tab_agent_launch.png)

### Tableau Agent でのデータのクリーニングと準備

_このセクションの例では、[Preppin Data](https://www.preppindata.com/challenges) のチャレンジからのデータを使用します。_

Tableau Agent は自由回答形式のチャットボットではありません。データ セット内でのみ機能し、フロー内のデータのクリーニングと変換に関する一連の特定のアクションを実行します。たとえば、Tableau Agent はフィールドの分割、ピボット処理、データの集計の支援はできますが、「このフローについて教えてください」や「オーダー テーブルについて教えてください」といった自由回答形式の質問には答えられません。

**注**: 現在、Tableau Agent は、フローの実行、実行スケジュールの設定、出力ステップの作成や、結合、ユニオン、スクリプト、予測ステップなどの特定のタイプのステップの支援はできません。詳細については、「[Tableau Prep の Tableau Agent に関する制限事項](#Tableau)」を参照してください。

1. \[フロー\] ペインで、Tableau Agent でクリーニング アクションを適用するステップを選択します。入力、クリーニング、またはその他のサポートされているステップ タイプを選択します。
    
    現在、Tableau Agent はステップごとに動作するため、まずアクションを実行するステップを選択する必要があります。別のステップに存在するテーブルに対してクリーニング操作を実行する場合は、この操作を 1 ステップずつ実行する必要があります。
2. \[Tableau Agent\] ペインに、Tableau Agent による支援が必要なアクションを入力します。
    
    ![Tableau Agent ペインが開き、リクエストされたアクションが表示されている Tableau Prep フロー。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_agent_request.png)
    
    > [!TIP]
    > 
    > **ヒント**: Tableau Agent から最良の結果を得るには、リクエストを具体的に整理し、Tableau Agent がコンテキストを理解できるようにできるだけ詳しく説明してください。この例では、フィールド値に 2 つの異なる区切り文字が使用されています。次の情報「**フライトの詳細フィールドを分割して、日付、便名、出発地、目的地、クラス、価格を別々のフィールドにすることはできますか? \[フライトの詳細\] フィールドには、「出発地」と「目的地」のデータがダッシュを使って表示されます。たとえば、「Tokyo-New York」のようになります。」をリクエストに含めることにより、**Tableau Agent はリクエストをよく理解して、正しいアクションを提案することができます。
3. リクエストの準備ができたら、テキスト ボックス内の矢印をクリックして、Tableau Agent に渡します。Tableau Agent は、選択したステップのデータをインデックス化し、データに照らしてリクエストを評価します。次に、リクエストはプロンプト テンプレートを介して LLM に渡されて処理され、LLM から計画が返されます。
4. 各ステップを展開して、計画のステップを確認します。
    
    ![Tableau Prep フローに表示されているTableau Agent ペインに、フィールドを分割する計画が返されます。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_agent_plan.png)
5. \[適用\] をクリックして各ステップを個別に適用します。または、\[すべて適用\] をクリックして、Tableau Agent が計画のすべてのステップを適用するようにします。
    
    ![Tableau Agent ペインが開き、適用されたすべての計画ステップが表示されている Tableau Prep フロー。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_agent_plan_apply_all.png)
6. Tableau Agent が期待通りに動作したことを確認するため、出力を評価します。正常に完了した各ステップの横に緑色のチェックマークが表示されます。\[変更内容\] ペインにリストされている変更を評価および変更したり、\[フロー\] ペインのステップに追加した説明を更新したりできます。
7. 引き続き Tableau Agent にデータのクリーニングのサポートを求めて、出力ステップを追加してフローを完了させます。
    
    ![Tableau Agent が開き、リクエストとアクションの回答が表示されている Tableau Prep フロー。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_agent_plan_next_request.png)

## Tableau Agent で計算フィールドを作成する

_Tableau Cloud の Tableau Prep Web 作成、Tableau Prep Builder バージョン 2025.3 以降、Tableau Prep Builder バージョン 2025.2 以降でサポートされています。_

Tableau Agent を使用すると、計算フィールドの作成がこれまで以上に簡単になります。計算ダイアログから Tableau Agent を起動して計算を記述するだけで、Tableau Agent が数式を作成し、1 回のクリックで強力な計算フィールドを Prep フローに追加できるようになります。以前は、計算フィールドの数式を作成するには、オブジェクトとフィールド、使用可能な関数、データ型や数式タイプなどに基づくさまざまな制限を理解する必要がありました。

Tableau Agent を使用すると、カスタム関数の作成作業を大幅に簡素化できます。技術的な知識を持つユーザーも持たないユーザーも、平易な言語を使用して簡単に計算を作成できるようになりました。自然言語での説明から行レベルと集計数式フィールドの両方を迅速かつ効率的に作成できるため、データの準備を行い、分析のためのデータの結合、整形、クリーンアップをより簡単に、より迅速に行うことができます。

## 計算フィールドの作成

**注**: 2025.2 以降、Tableau Agent に計算のサポートを求めると、計算ダイアログで直接質問するのではなく、会話ペインが開き、そこから質問できるようになりました。

1. \[フロー\] ペインでクリーニング ステップをクリックします。
2. \[プロファイル\] ペインのツールバーで \[計算フィールドの作成\] をクリックするか、プロファイル カードまたはデータ グリッドで \[その他のオプション\]![](/tableau/current/ja-jp/prep/ja-jp/Img/prep_moreoptions_icon.png) メニューをクリックし、\[計算フィールドの作成\]、\[カスタム計算\] の順に選択します。
    
    ![Tableau Prep 計算ダイアログに \[Tableau Agent で作成\] ボタンが表示されています。](Img/prep_en_calc_agent_256.png)
3. \[Tableau Agent で作成\] をクリックします。計算ダイアログが閉じ、Tableau Agent ペインが開きます。
4. 会話ペインで、\[同意する\] を選択して免責事項に同意し、開始します。
    
    ![Tableau Agent ペインとウェルカム メッセージが表示されている Tableau Prep フロー ページ。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_agent_calc_pane_welcome.png)
5. 計算ダイアログから Tableau Agent を開いたため、すでにデータが入力されています。Tableau Agent のテキスト ボックスに必要な計算を記述します。より良い結果を得るために、できるだけ詳しく説明してください。
    
    ![Tableau Agent のテキスト ボックスに計算のリクエストが入力されていることを示す Tableau Prep フロー。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_agent_calc_dialog_request.png)
6. リクエストの準備ができたら、テキスト ボックス内の矢印をクリックして、Tableau Agent に渡します。
    
    ![計算のリクエストに対する Tableau Agent からの回答を表示している Tableau Prep フロー。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_agent_calc_dialog_response.png)
    
    **注**: Tableau Agent から有効な計算が得られない場合は、フィードバックを提出できます。
7. 出力を評価して、希望するものであることを確認します。\[編集\] をクリックして計算ダイアログを開き、計算を手動でカスタマイズして適用するか、\[適用\] をクリックして Tableau Agent が計算をフローに追加します。
    
    ![Taleau Agent が新しい計算フィールドを適用している Tableau Prep フロー。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_agent_calc_dialog_applied.png)

### 計算例

**注**: Tableau Agent は、\[Tableau Agent\] ペインに候補の計算を表示し、確認して適用できるようにすることもあれば、概要説明のみを表示して適用可能にし、後で \[変更内容\] ペインで確認および編集できるようにすることもあります。

#### 計算例 1:

プロンプト:_オーダー日フィールドでオーダー月の名前を見つける計算を記述してください。_

![オーダー日フィールドから月名を抽出するための計算の候補を表示している Tableau Agent ペイン。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_agent_calc_ex1.png)

![Tableau Agent から返された計算を表示している計算ダイアログ。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_agent_calc_dialog_result_ex1.png)

![](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_calc_month.png)

#### 計算例 2:

プロンプト:_数量フィールドの値を最大値 10 に制限する計算を記述してください。_

![\[数量\] フィールドの値を 最大 10 に制限する計算の候補を表示している Tableau Agent。](Img/prep_en_agent_calc_ex2.png)

この例では、しきい値を超える値を保持するように計算を精緻化するため、さらにプロンプトが追加されています。

プロンプト:_数量が 10 を超える場合は、「しきい値を超えています」というテキストに置き換え、元の値を保持してください。_

![計算結果を精微化するプロンプトの反復を表示している Tableau Agent。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_agent_calc_ex3.png)

![数量制限を精微化する計算が適用された Tableau Agent からの回答。](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_agent_calc_result_ex3.png)

## 最適な結果を得るためのヒント

Tableau Agent は、ユーザーの意図とデータを理解するために最善を尽くします。しかし、まだ学習中です。次のヒントを活用して、Tableau Agent を最大限に活用し、優れた結果を引き出してください。

<table style="width: 100%;" class="table--plain">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>ヒント</th>
                            <th>問題</th>
                            <th>操作内容</th>
                        </tr>
                        <tr>
                            <td><b>意図を明確にする</b>
                            </td>
                            <td>Tableau Agent はユーザーの意図を推測するために最善を尽くしますが、必ずしも正しく推測できるとは限りません。</td>
                            <td>Tableau Agent にフィールドを分割してもらいたい場合は、どのフィールドを作成するかを指示します。あるいは、Tableau Agent で計算を作成したい場合は、「...する計算を作成」というフレーズでリクエストしてみてください。</td>
                        </tr>
                        <tr>
                            <td><b>関連のないフィールドを非表示にする</b>
                            </td>
                            <td>データ セット内の類似した名前のフィールドは、Tableau Agent にとって混乱を招く可能性があります。</td>
                            <td>必要のないフィールドを非表示にすると、Tableau Agent はそれらの非表示フィールドを使用しません。</td>
                        </tr>
                        <tr>
                            <td><b>同義語に注意する</b>
                            </td>
                            <td>Tableau Agent は一般的な同義語をうまく理解します。たとえば、「映画」というフィールドには「タイトル」や「上映」が使われることもあり得ると理解します。ただし、会社固有の用語や略語が使用されていると理解できません。</td>
                            <td>関心のある特定のフィールドを参照して、Tableau Agent の精度を高めます。</td>
                        </tr>
                        <tr>
                            <td><b>具体的な言葉を使ってリクエストする</b>
                            </td>
                            <td>Tableau Agent はデータ ソースをスキャンしてフィールド名とフィールド内のデータを検索できますが、人間のようにデータを実際に理解することはできません。</td>
                            <td>リクエストを詳細に記述することで、Tableau Agent から適切な回答を得ることができます。</td>
                        </tr>
                        <tr>
                            <td><b>複雑なタスクを分解する</b>
                            </td>
                            <td>Tableau Agent はステップごとの計画を作成することはできますが、1 つの大きな計画で複数の複雑なタスクを完了させるのは難しい場合があります。</td>
                            <td>
                                <p>タスクをいくつかの部分に分割して繰り返します。例:</p>
                                <ul>
                                    <li>
                                        <p>&lt;タスク 1&gt;「フライト フィールドを「フライト」、「日付」、「価格」、「目的地」に分割します」。</p>
                                    </li>
                                    <li>
                                        <p>&lt;タスク 2&gt;「「価格」のデータ型を 10 進数に変更し、「日付フィールド」を日付と時刻に変更します」。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><b>データに関する質問だけを尋ねる</b>
                            </td>
                            <td>Tableau Agent は汎用チャットボットではありません。「データをどのようにクリーニングすればよいですか?」などのアドバイスを求める質問や、「ペットとして最適な猫の品種は何ですか?」などの一般的な質問には答えられません。</td>
                            <td>質問する際は、データに対して特定のクリーニング操作を実行すること、およびその結果を反復することに的を絞ってください。</td>
                        </tr>
                    </tbody>
                </table>

## Tableau Agent の改善に協力する

Tableau Agent はまだ学習を続けている最中です。たとえば、Tableau Agent が作成した計算の中には、期待通りに記述されていないものもあります。このような場合、計算のどこが間違っているかについてのフィードバックをお寄せいただくと、Target Agent が継続的に改善し、より正確な計算を構築することができます。

![](/tableau/current/ja-jp/prep/ja-jp/Img/prep_en_calc_feedback.png)

## Tableau Prep の Tableau Agent に関する制限事項

Tableau は人間のアナリスト向けに強力なツールを提供していますが、Tableau Agent も例外ではありません。Tableau の AI はアナリストやデータの探索者に取って代わるものではなく、作業を支援するために存在します。このプロセスへのあなたの参加は非常に重要です。

### 分析のタイプ

Tableau Agent は、「このフローは何をするためのものですか?」や「この計算について説明できますか?」などのアドバイスを求める質問や、「このエラーを修正する方法を教えてください」などのフローのトラブルシューティングにはまだ対応できません。代わりに、「トランザクション コードから銀行コードを抽出する」や「銀行あたりの取引を月ごとに合計する」など、特定のクリーニング タスクの実行の支援を依頼してください。

### サポートしていない機能

現在、Tableau Agent は、ユーザーが必要とする一般的なクリーニング操作の多くをサポートしています。しかし、このサービスはまだ開始されたばかりです。まだサポートされていない操作のいくつかを以下に示します。ただし、フローの操作はいつでも可能で、以下のタスクは手動で実行できます。

- データ ソースを選択するか、入力ユニオンなどのデータをフローに追加する
- 結合やユニオンなどのデータ モデリングを実行する
- 予測、スクリプト、出力ステップなどの一部のステップ タイプをサポートする
- フロー内の 1 つ以上のステップを分析する必要がある回答を提供する
- フローを分岐する。現在、Tableau Agent では線形ステップのみを作成可能。
- フローを最適化する (データのサンプリングやパフォーマンスの支援)
- 一部の機能 (パラメーター、推奨事項、ワイルドカード検索を使用したピボットなど) をサポートする
- フローを実行するか、スケジュールを設定する
- すべての言語に対応する。Tableau Agent は英語 (en\_US) とその他の言語の一部をサポートします。データ ソースのフィールド名と値がユーザーの言語設定と同じ言語でない場合、またはエージェントと対話する言語と同じでない場合は、リクエストで正確なフィールド名と値を使用します。Tableau Agent が現在サポートしている言語の詳細については、[「Tableau の AI がサポートする言語とロケール」](https://help.tableau.com/current/tableau/ja-jp/tableau_gai_einstein_trust.htm#supported_language)を参照してください。