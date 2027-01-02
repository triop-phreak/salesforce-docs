---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61102ee83116d2ef266414a1ad795d50e59445621ea5a44ab25c36f4bc49e80e
title: ハードウェア
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-incidents-hardware.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-incidents-hardware.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da385cdcc1f7e85d5e89d22530c692246a720cf055066e967109b27bf4a316cd
description: Configure hardware incidents to monitor server CPU, memory, and disk in RMT.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# ハードウェア インシデント

_Hardware_ インシデントでは、サーバー自体を監視します。これらは、Tableau Server のパフォーマンスに影響を与える可能性のあるサーバーの問題を特定するのに役立ちます。

次の項目に関するしきい値を設定できます。

- CPU 使用率
- 使用可能なメモリ
- メモリ使用率
- 空きディスク領域

新しい Tableau Resource Monitoring Tool をインストールすると、既定で次のインシデントが構成されます。

- 空きディスク領域が 10 分以上 10 GB を下回ると警告インシデントがログに記録され、10 分以上 5 GB を下回ると重大インシデントがログに記録されます。
- 使用可能なメモリが 10 分以上 8 GB を下回ると警告インシデントがログに記録されます。
- サーバー全体の CPU 使用率が 5 分間 80% 以上になると警告インシデントがログに記録されます。

**注:** メモリー関連のインシデントはバイト数で構成されます。

しきい値は、RMT　サーバー Web インターフェースを使用して構成するか、構成ファイル `config.json` を更新することによって構成できます。

ハードウェア インシデントのしきい値を設定するには、**\[管理\]** メニューで **\[構成\]** を選択し、**\[インシデント\]** タブに移動します。

**\[CPU 使用率\]** の場合は、次のように設定します。

ハードウェア インシデントのしきい値を設定するには、**\[管理\]** メニューで **\[構成\]** を選択し、**\[インシデント\]** タブに移動します。

<table style="width: 100%;" class="simple-table">
                            <colgroup><col>
                            <col>
                            <col>
                            </colgroup><thead>
                                <tr>
                                    <th>キー</th>
                                    <th>必須か?</th>
                                    <th>説明</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><b>重大度</b>
                                    </td>
                                    <td>必須</td>
                                    <td>
                                        <p><a href="https://help.tableau.com/current/server-linux/ja-jp/rmt-incidents-index-incidents.htm#incident-severity-levels">「インシデントの重要度レベル」</a>を参照してください。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td><b>プロセス</b>
                                    </td>
                                    <td>必須</td>
                                    <td>このしきい値は、Tableau Server 全体または指定された単一プロセスに適用されます。</td>
                                </tr>
                                <tr>
                                    <td><b>開始しきい値</b>
                                    </td>
                                    <td>必須</td>
                                    <td>CPU 使用率が指定された値を超えると、インシデントが作成されて監視が開始します。このしきい値のパーセントと期間を設定してください。</td>
                                </tr>
                                <tr>
                                    <td><b>終了しきい値</b>
                                    </td>
                                    <td>オプション</td>
                                    <td>CPU 使用率が指定された値を下回ると、インシデントが解決済みと見なされます。</td>
                                </tr>
                            </tbody>
                        </table>

**\[使用可能なメモリ\]** の場合は、次のように設定します。

<table style="width: 100%;" class="simple-table">
                            <colgroup><col>
                            <col>
                            <col>
                            </colgroup><thead>
                                <tr>
                                    <th>キー</th>
                                    <th>必須か?</th>
                                    <th>説明</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><b>重大度</b>
                                    </td>
                                    <td>必須</td>
                                    <td>
                                        <p><a href="https://help.tableau.com/current/server-linux/ja-jp/rmt-incidents-index-incidents.htm#incident-severity-levels">「インシデントの重要度レベル」</a>を参照してください。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td><b>開始しきい値</b>
                                    </td>
                                    <td>必須</td>
                                    <td>使用可能なメモリが指定された値を下回ると、インシデントが作成されて監視が開始します。このしきい値のパーセントと期間を設定してください。</td>
                                </tr>
                                <tr>
                                    <td><b>終了しきい値</b>
                                    </td>
                                    <td>オプション</td>
                                    <td>使用可能なメモリが指定された値を超えると、インシデントが解決済みと見なされます。</td>
                                </tr>
                            </tbody>
                        </table>

