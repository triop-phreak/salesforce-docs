---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0978aef6f5ca2fab94aa9737c46f8f35600626297c74aade56b016128e06aeb0
title: Tableau Resource Monitoring Tool - インシデント
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-incidents-index-incidents.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-incidents-index-incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2dde7f193580b9adc90443da6ad19484d0c45feedfaa05141bba1c302b7c1f47
description: Understand system-defined and configurable incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Resource Monitoring Tool - インシデント

インシデントは、通常とは異なるイベントに対して報告されるもので、人的な注意が必要になる場合があります。インシデントは、グローバル レベルでさまざまなイベントに対して構成したり、環境ごとにカスタマイズしたりすることができます。

環境について報告された現在のインシデントを表示するには、環境を選択した後、\[インシデント\] メニューから \[All Incidents (すべてのインシデント)\] を選択して、ログに記録および報告されたすべてのインシデントのリストを表示します。

通知の設定によっては、メールまたは Slack で通知を受け取る場合もあります。通知の仕組みの詳細については、「[通知](https://help.tableau.com/current/server-linux/ja-jp/rmt-config-configGui.htm#notifications)」を参照してください。

通常、インシデントは次の 2 つのタイプに分類できます。

1. 既定で設定され、変更できないインシデントこれらは “**システム定義のインシデント**”.と呼ばれます。
2. ユーザーが構成できるインシデントこれらは “**構成可能なインシデント**”.と呼ばれます。

すべてのインシデントには、インシデントの重要度レベルがあります。重要度レベルは、具体的に定義されているものです。システム定義のインシデントの場合、Resource Monitoring Tool が重要度レベルを設定します。構成可能なインシデントの場合は、ユーザーが、環境に適したものに応じて重要度レベルを設定します。

重要度レベルのリストは次のとおりです。

| 重要度レベル | キー | 説明 |
| --- | --- | --- |
| 情報 | `information` | サービスの中断を引き起こさないインシデントを通知する場合 |
| 警告 | `warning` | サービスの中断を引き起こす可能性のあるインシデント |
| 重要 | `critical` | サービスの重大な中断を引き起こすインシデント、またはサービスが完全にダウンしている場合 |

## システム定義のインシデント

以下は、既定で設定されていて、変更できないシステム インシデントのリストです。

<table class="simple-table">
                    <thead>
                        <tr class="header">
                            <th style="text-align: left;">インシデント</th>
                            <th style="text-align: left;">インシデントのレベル</th>
                            <th style="text-align: left;">説明</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="odd">
                            <td style="text-align: left;">エージェント ダウン</td>
                            <td style="text-align: left;">
                                <p><code>warning</code>
                                </p>
                            </td>
                            <td style="text-align: left;">1 つ以上のエージェントがダウンし、RMT サーバーがエージェントと通信できない場合、インシデントがログに記録され、報告されます。</td>
                        </tr>
                        <tr class="odd">
                            <td style="text-align: left;">エージェントのライセンスなし</td>
                            <td style="text-align: left;"><code>critical</code>
                            </td>
                            <td style="text-align: left;">
                                <p>これは、Tableau Server が Tableau Resource Monitoring Tool を使用するライセンスが適切でない場合、または接続の問題が原因で発生する可能性があります。考えられる原因の詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/rmt-incidents-agents-unlicensed.htm" class="xref">エージェント インシデント</a> を参照してください。</p>
                            </td>
                        </tr>
                        <tr class="even">
                            <td style="text-align: left;">環境のダウン</td>
                            <td style="text-align: left;"><code>critical</code>
                            </td>
                            <td style="text-align: left;">Tableau Server がオフラインのときにインシデントがログに記録され、レポートされます。</td>
                        </tr>
                    </tbody>
                </table>

## 構成可能なインシデント

これらのインシデントは、環境の特性と組織の優先順位に基づいて構成できます。以下に示すのは、重要度レベル、またはしきい値を設定できるイベントです。リンクには、各イベントに対して構成できる内容の詳細が記載されています。

- [抽出失敗インシデント](https://help.tableau.com/current/server-linux/ja-jp/rmt-incidents-extract-failure.htm)
- [ハードウェア インシデント](https://help.tableau.com/current/server-linux/ja-jp/rmt-incidents-hardware.htm): CPU 使用率、メモリ使用量、メモリの可用性、ディスク空き領域、およびディスク キューの長さが含まれています。
- [Hyper スプーリング インシデント](https://help.tableau.com/current/server-linux/ja-jp/rmt-incidents-hyper-spooling.htm)
- [低速クエリ インシデント](https://help.tableau.com/current/server-linux/ja-jp/rmt-incidents-slow-query.htm)
- [低速ビュー インシデント](https://help.tableau.com/current/server-linux/ja-jp/rmt-incidents-slow-view.htm)

グローバル レベルでインシデントを構成するには:

1. \[管理\] メニューから、\[グローバル構成\] を選択します。
2. \[インシデント\] タブで、インシデントのしきい値と重要度レベルを構成します。

グローバル構成は、その環境がカスタムしきい値を使用していない限り、既存の環境または作成された任意の新しい環境に適用されます。

## このセクションの他の記事