---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e47f2f02ed45c116f62b8d961b2a9b4ce60fdef07f94e385b0757e87e090646f
title: Tableau の AI と Einstein Trust Layer
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/tableau/tableau_gai_einstein_trust_layer.md
canonical_url: https://help.tableau.com/current/tableau/ja-jp/tableau_gai_einstein_trust_layer.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ea763a0c7dd74c4c06660af852129dcb9efd38de10d44fddc72691de8313bbc
description: Details the six Einstein Trust Layer security controls protecting customer data in Tableau Cloud AI features.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau の AI と Einstein Trust Layer

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

生成 AI のメリットとのバランスを取りながら、企業秘密と顧客データを生成 AI に託すことは、現在でも引き続き課題となっています。Einstein Trust Layer は、Salesforce プラットフォームに組み込まれた安全な AI アーキテクチャです。これは、生成 AI ソリューションを探索する際に企業を安全に保つために使用される一連の契約、セキュリティ技術、データおよびプライバシー制御です。

Tableau の AI は Einstein Trust Layer 上に構築されており、そのセキュリティ、ガバナンス、信頼機能のすべてを継承します。

<table style="width: auto;" class="table--stripes">
                    <colgroup><col style="width: 158px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/tableau/ja-jp/Img/trust_layer_zero_data_retention_GAI.png" alt="ゼロ データ保持">
                                </p>
                            </td>
                            <td>
                                <p><b>ゼロデータ保持ポリシー</b>
                                </p>
                                <p>データは、サードパーティの LLM によって保持されません。当社は Open AI および Azure Open AI と提携して、ゼロデータ保持ポリシーを実施しています。</p>
                                <ul>
                                    <li>
                                        <p>LLM モデルのトレーニングや製品の改善にデータが使用されることはありません。</p>
                                    </li>
                                    <li>
                                        <p>Tableau の外部でデータは保持されません。</p>
                                    </li>
                                    <li>
                                        <p>LLM に送信されたデータを人間が見ることはありません。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/tableau/ja-jp/Img/trust_layer_secure_data_retrieval_GAI.png" alt="安全なデータ取得">
                            </td>
                            <td>
                                <p><b>安全なデータ取得によるダイナミック グラウンディング</b>
                                </p>
                                <ul>
                                    <li>
                                        <p>Tableau データの関連情報がプロンプトとマージされ、コンテキストが提供されます。</p>
                                    </li>
                                    <li>
                                        <p>Tableau データを安全に取得して、プロンプトを実行するユーザーのパーミッションに基づいてプロンプトをグラウンディングします。</p>
                                    </li>
                                    <li>
                                        <p>安全なデータ取得では、Tableau データ ソースからグラウンディング データをマージするときに、ユーザー パーミションとフィールドレベルのセキュリティについて、Tableau ロールベースのすべての標準的な制御が保持されます。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/tableau/ja-jp/Img/trust_layer_prompt_defense_GAI.png" alt="迅速な防御">
                            </td>
                            <td>
                                <p><b>迅速な防御</b>
                                </p>
                                <ul>
                                    <li>
                                        <p>システム ポリシーは、ハルシネーションを制限し、LLM から意図しないまたは有害な応答が出力される可能性を減らすのに役立ちます。</p>
                                    </li>
                                    <li>
                                        <p>LLM は、計算を実行して分析応答を生成しません。</p>
                                    </li>
                                    <li>
                                        <p>システム ポリシーは、生成 AI 機能やユース ケースによって異なる場合があります。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/tableau/ja-jp/Img/trust_layer_data_masking_GAI.png" alt="データ マスキング">
                            </td>
                            <td>
                                <p><b>パターンベースのデータ マスキング</b>
                                </p>
                                <ul>
                                    <li>
                                        <p>プロンプトを LLM に送信する前に、機密データが検出されてマスキングされます。</p>
                                    </li>
                                    <li>
                                        <p>データ マスキングは複数の地域と言語をサポートします。</p>
                                    </li>
                                </ul>
                                <p>データ マスキングの詳細については、Salesforce ヘルプの<a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_lang_region.htm&amp;type=5" target="_blank">「Einstein Trust Layer の地域言語サポート」</a>および<a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_mask_select.htm&amp;type=5" target="_blank">「マスクするデータの選択」</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/tableau/ja-jp/Img/trust_layer_toxicity_GAI.png" alt="有毒性スコアリング">
                            </td>
                            <td>
                                <p><b>有毒性スコアリング</b>
                                </p>
                                <ul>
                                    <li>
                                        <p>Einstein Trust Layer はコンテンツの有毒性をスコアリングします。</p>
                                    </li>
                                    <li>
                                        <p>有毒性スコアは、監査証跡の一部としてログに記録されて Data Cloud に保存されます。</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/tableau/ja-jp/Img/trust_layer_auditing_GAI.png" alt="監査">
                            </td>
                            <td><b>監査</b>
                                <p>Tableau+ のみで利用可能</p>
                                <ul>
                                    <li>
                                        <p>プロンプト、応答、信頼シグナルはログに記録され、Data Cloud に保存されます。</p>
                                    </li>
                                    <li>
                                        <p>フィードバックはプロンプト テンプレートの改善に使用できます。</p>
                                    </li>
                                    <li>
                                        <p>分析用に事前に構築されたレポートとダッシュボードを提供します。</p>
                                    </li>
                                </ul>
                                <p>監査証跡の詳細については、Salesforce ヘルプの<a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_フィードバック.htm&amp;type=5" target="_blank">「Einstein 監査とフィードバック データ」</a>を参照してください。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>