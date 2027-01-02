---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86e3020a539448723accf1e10e80cccb7cda3f1b5da02977da37a32772702f29
title: キューブ データ ソース
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/cubes.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/cubes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a01d5a24cfdfb9968a2abfef95b74a8ac0285893380d48bf47906fb9963bfd5b
description: Understand cube (OLAP) data sources and which Tableau features differ when using them.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# キューブ データ ソース

キューブ データ ソース (多次元 OLAP データ ソースとも呼ばれる) には、Tableau で作業する際、リレーショナル データ ソースと差別化される特定の特長があります。このトピックではそれらの違いについて説明し、キューブ データ ソースへの接続時に使用できない一部の Tableau 機能を特定します。多くの場合、これらの機能をキューブ データ ソースで使用できないことを補完するための代替アプローチがありますが、キューブ データ ソースのソースとして使用されたリレーショナル データベースに直接接続するというオプションもあります。このオプションを使用できるかどうかについては、データベース管理者に確認してください。

**注**:Tableau Desktop では、Windows のみでキューブ データ ソースをサポートしています (Mac ではサポートされません)。

## キューブ データ ソースとは

キューブ データ ソースは、階層や集計がキューブの設計者によって事前に作成されたデータ ソースです。

キューブは非常に強力で、情報を迅速に返します。多くの場合、リレーショナル データ ソースよりもはるかに早くなります。ただし、キューブの速度に理由は、集計や階層が事前に構築されているためです。キューブが再構築されるまで、これらの定義は静的なままとなります。尋ねる必要がある質問のタイプが、元のデザイナーによって予測されたものではない場合や、キューブが作成された後に変更された場合、キューブ データ ソースはリレーショナル データ ベースほど柔軟ではありません。

Tableau でサポートされるキューブ データ ソース:

- Oracle Essbase
- Teradata OLAP
- Microsoft Analysis Services (MSAS)
- SAP NetWeaver Business Warehouse
- Microsoft PowerPivot

## MDX 式を使用して計算メンバーを作成する