**\[メモリ使用率\]** の場合は、次のように設定します。

<table style="width: 100%;" class="simple-table">
                            <colgroup><col>
                            <col>
                            <col>
                            </colgroup><thead>
                                <tr>
                                    <th>キー</th>
                                    <th>必須か?</th>
                                    <th>説明</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><b>重大度</b>
                                    </td>
                                    <td>必須</td>
                                    <td>
                                        <p><a href="https://help.tableau.com/current/server-linux/ja-jp/rmt-incidents-index-incidents.htm#incident-severity-levels">「インシデントの重要度レベル」</a>を参照してください。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td><b>プロセス</b>
                                    </td>
                                    <td>必須</td>
                                    <td>このしきい値は、Tableau Server 全体または指定された単一プロセスに適用されます。</td>
                                </tr>
                                <tr>
                                    <td><b>開始しきい値</b>
                                    </td>
                                    <td>必須</td>
                                    <td>メモリ使用量が指定された値と等しくなると、インシデントが作成されて監視が開始します。このしきい値のパーセントと期間を設定してください。</td>
                                </tr>
                                <tr>
                                    <td><b>終了しきい値</b>
                                    </td>
                                    <td>オプション</td>
                                    <td>メモリ使用量が指定された値を下回ると、インシデントが解決済みと見なされます。</td>
                                </tr>
                            </tbody>
                        </table>

**\[空きディスク領域\]** の場合は、次のように設定します。

<table style="width: 100%;" class="simple-table">
                            <colgroup><col>
                            <col>
                            <col>
                            </colgroup><thead>
                                <tr>
                                    <th>キー</th>
                                    <th>必須か?</th>
                                    <th>説明</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><b>重大度</b>
                                    </td>
                                    <td>必須</td>
                                    <td>
                                        <p><a href="https://help.tableau.com/current/server-linux/ja-jp/rmt-incidents-index-incidents.htm#incident-severity-levels">「インシデントの重要度レベル」</a>を参照してください。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td><b>開始しきい値</b>
                                    </td>
                                    <td>必須</td>
                                    <td>空きディスク領域が指定された値を下回ると、インシデントが作成されて監視が開始します。このしきい値のパーセントと期間を設定してください。</td>
                                </tr>
                                <tr>
                                    <td><b>終了しきい値</b>
                                    </td>
                                    <td>オプション</td>
                                    <td>空きディスク領域が指定された値を超えると、インシデントが解決済みと見なされます。</td>
                                </tr>
                            </tbody>
                        </table>

**\[Disk Queue Length (ディスク キューの長さ)\]** の場合は、次のように設定します。

<table style="width: 100%;" class="simple-table">
                            <colgroup><col>
                            <col>
                            <col>
                            </colgroup><thead>
                                <tr>
                                    <th>キー</th>
                                    <th>必須か?</th>
                                    <th>説明</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><b>重大度</b>
                                    </td>
                                    <td>必須</td>
                                    <td>
                                        <p><a href="https://help.tableau.com/current/server-linux/ja-jp/rmt-incidents-index-incidents.htm#incident-severity-levels">「インシデントの重要度レベル」</a>を参照してください。</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td><b>開始しきい値</b>
                                    </td>
                                    <td>必須</td>
                                    <td>ディスク キューの長さが指定された値と等しくなると、インシデントが作成されて監視が開始します。このしきい値のパーセントと期間を設定してください。</td>
                                </tr>
                                <tr>
                                    <td><b>終了しきい値</b>
                                    </td>
                                    <td>オプション</td>
                                    <td>ディスク キューの長さが指定された値を下回ると、インシデントが解決済みと見なされます。</td>
                                </tr>
                            </tbody>
                        </table>

次に、2 つのハードウェア インシデントを定義する `config.json` スニペットの例を示します。

