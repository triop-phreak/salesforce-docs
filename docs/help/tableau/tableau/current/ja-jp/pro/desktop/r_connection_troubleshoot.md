---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f09ec9eb086458e4c11814c864e776f33913f5974ee7ea0c45f6b41cce764da3
title: 外部サービス接続のトラブルシューティング
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/r_connection_troubleshoot.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/r_connection_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e12614069ace2a6fbf9206df788f806e89ad1734f7886f421b5241c9941558d5
description: Troubleshoot analytics extension connections and SCRIPT function errors.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# 解析拡張接続のトラブルシューティング

このトピックでは、Tableau が外部解析拡張サービスに接続する際に受け取る可能性のあるエラーについて説明します。

注: Tableau テクニカル サポートでは、外部スクリプトの記述、トラブルシューティング、またはデバッグはサポートできません。

## 任意の解析拡張との通信時に発生する可能性のあるエラー

<table class="table--plain">
                    <colgroup><col class="Column-Column1" style="width: 50%;">
                    <col class="Column-Column1" style="width: 50%;">
                    </colgroup><tbody>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1"><b>エラー メッセージ</b>
                            </td>
                            <td class="BodyD-Column1-Body1"><b>コメント</b>
                            </td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">サポートされていないタイプが引数として SCRIPT 関数に渡されました。</td>
                            <td class="BodyD-Column1-Body2">
                                <p>Tableau では以下の Tableau データ型のみを R にエクスポートできます。</p>
                                <ul>
                                    <li>
                                        <p>Number (小数)</p>
                                    </li>
                                    <li>
                                        <p>Number (整数)</p>
                                    </li>
                                    <li>
                                        <p>ブール値</p>
                                    </li>
                                    <li>
                                        <p>文字列</p>
                                    </li>
                                    <li>
                                        <p>日付</p>
                                    </li>
                                    <li>
                                        <p>日付/時刻</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">SCRIPT 関数によって返された予期しない数の結果。関数は %2 の値を返す予定でしたが、%1 の値が返されました。</td>
                            <td class="BodyD-Column1-Body1">スクリプトの結果はすべての行に対して複製されている長さ 1 のスカラーまたはベクトルであるか、Tableau の結果の表にある行の数に等しい長さのベクトルである必要があります。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">証明書ファイルは指定された接続 (%1 %2:%3) で有効ではありません。サーバーとクライアントの両方で同じ証明書が使用されていること、証明書ファイルが破損していないこと、また日付が有効であることを確認してください。</td>
                            <td class="BodyD-Column1-Body2">外部サービスへの接続に使用する証明書が正しくエンコードおよび書式設定されていることを確認します。拡張子 .crt が付いた有効な PEM 暗号化 x509 証明書を使用して接続する必要があります。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">SCRIPT 関数により返される結果が、予期された長さではありません。</td>
                            <td class="BodyD-Column1-Body1">
                                <p>無効なデータ型を受け取る際に発生します。Tableau では以下のデータ型のみを Rserve サーバーからインポートできます。</p>
                                <ul>
                                    <li>
                                        <p>RDouble</p>
                                    </li>
                                    <li>
                                        <p>RInteger</p>
                                    </li>
                                    <li>
                                        <p>RLogical</p>
                                    </li>
                                    <li>
                                        <p>RCharacter</p>
                                    </li>
                                </ul>
                                <p>TabPy では、Tableau は以下のデータ型をインポートできます。</p>
                                <ul>
                                    <li>
                                        <p>浮動小数点数のリスト</p>
                                    </li>
                                    <li>
                                        <p>整数のリスト</p>
                                    </li>
                                    <li>
                                        <p>ブール値のリスト</p>
                                    </li>
                                    <li>
                                        <p>文字列のリスト</p>
                                    </li>
                                </ul>
                                <p>このエラーは、結果が NULL の場合、または Tableau が外部サーバーからの説明を収集できないためにスクリプト実行エラーがあった場合にも報告されます。</p>
                            </td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">外部サービスとの通信中にエラーが発生しました。</td>
                            <td class="BodyD-Column1-Body2">Tableau はすべての外部スクリプトを "try" 外部関数。このエラーは、“try” 関数が評価エラーを補足する際に外部サービスが生成したエラー メッセージとともに表示されます。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">この外部サービス接続は、認証をサポートしていません。パスワードを指定せずに接続をしてみてください。</td>
                            <td class="BodyD-Column1-Body1">&nbsp;</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">認証に失敗しました。有効な外部サービスのユーザー名およびパスワードを指定してください。</td>
                            <td class="BodyD-Column1-Body2">&nbsp;</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">サポートされていない認証タイプが外部サービスでは有効です。</td>
                            <td class="BodyD-Column1-Body1">外部サービス認証を無効にするか、プレーンテキスト パスワード認証に変更します。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">設定されている外部サービス接続はありません。サーバー名を指定し、再試行してください。</td>
                            <td class="BodyD-Column1-Body2"><a href="https://help.tableau.com/current/pro/desktop/ja-jp/r_connection_manage.htm" class="xref">分析拡張機能を使用した式の受け渡し</a>を参照してください。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">計算 '%1' に、内部サービス接続を必要とする SCRIPT_ 関数が含まれています。外部サービス接続を構成し、カスタム スクリプトを有効にします。</td>
                            <td class="BodyD-Column1-Body1"><a href="https://help.tableau.com/current/pro/desktop/ja-jp/r_connection_manage.htm" class="xref">分析拡張機能を使用した式の受け渡し</a>を参照してください。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">パブリッシュしようとしているワークブックには、外部サービス接続を必要とする SCRIPT_ 関数が含まれています。パブリック ワークブックではカスタム スクリプトは許可されていません。</td>
                            <td class="BodyD-Column1-Body2">外部サービス スクリプトを含むワークブックは Tableau Public にパブリッシュできません。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Tableau Public は外部サービスが必要なカスタム スクリプトの実行をサポートしていません。外部サービスを利用するには、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Professional Edition にアップグレードしてください。</td>
                            <td class="BodyD-Column1-Body1">"このエラーにおける Tableau Public" については <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Public を参照してください。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Tableau Reader では外部サービスが必要なカスタム スクリプトの実行がサポートされていません。外部サービスを利用するには、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Professional Edition にアップグレードしてください。</td>
                            <td class="BodyD-Column1-Body2">Tableau Reader では外部サービス スクリプトを含むワークブックを表示できません。</td>
                        </tr>
                    </tbody>
                </table>