キューブ データ ソースで作業する場合は、Tableau の式を使用する代わりに MDX 式を使用して計算されたメンバーを作成することができます。MDX (Multidimensional Expressions:多次元式) は、OLAP データベースのクエリ言語です。MDX で計算されたメンバーを使用すると、メジャーとディメンションの両方が存在するさらに複雑な計算や参照を作成できます。計算されたメンバーは、計算されたメジャー (計算フィールドと同様のデータ ソース内の新しいフィールド) または計算されたディメンション メンバー (既存の階層内の新しいメンバー) です。詳細については、[計算されたメンバーの作成方法](https://help.tableau.com/current/pro/desktop/ja-jp/calculations_calculatedfields_calculatedmember.htm)を参照してください。

## キューブ データ ソースの使用時に影響を受ける Tableau の機能

キューブ データ ソースを使用する場合、すべての Tableau 機能がリレーショナル データ ソースと同じように動作するわけではありません。また、中には使用できない機能もあります。次の表は、相違点の詳細を示しています。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>機能</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>キューブ データ ソースの状態</b>
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">アクション</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Microsoft Analysis Services 接続を使用する場合、キューブで定義されるドリル ダウン アクションは Tableau で使用できません。<p>キューブ データ ソースは、リレーショナル キューブ データ ソースまたは他のキューブ データ ソースのアクションを受け入れません。</p><p>たとえば、MySQL データ ソースを使用するビュー、キューブ データ ソース A を使用する 2 つ目のビュー、キューブ データ ソース B を使用する 3 つ目のビューを含むワークブックがあるとします。MySQL データ ソースを使用するビュー内のアクションは、キューブ データ ソースを使用するビューに影響を与えることはなく、キューブ データ ソースのビュー内のアクションも他のビューに影響を与えることはありません。ただし、キューブ データ ソースを使用するビュー内のアクションは、MySQL データ ソースを使用するビューに影響を与える可能性があります。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">高度な分析機能</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">詳細レベルの式、傾向線、予測、およびクラスタリングは、キューブ データ ソースではサポートされません。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">集計計算関数</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">キューブ データ ソースは事前集計されているため、<code>SUM()</code>、<code>AVG()</code>、<code>CNT()</code> などの集計機能をサポートしていません。<p>Tableau のキューブからのセル レベルの結果で集計操作を実行するために、表計算を使用することもできます。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">別名</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">キューブ データベースの別名はキューブの設計者によって作成され、Tableau で [データ] メニューからデータ ソース、<span class="uicontrol">[別名ファイル]</span> の順で選択することで有効化されます。お使いのデータベースで利用可能な別名があるかどうかを確認するには、データベース管理者にご相談ください。別名は、Microsoft Analysis Services データベースではサポートされていません。<p>既定では、すべてのディメンションの全メンバーの別名は、最初に元のメンバー名として定義されます。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ビン</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">キューブ データ ソースの場合、メジャーで <span class="uicontrol">[ビンの作成]</span> コマンドはメジャーでは使用できません。<p>ただし、キューブ セルの結果を取り込んでそこからビンを作成する簡単な計算を記述できます。例は次のとおりです。</p><p><code>str((INT([Internet Sales Amount]/1000)) * 1000)</code></p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">キューブ KPI データ型</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Microsoft Analysis Services への接続時、キューブ内に定義されたすべての KPI 計算は使用できません。<p>ただし、独自の KPI 計算を Tableau 内で記述できます。また、Tableau パラメーターを使用して非常に柔軟な "What-if" の KPI 分析を作成することもできます。詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/kpi.htm" class="xref">キー プログレス インジケーターの視覚化</a>を参照してください。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">キューブの Lag 関数</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">キューブ データ ソースの場合、Tableau 計算エディターのキューブの lag 関数を使用できません。代わりに、Tableau の表計算を使用して、特定の割合と合計を計算できます。詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/calculations_tablecalculations.htm" class="xref">表計算での値の変換</a>を参照してください。<p>または、計算されたメンバーを使って、Tableau で直接 MDX Lag 関数を使用できます。例は次のとおりです。</p><p><code>Avg
( { [Date].[Calendar].CurrentMember.Lag(4) : [Date].[Calendar].CurrentMember }
, [Measures].[Internet Sales Amount]
)
</code></p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">カスタム多次元セッション式 (MDX) ステートメント</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">キューブに接続する場合、カスタム MDX ステートメントに接続することはできません。キューブの必要なパースペクティブ、区分、ディメンション、またはセル セキュリティまたはそのいずれかを実装して、サブ キューブの定義すべてをサーバーに作成する必要があります。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">データ ブレンド</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">キューブ データ ソースは、Tableau でデータをブレンドするためのプライマリ データ ソースとしてのみ使用できます。それらをセカンダリ データ ソースとして使用することはできません。詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/multipleconnections_troubleshooting.htm" class="xref">データ ブレンドのトラブルシューティング</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">日付ディメンション</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">キューブ データ ソースの場合、日付ディメンションは通常、年、四半期、月などのレベルを含む階層に整理されます。さらに一部の多次元データ ソースでは、タイム インテリジェンスが有効になっており、年別月、四半期別月などのデータ レベルをさまざまな方法で表示することができます。これらのレベルは階層の属性として表されます。詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/dates.htm" class="xref">日付と時刻</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">データ ソース フィルター</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">キューブ データ ソースではデータ ソース フィルターを使用できません。Tableau での分析の前に、すべてのフィールド値をキューブ内で定義する必要があります。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">抽出</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ほとんどの場合、キューブ データ ソースから抽出を作成することはできません。キューブとリレーショナル データ ソースのデータ構造には互換性がありません。このため、ほとんどの場合、キューブからデータを抽出し、それをデータ エンジンなどのリレーショナル データ ソースに保存することはできません。<p>10.4 以降では、Tableau から特別なプロダクト キーを取得せずに SAP BW 抽出を作成できます。SAP&nbsp;BW&nbsp;抽出のサポートおよび制限の詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/examples_sapbw.htm" class="xref">SAP NetWeaver Business Warehouse</a>を参照してください。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フィルター</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">キューブ ディメンションにフィルターを表示する場合、そのディメンションに対するすべてのレベルの階層がフィルターに含まれます。例は次のとおりです。<p><img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/cube1.png" alt="階層形式での製品カテゴリとサブカテゴリの詳細なリスト。"></p><p>キューブ属性をフィルターをして使用し、階層の代わりに 1 つのレベルのみを表示することができます。[データ] ペインで、属性は [ディメンション] セクションに表示され、このアイコンで表示されます。 <img src="https://help.tableau.com/current/pro/desktop/ja-jp/Img/symbol_cube_attribute.png" alt="キューブ (多次元) データ ソースの属性。"></p><p>フィルターのスライスの動作は、キューブ データ ソースとリレーショナル データ ソースとは少し異なります。詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/filtering_calculation.htm" class="xref">スライス フィルターの作成</a>を参照してください。</p><p>一部のディメンション フィルター カード オプションは使用できません。これには、単一の値 (ドロップダウン) や複数の値 (カスタム リスト) などが含まれます。ビューに表示されたディメンション フィルターの階層の外観は保持されますが、特定のリスト タイプに変更することはできません。階層の特定の値を含む Tableau セットを作成し、このセットを、予期されるフィルター オプションが付いたフィルターとして使用できます ([データ] ペインでこのセットを右クリックし、<span class="uicontrol">[フィルターを表示]</span> をクリックします)。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">グループ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">キューブ データ ソースでの作業時にグループを作成することはできません。グループ化の概念は、次元属性またはキューブのセットとしてキューブ内にあらかじめ定義されている必要があります。<p>ただし、グループを作成するため、計算されたメンバーを使用して多次元式 (MDX) を直接 Tableau 内に記述できます。例:</p><p><code>[Customer].[Customer Geography].[France] + [Customer].[Customer Geography].[Germany]
</code></p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">階層</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">キューブ データ ソースの場合、分析の前にキューブ内で階層を定義する必要があります。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">パラメーター</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">キューブ データ ソースの場合、パラメーター値を使用して MDX 計算のディメンションをフィルターすることはできません。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">パブリッシュ</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">キューブ データ ソースを使用しているワークブックは Tableau Server にパブリッシュできますが、パススルー接続はサポートしていません。つまり、これらのデータ ソースを使用して Tableau Server からの接続を作成することはできません。また、Tableau Server でデータ ソースを使用してワークブックを作成することもできません。詳細については、Tableau Server ヘルプの<a href="https://help.tableau.com/current/server/ja-jp/datasource_cube.htm" target="_blank">「キューブ データ ソース」</a>を参照してください。<p>キューブ データ ソースを Tableau Server にパブリッシュすると、サーバーにデータ ソースを保存することができます。ただし、データ ソースを使用するには、データ ソースを <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> にダウンロードし、それをローカルで使用する必要があります。</p><p>キューブ データ ソースを使用するワークブックを Tableau Cloud にパブリッシュすることはできません。</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">セット</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">キューブ データ ソースは、データを選択されたメンバーとそのすべての子孫にフィルターする階層セットをサポートします。詳細については、<a href="https://help.tableau.com/current/pro/desktop/ja-jp/sortgroup_sets_create.htm#Examples" class="xref">セットの例</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau 文字列関数</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>キューブ データ ソースの場合、計算エディターではディメンションを使用できません。</p>
                                <p>ただし、ディメンション値を処理するため、計算されたメンバーを使用して MDX を直接 Tableau 内に記述できます。例は次のとおりです。</p>
                                <p><code>LEFT([Product].[Product Categories].DataMember.MemberValue,LEN([Product].[Product Categories].DataMember.MemberValue)-5)</code>
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">型変換</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">キューブ データ ソースの場合、一部の型変換関数は計算エディターで使用できません。規則として、データ型変換は分析前にキューブ内で定義する必要があります。<p>特に、Tableau でキューブ ディメンションのデータ型を日付に変更すると、誤った情報が出力される場合があります。この機能は、キューブ内で日付がどのように書式設定されているかに応じて、一部のキューブ ディメンションでサポートされます。</p><p>計算されたメンバーを使用して、多次元式 (MDX) を直接 Tableau 内で記述し、キューブ ディメンションのデータ型を日付に変更できます。例は次のとおりです。</p><p><code>CDATE([Date].[Date].CurrentMember.MemberValue)
</code></p></td>
                        </tr>
                    </tbody>
                </table>

## このセクションの他の記事