```
{  
 "monitoring":  {  
    "incidents":  {  
      "triggers":  [  
        {  
          "counter":  "DiskSpaceAvailableKB",  
          "severity":  "warning",  
          "threshold":  1048576  
        },  
        {  
          "counter":  "ProcessorTimePercent",  
          "severity":  "warning",  
          "threshold":  0.95,  
          "thresholdDuration":  300000,  
          "endThreshold":  0.90,  
          "endThresholdDuration":  5000  
        }  
      ]  
    }  
  }  
}
```

- **DiskSpaceAvailableKB** インシデントでは、使用可能なディスク領域が 10 GB を下回ると警告がトリガーされます。
- **ProcessorTimePercent** インシデントでは、CPU の使用率が 5 分以上、95% 以上になると警告がトリガーされます。このインシデントは、CPU の使用率が 5 秒間、90% を下回ると解決されたと見なされます。

既定の設定が要件を満たしている場合と満たしていない場合があり、これはお使いの環境によって変わります。たとえば、使用可能なディスク領域が 2 GB を下回ると識別子が "staging-environment" となり警告がトリガーされる環境では、次のような構成になります。

```
{  
  "environments":  {  
    "staging-environment":  {  
     "monitoring":  {  
        "incidents":  {  
          "triggers":  [  
            {  
              "counter":  "DiskSpaceAvailableKB",  
              "severity":  "warning",  
              "threshold":  2097152  
            }  
          ]  
        }  
      }  
    }  
  }  
}
```

<table style="width: 100%;" class="simple-table">
                            <colgroup><col>
                            <col>
                            <col>
                            <col>
                            </colgroup><thead>
                                <tr>
                                    <th>キー</th>
                                    <th>データ型</th>
                                    <th>必須か?</th>
                                    <th>説明</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><code style="font-style: normal;">counter</code>
                                    </td>
                                    <td>文字列</td>
                                    <td>必須</td>
                                    <td>
                                        <p>監視するハードウェア インシデントの識別子。使用可能なオプションは次のとおりです。</p>
                                        <ul>
                                            <li><code>ProcessorTimePercent</code>
                                            </li>
                                            <li><code>DiskSpaceAvailableKB</code>
                                            </li>
                                            <li><code>DiskQueueTotalLength</code>
                                            </li>
                                            <li><code>MemoryAvailableKB</code>
                                            </li>
                                            <li><code>MemoryCommittedKB</code>
                                            </li>
                                        </ul>
                                    </td>
                                </tr>
                                <tr>
                                    <td><code>severity</code>
                                    </td>
                                    <td>文字列</td>
                                    <td>オプション</td>
                                    <td>
                                        <p><a href="https://help.tableau.com/current/server-linux/ja-jp/rmt-incidents-index-incidents.htm#incident-severity-levels">「インシデントの重要度レベル」</a>を参照してください。既定値: <code>Warning</code></p>
                                    </td>
                                </tr>
                                <tr>
                                    <td><code>threshold</code>
                                    </td>
                                    <td>数値</td>
                                    <td>必須</td>
                                    <td>インシデントが監視対象となる前に上回る必要のあるしきい値。</td>
                                </tr>
                                <tr>
                                    <td><code>thresholdDuration</code>
                                    </td>
                                    <td>数値</td>
                                    <td>オプション</td>
                                    <td>インシデントがトリガーされる前に状況を監視する時間 (ミリ秒単位)。指定しない場合は、インシデントが <code>threshold</code> に到達するとすぐにトリガーされます。</td>
                                </tr>
                                <tr>
                                    <td><code>endThreshold</code>
                                    </td>
                                    <td>数値</td>
                                    <td>オプション</td>
                                    <td>インシデントが解決と見なされる前に上回る必要のあるしきい値。</td>
                                </tr>
                                <tr>
                                    <td>endThresholdDuration</td>
                                    <td>数値</td>
                                    <td>オプション</td>
                                    <td>インシデントを完了する前に状況を監視する時間 (ミリ秒単位)。指定しないと、インシデントが <code>endThreshold</code> に到達するとすぐに解決と見なされます。<code>endThreshold</code> が定義されていない場合は、<code>threshold</code> が使用されます。</td>
                                </tr>
                            </tbody>
                        </table>

## 実行可能なユーザー

**"Server/Environment Management (サーバー/環境管理)"** の役割を持つ Resource Monitoring Tool 管理者や Resource Monitoring Tool ユーザー。