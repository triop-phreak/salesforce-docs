---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5710e6f0aa118527b4cb9284ba28ac7b16d440b4648e98d5bf2cae851fbd5179
title: Tableau Resource Monitoring Tool ログ ファイル
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/rmt-admin-logs.md
canonical_url: https://help.tableau.com/current/server/ja-jp/rmt-admin-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3179353f308c129ea62f08ee4bf67534b43a0567d1211502beb569b4b89e374c
description: Understand and collect Resource Monitoring Tool log files for support.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Resource Monitoring Tool ログ ファイル

## ログ ファイル

Tableau Resource Monitoring Tool には多くのコンポーネントが含まれます。各コンポーネントは、独自のログ ファイルのセットを保持します。

既定では、各セットで最大ファイル サイズが 1 GB のログ ファイルを 31 個保持します。これを超過すると、余分なログ ファイルが自動的に削除されます。

**注:** 当社の企業価値である「平等」に合致させるため、包括的ではない用語を可能な限り変更しました。場面に応じて用語を変更すると重大な影響につながる可能性があるため、既存の用語を維持します。そのため、CLI コマンドとオプション、インストール フォルダー、構成ファイル、その他のインスタンスには、これらの用語が引き続き使用されます。詳細については、[「Tableau ヘルプについて」](https://help.tableau.com/current/tableau/ja-jp/about-tableau-help.htm)を参照してください。

### コンポーネント

<table class="simple-table">
                    <colgroup>
                        <col style="width: 31%;">
                        <col style="width: 41%;">
                        <col style="width: 26%;">
                    </colgroup>
                    <thead>
                        <tr class="header">
                            <th>
                                <p>コンポーネント</p>
                                <p>RMT でインストールされるサービスの詳細については、<a href="https://help.tableau.com/current/server/ja-jp/rmt-services.htm" class="xref">Resource Monitoring Tool (RMT) サービス</a>を参照してください。</p>
                            </th>
                            <th>
                                <p>ログ ファイルの場所</p>
                                <p><code style="font-weight: normal;">C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\logs\</code>
                                </p>
                            </th>
                            <th>説明</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="odd">
                            <td>バックグラウンダー</td>
                            <td><code>background\YYYYMMDD-pts.log</code>
                            </td>
                            <td>一般的なバックグラウンド プロセッサーによって生成されたログ。</td>
                        </tr>
                        <tr class="even">
                            <td>ディレクター</td>
                            <td><code>director\YYYYMMDD-pts.log</code>
                            </td>
                            <td>ディレクターのバックグラウンド プロセッサーによって生成されたログ。</td>
                        </tr>
                        <tr class="odd">
                            <td>ホスト</td>
                            <td><code>host\YYYYMMDD.log</code>
                            </td>
                            <td>ホストによって生成されたログ。</td>
                        </tr>
                        <tr class="even">
                            <td>Web サーバー</td>
                            <td><code>web\YYYYMMDD-pts.log</code>
                            </td>
                            <td>Web サーバーによって生成されたログ。</td>
                        </tr>
                        <tr class="even">
                            <td>RabbitMQ (メッセージ ブローカー)</td>
                            <td><code>rabbitmq/*.log</code>
                            </td>
                            <td>RabbbitMQ によって生成されたログ</td>
                        </tr>
                        <tr class="even">
                            <td>PostgreSQL (ローカル データ リポジトリ)</td>
                            <td><code>pgsql/*.log and *.csv</code>
                            </td>
                            <td>ローカルの PostgreSQL データベースによって生成されたログ。</td>
                        </tr>
                    </tbody>
                </table>

### セキュリティ ログ

セキュリティ ログはバージョン 2025.3.4 で追加されました。それより古いバージョンの RMT を実行している場合、これらのログやフォルダーは表示されません。

セキュリティ ログの詳細については、[セキュリティ ログ ファイル](https://help.tableau.com/current/server/ja-jp/rmt-admin-logs-security.htm)を参照してください。

高度なトラブルシューティングでは、詳細なロギングをより多くの内部アクティビティに対して有効にできます。これらのアクティビティ ログは、関連付けられたコンポーネントのログ ディレクトリに格納されます。

  
| アクティビティ | ログ ファイルの場所 | 説明 |
| --- | --- | --- |
| データベース | `logs\*\YYYYMMDD-ef.log` | 内部データベース クエリのログ。既定では、このログにはエラーのみが書き込まれます。`db.logLevel` を `Debug` 以上に変更して有効にします。 |
| メッセージ キュー | `logs\*\YYYYMMDD-mq.log` | 内部メッセージ キュー通信のログ。既定では、このログは生成されません。`mq.logLevel` を `Debug` 以上に変更して有効にします。 |

## ログ レベルの構成

Resource Monitoring Tool のログ レベルは、次の方法で調整できます。

- Resource Monitoring Tool Web インターフェイス: \[管理\] メニューから \[構成\] に移動し、\[Advance (詳細)\] タブを選択します。ログ レベルを設定し、データベース クエリとメッセージ キューの通信を含めるかどうかを指定することもできます。
    
    Web インターフェイスを使用して設定できるログ レベル:
    
    | レベル |
    | --- |
    | 既定: 情報、警告、エラー、および重要なレベルが含まれます |
    | 詳細: 情報、警告、エラー、重要なレベル (既定のすべて)、およびデバッグ レベルが含まれます |
- `config.json` ファイルの設定。ログ レベルは、コンポーネントごとに個別に構成されます。既定の構成ファイル パスは以下のとおりです。これはインストール フォルダーによって変わる場合があります。
    
     
    | インストール | 既定の場所 |
    | --- | --- |
    | Tableau Resource Monitoring Tool | `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\master\config\config.json` |
    | Tableau Resource Monitoring Tool エージェント | `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\agent\config\config.json` |
    
    構成ファイルを使用して構成できるログ レベル:
    
    | レベル |
    | --- |
    | 追跡 |
    | デバッグ |
    | 情報 |
    | 警告 |
    | エラー |
    | 重要 |
    | なし |
    
    以下は、一部の既定のログ レベル設定を示すスニペットです。
    
    ```
    {  
      "db":  {  
        "logLevel":  "Error"  
      },  
      "mq":  {  
        "logLevel":  "Warning"  
      },  
      "server":  {  
        "background":  {  
          "logLevel":  "Information"  
        },  
        "director":  {  
          "logLevel":  "Information"  
        },  
        "web":  {  
          "logLevel":  "Information"  
        }  
      }  
    }
    ```

### Tableau カスタマー サポートへのログ ファイルの送信

Tableau サポートと協力しており、サポートよりログ ファイルの送信を求められる場合は、ファイルの送信前に zip ファイルに圧縮してください。

1. RMT サーバー、および Resource Monitoring Tool エージェントがインストールされている各サーバーに接続します。
2. コマンド プロンプトを開き、`rmtadmin ziplogs <output file path>` を実行してログ ファイルの ZIP 形式のアーカイブを作成します。
    
    Tableau へのログ ファイルの送信の詳細については、[「Tableau ナレッジ ベース」](https://kb.tableau.com/articles/howto/alternative-method-for-sending-large-files?lang=ja-jp)を参照してください。

**注:** インストール ログ ファイルは、`%userprofile%\AppData\Local\Temp`. にあります。たとえば、`C:\Users\jsmith\AppData\Local\Temp` のように使用します。

## 実行できるユーザー

**Server/Environment Management (サーバー/環境管理)** ロール持つ Resource Monitoring Tool 管理者または Resource Monitoring Tool ユーザー。

## このセクションの他の記事