## Rserve サーバーで発生する可能性のあるエラー

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0">
                    <colgroup><col class="Column-Column1" style="width: 25%;">
                    <col class="Column-Column1" style="width: 75%;">
                    </colgroup><tbody>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1"><b>エラー メッセージ</b>
                            </td>
                            <td class="BodyD-Column1-Body1"><b>コメント</b>
                            </td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Rserve の署名を認識できません。</td>
                            <td class="BodyD-Column1-Body2">Rserve ヘッダーの署名は "Rsrv" である必要があります。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Rserve のバージョンを認識できません。</td>
                            <td class="BodyD-Column1-Body1">Rserve ヘッダーのバージョンは "0103" である必要があります。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Rserve のプロトコルを認識できません。</td>
                            <td class="BodyD-Column1-Body2">Rserve ヘッダーのプロトコルは "QAP1" である必要があります。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">R への接続時に認証に失敗しました。</td>
                            <td class="BodyD-Column1-Body1">Tableau は Rserve を使用して認証しようとしましたが失敗しました。有効なパスワードが入力されていることを確認してください。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">パラメーター/本文のバイト数が間違っています。</td>
                            <td class="BodyD-Column1-Body2">&nbsp;</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Tableau が読み取るデータの長さが、ヘッダーによって約束された長さと等しくなりません。</td>
                            <td class="BodyD-Column1-Body1">&nbsp;</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">応答型を認識できません。</td>
                            <td class="BodyD-Column1-Body2">結果を読み取る際のトランスポート プロトコル タイプが予想どおりに SEXP ではありませんでした。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">非常に長い &lt;型&gt; のベクトル。</td>
                            <td class="BodyD-Column1-Body1">破損したプロトコル ヘッダーを示す可能性のある Rserve との間で送受信するデータの長さを測定する不当に多い数です。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">無効な Rserve コマンド。</td>
                            <td class="BodyD-Column1-Body2">Tableau が Rserve プロトコルを不適切に実装している可能性があります。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">サーバーからの応答はエラー <code>&lt;&lt; (uint32_t)status &lt;&lt;</code> でした。詳細については、Rsrv.h を参照してください。</td>
                            <td class="BodyD-Column1-Body1">さまざまなエラー状態については、Rsrv.h 内のコメントで文書化されています。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">非常に長いヘッダーのオフセット。</td>
                            <td class="BodyD-Column1-Body2">これは、応答データに対して不適切なオフセットを持つ文字化けしているヘッダーにより発生する可能性があります。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Rserve ソケット操作に失敗しました。</td>
                            <td class="BodyD-Column1-Body1">ログイン、スクリプト評価、読み取り保留中の確認、または R スクリプトの引数の割り当てへの Tableau フィールドが標準以外の例外をスローしました。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">外部サービスは、サポートされていない認証タイプを使用します。</td>
                            <td class="BodyD-Column1-Body2">Rserve インスタンスへの SSL が有効化された接続とプレーンテキスト接続の両方の実行をサポートするには、Rserve サーバー管理者が Rserve サーバーの Rserve 構成ファイルに次のエントリを追加する必要があります。<p><code>plaintext enable</code></p></td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">暗号システム エラーが RServe で発生しました。</td>
                            <td class="BodyD-Column1-Body1">RServe の暗号化システムでエラーが発生しました。RServe ログで詳細を確認してください。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">セキュリティ違反が発生したため、RServe が終了し始めました。</td>
                            <td class="BodyD-Column1-Body2">セキュリティ違反が発生したため、RServe が接続を終了しました。RServe ログで詳細を確認してください。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">外部サービス構成がセキュア接続で設定されていますが、証明書が見つかりません。</td>
                            <td class="BodyD-Column1-Body1">外部サービスへのセキュア接続を確立する際は、この外部サービスが署名されると考えられる証明書をアップロードする必要があります。この証明書によって署名されていないサーバーへの接続は拒否されます。これにより、データが信頼できるサーバーにのみ送信されます。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">証明書ファイルは指定された接続 (%1 %2:%3) で有効ではありません。サーバーとクライアントの両方で同じ証明書が使用されていること、証明書ファイルが破損していないこと、また日付が有効であることを確認してください</td>
                            <td class="BodyD-Column1-Body2">提供された証明書はこの接続構成で有効ではありません。外部サービス サーバーに署名している証明書と一致していること、PEM 暗号化されていること、また今日の日付で有効であることを確認します。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">外部サービス接続証明書が無効です</td>
                            <td class="BodyD-Column1-Body1">提供された証明書が無効です。証明書が PEM 暗号化されていること、また今日の日付で有効であることを確認します。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">外部サービス接続で SSL/TLS コンテキストの作成に失敗しました</td>
                            <td class="BodyD-Column1-Body2">Tableau はこの指定された外部サービス構成でセキュアな環境を初期化できませんでした。ホストとポートが正しいこと、また証明書が有効であることを確認します。</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">外部サービスが SSL/TLS を使用して接続できませんでした</td>
                            <td class="BodyD-Column1-Body1">Tableau が外部サービスへのセキュア接続を確立できませんでした。外部サービスがセキュア接続をサポートするように構成されていること、また提供された証明書が外部サービスに署名している証明書と一致していることを確認します。</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyB-Column1-Body2">外部サービス サーバー プロトコルが認識されません</td>
                            <td class="BodyA-Column1-Body2">Tableau により認識またはサポートされていないホストにプロトコルが追加されました。RServe に接続する場合、予想されるプロトコルはありません。TabPy に接続する場合、プレーンテキスト接続の確立では HTTP プロトコルが予想され、セキュア接続の確立では HTTPS プロトコルが予想されます。</td>
                        </tr>
                    </tbody>
                </table>

## その他の問題

### SCRIPT 関数は false と評価する論理型ステートメントでも実行する

実行中の外部サービス インスタンスに式を送る関数は、それ以外の場合は実行できないようにする論理型ステートメントにある場合でも実行されます。これは、IF、IIF、および CASE などの論理関数に対して true です。例は次のとおりです。

IF 1==0 THEN
  \[\[R script code\]\]
ELSE
  "1 does not equal 0"
END