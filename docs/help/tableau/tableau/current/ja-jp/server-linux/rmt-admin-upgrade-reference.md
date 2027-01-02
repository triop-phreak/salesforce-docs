---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5cb1f6e61726971d717f05dea7397064e8f2821b6692a617f37386d0f711ad99
title: "RMT アップグレード: 技術レファレンス"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-admin-upgrade-reference.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-upgrade-reference.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aafcac0c3e6fa63f81991363a5331747eae7947c6aeb9df736b3621cb016d556
description: Technical reference of operational thresholds and checks during RMT upgrade.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# RMT アップグレード: 技術レファレンス

このセクションは、アップグレード時に確認する運用上のしきい値、システム パス、ネットワーク ポートについての技術リファレンスです。これらの表を参照すると、検証エラーの原因を迅速に診断し、RMT の必須ベースラインに環境を適合させることができます。

**注**: 当社の平等の理念に基づき、「RMT マスター」を「RMT サーバー」へ名称変更しました。RMT サーバーのインストール パスやコマンドでは、互換性のために「サーバー」ではなく「マスター」という表記が残っている場合があります。そのため、CLI コマンドとオプション、インストール フォルダー、構成ファイル、その他のインスタンスで、この用語が引き続き表示される場合があります。詳細については、[「Tableau ヘルプについて」](https://help.tableau.com/current/tableau/ja-jp/about-tableau-help.htm)を参照してください。

## アップグレード前のヘルス チェック

アップグレード前のヘルス チェックは、既存のインストール環境を維持したまま (サービスを実行したまま、データベースへのアクセスが可能なままなど)、RMT サーバーまたはエージェントのホストを検査し、PASS (成功) / FAIL (失敗) / WARN (警告) のレポートを生成します。システム リソース、アカウント、ファイル パーミッション、PostgreSQL、RabbitMQ、ネットワーク、構成ファイル、RMT サービスなど、80 項目以上の個別のチェックを実行します。以下の表は、アップグレード前に実行されるチェックの一覧です。いずれかの項目で「**FAIL (失敗)**」ステータス (終了コード 2) が返された場合、アップグレードは中止されます。

### システムとハードウェア

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table">
                    <colgroup><col style="width: 158px;">
                    <col style="width: 23%;">
                    <col style="width: 23%;">
                    <col style="width: 438px;">
                    </colgroup><tbody>
                        <tr>
                            <td><b>チェック ID</b>
                            </td>
                            <td style="text-align: center;"><strong>名前</strong>
                            </td>
                            <td><b>プラットフォーム</b>
                            </td>
                            <td style="text-align: center;"><strong>失敗 (FAIL) / 警告 (WARN) 条件</strong>
                            </td>
                        </tr>
                        <tr>
                            <td>#1</td>
                            <td style="text-align: center;">オペレーティング システム</td>
                            <td>Linux, Windows</td>
                            <td style="text-align: center;"><b>WARN</b> OS のバージョンが事前チェックの許可リストに含まれていません。対応OSは、RHEL 8.x/9.x、Ubuntu 20.04/22.04/24.04、CentOS Stream 8/9、Oracle Linux 8.x/9.x、AlmaLinux 8.x/9.x、Rocky Linux 8.x/9.x、Amazon Linux 2023、Windows Server 2019/2022 です。</td>
                        </tr>
                        <tr>
                            <td>#2</td>
                            <td style="text-align: center;">ディスク容量</td>
                            <td>Linux, Windows</td>
                            <td style="text-align: center;"><b>FAIL</b> RMT&nbsp;サーバーは 20 GB 未満、エージェントは 5 GB 未満の空き<b>WARN</b> RMT&nbsp;サーバーは 50 GB 未満、エージェントは 10 GB 未満の空き</td>
                        </tr>
                        <tr>
                            <td>#2a</td>
                            <td style="text-align: center;">ディスク タイプ</td>
                            <td>Linux, Windows</td>
                            <td style="text-align: center;"><b>INFO</b> ドライブが SSD と HDD のどちらであるかを表示します</td>
                        </tr>
                        <tr>
                            <td>#3</td>
                            <td style="text-align: center;">
                                <p>RAM</p>
                            </td>
                            <td>Linux, Windows</td>
                            <td style="text-align: center;"><b>WARN</b> RMT&nbsp;サーバーは 8 GB (最少要件) 未満、エージェントは 4 GB (最少要件) 未満</td>
                        </tr>
                        <tr>
                            <td>#4</td>
                            <td style="text-align: center;">CPU コア</td>
                            <td>Linux, Windows</td>
                            <td style="text-align: center;"><b>WARN</b> RMT&nbsp;サーバーは 8 GB (最少要件) 未満、エージェントは 4 GB (最少要件) 未満</td>
                        </tr>
                        <tr>
                            <td>#4a</td>
                            <td style="text-align: center;">CPU 命令セット</td>
                            <td>Linux, Windows</td>
                            <td style="text-align: center;"><b>FAIL</b> (Linux): SSE4_2 または popcnt が見つかりません。<b>WARN</b> (Windows): 古い CPU が検出されました。</td>
                        </tr>
                        <tr>
                            <td>#4b</td>
                            <td style="text-align: center;">VC++ Redist</td>
                            <td>Windows</td>
                            <td style="text-align: center;"><b>FAIL</b> Visual Studio 2022 C++ Redistributable が見つかりません。</td>
                        </tr>
                        <tr>
                            <td>#4c</td>
                            <td style="text-align: center;">OpenSSL DLLs</td>
                            <td>Windows</td>
                            <td style="text-align: center;"><b>INFO</b> libcrypto-3-x64.dll および libssl-3-x64.dll の確認</td>
                        </tr>
                        <tr>
                            <td>#5</td>
                            <td style="text-align: center;">システム稼働時間</td>
                            <td>Linux, Windows</td>
                            <td style="text-align: center;font-weight: bold;">INFO: <span style="font-weight: normal;">10 分未満の場合 (ごく最近にリブート) または 90 日を超える場合 (適用待ちのバッチがある) の注意事項</span></td>
                        </tr>
                        <tr>
                            <td>#6</td>
                            <td style="text-align: center;">Systemd の稼動</td>
                            <td>Linux</td>
                            <td style="text-align: center;"><b>FAIL</b> systemd が稼動していません、<b>PASS</b> : 稼動中または動作が不安定です</td>
                        </tr>
                        <tr>
                            <td>#7</td>
                            <td style="text-align: center;">FIPS モード</td>
                            <td>Linux, Windows</td>
                            <td style="text-align: center;"><b>FAIL</b> (Windows): レジストリで有効化されています, <b>PASS </b>FIPS が無効になっています。<b>WARN</b> (Linux) config.json と一致しません。<b>PASS</b> OS と設定が一致しています</td>
                        </tr>
                        <tr>
                            <td>#7a</td>
                            <td style="text-align: center;">PowerShell バージョン</td>
                            <td>Windows</td>
                            <td style="text-align: center;"><b>INFO</b><span style="font-weight: normal;">PowerShell のバージョン</span>
                            </td>
                        </tr>
                        <tr>
                            <td>#7b</td>
                            <td style="text-align: center;">システム ロケール</td>
                            <td>Windows</td>
                            <td style="text-align: center;"><b>INFO</b><span style="font-weight: normal;">システム　ロケール情報</span>
                            </td>
                        </tr>
                        <tr>
                            <td>#7c</td>
                            <td style="text-align: center;">WMI ヘルス</td>
                            <td>Windows</td>
                            <td style="text-align: center;"><b>WARN</b> WMI リポジトリに不整合があります</td>
                        </tr>
                    </tbody>
                </table>

### アカウントとパーミッション

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 161px;"> <col style="width: 23%;"> <col style="width: 23%;"> <col style="width: 21%;"></colgroup><tbody><tr><td><b>チェック ID</b></td><td style="text-align: center;"><strong>名前</strong></td><td><b>プラットフォーム</b></td><td style="text-align: center;"><strong>失敗 (FAIL) / 警告 (WARN) 条件</strong></td></tr><tr><td>#8</td><td style="text-align: center;">サービス アカウント</td><td>Linux, Windows</td><td style="text-align: center;"><b>FAIL</b> RMT サービス アカウントまたは Windows サービスが見つかりません</td></tr><tr><td>#9</td><td style="text-align: center;">グループ メンバーシップ</td><td>Linux</td><td style="text-align: center;"><b>FAIL</b> 必須のサービス グループ (rmtmasterapp、rmtmasterconfig など) が見つかりません</td></tr><tr><td>#10</td><td style="text-align: center;">ユーザー Systemd</td><td>Linux</td><td style="text-align: center;"><b>FAIL</b> ユーザー systemd daemon/リンガーがアクティブでありません</td></tr><tr><td>#44</td><td style="text-align: center;">pamtester がインストールされました</td><td>Linux</td><td style="text-align: center;"><b>WARN</b> インストールされていません。これを修復するには、<code>yum install pamtester</code> または <code>apt install libpam-runtime</code> をインストールします</td></tr></tbody></table>

#### Linux におけるディレクトリの所有権とパーミッション

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"> <col style="width: 23%;"> <col style="width: 21%;"> <col style="width: 21%;"></colgroup><tbody><tr><td><b>チェック ID</b></td><td style="text-align: center;"><strong>ディレクトリ</strong></td><td style="font-weight: bold;">Expected Owner:Group</td><td style="text-align: center;font-weight: bold;">期待されるモード</td></tr><tr><td>#11</td><td style="text-align: center;">構成ディレクトリ</td><td>tabrmt-master:rmtmasterconfig</td><td style="text-align: center;">2775</td></tr><tr><td>#12</td><td style="text-align: center;">ログ ディレクトリ</td><td>tabrmt-master:rmtmasterlogs</td><td style="text-align: center;">2775</td></tr><tr><td>#13</td><td style="text-align: center;">データ ディレクトリ (+ PG/RMQ サブディレクトリ)</td><td>Component-appropriate</td><td style="text-align: center;">2775</td></tr><tr><td>#14</td><td style="text-align: center;">前提条件ディレクトリ</td><td><code>root</code> またはコンポーネント ユーザー</td><td style="text-align: center;">755</td></tr><tr><td>#14a</td><td style="text-align: center;"><code>rabbitmq-defaults</code> ファイル</td><td>Group-writable が必要</td><td style="text-align: center;">g+w</td></tr><tr><td>#15</td><td style="text-align: center;">SSL 証明書ディレクトリ</td><td>tabrmt-master:rmtopenssl</td><td style="text-align: center;">2775</td></tr><tr><td>#15a</td><td style="text-align: center;">ホーム ディレクトリ</td><td>コンポーネント ユーザー</td><td style="text-align: center;">770</td></tr><tr><td>#15b</td><td style="text-align: center;"><code>/etc/profile.d/tabrmt-*.sh</code></td><td>root</td><td style="text-align: center;">既定</td></tr><tr><td>#15c</td><td style="text-align: center;">構成ディレクトリの setgid ビット</td><td>--</td><td style="text-align: center;">2xxx が必要</td></tr><tr><td>#16</td><td style="text-align: center;"><code>environment.bash</code></td><td>コンポーネント ユーザー</td><td style="text-align: center;">group-writable</td></tr></tbody></table>

重大度: **FAIL** データ ディレクトリの設定 (#13 および #15) の所有権のみに関して。その他のすべての Linux ディレクトリ チェック (#11、#12、#14、#14a、#15a–c、#16) は、所有権やモードの不一致に対して **WARN** を出力します。これは、アップグレード中にインストーラーの事後インストール処理が所有権を再適用するためです。**WARN** 所有権は正しいですが、パーミッション モードが間違っています。

#### Windows におけるディレクトリの所有権とパーミッション

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"> <col style="width: 23%;"> <col style="width: 21%;"></colgroup><tbody><tr><td><b>チェック</b></td><td style="text-align: center;"><strong>名前</strong></td><td style="font-weight: bold;">重大度</td></tr><tr><td>#11</td><td style="text-align: center;">構成ディレクトリの ACL</td><td><b>FAIL</b> サービス ユーザーに FullControl 権限がありません</td></tr><tr><td>#12</td><td style="text-align: center;">ログ ディレクトリの ACL</td><td><b>FAIL</b> サービス ユーザーに Modify 権限がありません</td></tr><tr><td>#13</td><td style="text-align: center;">データ ディレクトリの ACL (RMT&nbsp;サーバー)</td><td><b>FAIL</b> サービス ユーザーに PG/RMQ データ ディレクトリへの FullControl 権限がありません</td></tr><tr><td>#14</td><td style="text-align: center;">前提条件ディレクトリの ACL (RMT&nbsp;サーバー)</td><td><b>WARN</b> ReadAndExecute 権限がありません (注: アップグレードのたびに前提条件となる MSI が再インストールされ、インストール後の処理で ACL が再適用されます)</td></tr><tr><td>#15</td><td style="text-align: center;">SSL 証明書ディレクトリの ACL (RMT&nbsp;Server)</td><td><b>FAIL</b> サービス ユーザーに FullControl 権限がありません</td></tr><tr><td>#16a</td><td style="text-align: center;">サービス ユーザー ID</td><td><b>PASS</b> (参考情報: サービスがどのユーザーとして実行されるかを表示します)</td></tr><tr><td>#16b</td><td style="text-align: center;">SeServiceLogonRight 権限</td><td><b>INFO</b> 見つかりません、 <b>WARN</b> 見つからないか、secedit が失敗しました</td></tr><tr><td>#16c</td><td style="text-align: center;">RMT ディレクトリに対するサービス ユーザーの ACL</td><td><b>FAIL</b> サービス ユーザーに必要な権限がありません</td></tr></tbody></table>

### データベース (PostgreSQL)

すべての PostgreSQL チェックは、RMT サーバー上でのみ実行されます。

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 233px;"> <col style="width: 23%;"> <col style="width: 23%;"> <col style="width: 21%;"></colgroup><tbody><tr><td><b>チェック ID</b></td><td style="text-align: center;"><strong>名前</strong></td><td><b>--</b><code style="font-weight: bold;">db-password</code><b> オプションが必要</b></td><td style="text-align: center;"><strong>失敗 (FAIL) / 警告 (WARN) 条件</strong></td></tr><tr><td>#17</td><td style="text-align: center;">PG サービス</td><td>いいえ</td><td style="text-align: center;"><b>FAIL</b> ローカル サービスが停止され、かつ無効化されています</td></tr><tr><td>#18</td><td style="text-align: center;">ポート 5555 のリッスン</td><td>いいえ</td><td style="text-align: center;"><b>WARN</b> (セキュリティ グループ / VPC / RDS のヒント) リッスンしていません</td></tr><tr><td>#19</td><td style="text-align: center;">DB Connection</td><td>はい</td><td style="text-align: center;"><b>WARN</b> 内部 DB に接続できません (SSL、パスワード、またはネットワークの問題)</td></tr></tbody></table>

### メッセージング (RabbitMQ)

メッセージング (RabbitMQ) チェックは、RMT サーバー上でのみ実行されます。

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 234px;"> <col style="width: 23%;"> <col style="width: 21%;"></colgroup><tbody><tr><td><b>チェック ID</b></td><td style="text-align: center;"><strong>名前</strong></td><td style="text-align: center;"><strong>失敗 (FAIL) / 警告 (WARN) 条件</strong></td></tr><tr><td>#22</td><td style="text-align: center;">RMQ サービス</td><td style="text-align: center;"><b>FAIL</b> ローカル サービスが停止され、かつ無効化されています</td></tr><tr><td>#24</td><td style="text-align: center;">キューのバックログ</td><td style="text-align: center;"><b>WARN</b> いずれかのキューに 10,000 を超えるメッセージがあります</td></tr><tr><td>#25</td><td style="text-align: center;">RabbitMQ ユーザー</td><td style="text-align: center;"><b>WARN</b> 既定の <code>guest</code> ユーザーがまだ存在しています</td></tr><tr><td>#26</td><td style="text-align: center;">アクティブな接続</td><td style="text-align: center;"><b>INFO</b> 情報提供のみ。アクティブな接続の数を通知します</td></tr><tr><td>#27</td><td style="text-align: center;">Erlang クッキーにアクセス可能</td><td style="text-align: center;"><b>WARN</b> クッキー ファイルが見つからないか、パーミッションが間違っています (モード 400 または 600 である必要があります)</td></tr><tr><td>#27a</td><td style="text-align: center;">ERLANG_HOME 設定</td><td style="text-align: center;"><b>WARN</b> (Windows のみ) 「ERLANG_HOME」が設定されていないか、パスが存在しません。</td></tr><tr><td>#27b</td><td style="text-align: center;">SSL 有効期限</td><td style="text-align: center;"><b>FAIL</b> 証明書の有効期限が切れています</td></tr><tr><td>#27c</td><td style="text-align: center;">ディスク アラーム</td><td style="text-align: center;"><b>FAIL</b> RMQ パーティションの空き容量が 10 GB 未満 (アップグレードが停止します)</td></tr><tr><td>#45</td><td style="text-align: center;">証明書ディレクトリへの登録</td><td style="text-align: center;"><b>WARN</b> 証明書ディレクトリは存在しますが、空であるか、期待される証明書ファイルが見つかりません (サーバー証明書、鍵、CA 証明書)</td></tr></tbody></table>

### ネットワークと構成

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 245px;"> <col style="width: 23%;"> <col style="width: 21%;"></colgroup><tbody><tr><td><b>チェック ID</b></td><td style="text-align: center;"><strong>名前</strong></td><td style="text-align: center;"><strong>失敗 (FAIL) / 警告 (WARN) 条件</strong></td></tr><tr><td>#28a/b</td><td style="text-align: center;">エージェントとマスター間の通信</td><td style="text-align: center;"><b>WARN</b> エージェントがポート 5671、5672、80、または 443 でマスターに接続できません</td></tr><tr><td>#33 ～ 35</td><td style="text-align: center;">JSON/Bash Config</td><td style="text-align: center;"><b>FAIL</b> config.json、setup.json、または environment.bash が見つからないか有効でありません</td></tr><tr><td>#36a</td><td style="text-align: center;">既知の不具合バージョン</td><td style="text-align: center;"><b>FAIL</b> 現在のバージョンが 2025.3.0 (回帰 (リグレッション) によりアップグレードできません)</td></tr></tbody></table>

### サービスとバックアップ

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 215px;"> <col style="width: 23%;"> <col style="width: 21%;"></colgroup><tbody><tr><td><b>チェック ID</b></td><td style="text-align: center;"><strong>名前</strong></td><td style="text-align: center;"><strong>失敗 (FAIL) / 警告 (WARN) 条件</strong></td></tr><tr><td>#38</td><td style="text-align: center;">すべての RMT サービスが稼働中</td><td style="text-align: center;"><b>WARN</b> 停止した各サービスについての警告</td></tr><tr><td>#38a</td><td style="text-align: center;">標準プロセス</td><td style="text-align: center;"><b>FAIL</b> サービスの停止後も、tabrmt-* プロセスが残っています</td></tr><tr><td>#39</td><td style="text-align: center;">バックグラウンド プロセッサー が稼動中</td><td style="text-align: center;"><b>WARN</b> ホスト プロセスが稼動していません</td></tr><tr><td>#40</td><td style="text-align: center;">アップグレード前のバックアップに関する注意喚起</td><td style="text-align: center;"><b>WARN</b> アップグレード前に構成をバックアップするよう注意を喚起します</td></tr><tr><td>#41</td><td style="text-align: center;">トポロジ</td><td style="text-align: center;"><b>INFO</b> 情報提供のみ。マスター / エージェントのノード タイプおよびアクティブなエージェント数 (DB 使用時) を通知</td></tr><tr><td>#42</td><td style="text-align: center;">コンポーネントのバージョン一覧</td><td style="text-align: center;"><b>INFO</b> 情報提供のみ。RMT、PostgreSQL、RabbitMQ、OpenSSL のバージョンを通知</td></tr><tr><td>#43</td><td style="text-align: center;">マシン仕様の概要</td><td style="text-align: center;"><b>INFO</b> 情報提供のみ。OS、CPU コア、RAM、空きディスク容量を通知</td></tr></tbody></table>

## アップグレード後のヘルス チェック

これらのチェックはアップグレード後に実行されます。これらはアップグレードを妨げるものではなく、障害が発生してもアップグレードは中断されません。ただし、インストール後に対処が必要な問題を示します。

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"> <col style="width: 23%;"> <col style="width: 21%;"> <col style="width: 21%;"></colgroup><tbody><tr><td><b>チェック ID</b></td><td style="text-align: center;"><strong>名前</strong></td><td><b>コンポーネント</b></td><td style="text-align: center;"><strong>失敗 (FAIL) / 警告 (WARN) 条件</strong></td></tr><tr><td>#1a-d</td><td style="text-align: center;">サービスとプロセス</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;"><b>FAIL</b> Main、PG、または RMQ サービスが稼働していません</td></tr><tr><td>#2</td><td style="text-align: center;">ホスト プロセス スーパーバイザー</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;"><b>WARN</b> ホスト スーパーバイザーのプロセスが見つかりません (自動復旧は行われません)</td></tr><tr><td>#3a-b</td><td style="text-align: center;">構成ファイルの整合性</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;"><b>FAIL</b> 見つからないか、不正な JSON です</td></tr><tr><td>#4a-b</td><td style="text-align: center;">ファイル パーミッション</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;"><b>FAIL</b> 構成/ログ ディレクトリがサービス アカウントで読み込み可/書き込み可でありません</td></tr><tr><td>#5a-d</td><td style="text-align: center;">ポートのリッスン</td><td>RMT&nbsp;Server</td><td style="text-align: center;"><b>FAIL</b> Web (443)、AMQP (5672)、または DB (5555) をリッスンしていません</td></tr><tr><td>#6</td><td style="text-align: center;">PostgreSQL 接続性</td><td>RMT&nbsp;Server</td><td style="text-align: center;"><b>FAIL</b> PostgreSQL が接続を受け付けていません</td></tr><tr><td>#7</td><td style="text-align: center;">RabbitMQ ステータス</td><td>RMT&nbsp;サーバー</td><td style="text-align: center;"><b>SKIP</b> 外部です。<b>FAIL</b> すべてのリトライを実施しても成功しませんでした。</td></tr><tr><td>#8a</td><td style="text-align: center;">キューのコンシューマー</td><td>RMT&nbsp;Server</td><td style="text-align: center;"><b>WARN</b> バックログが存在しますが、アクティブなコンシューマーがいません (マスター ワーカーが切断されています)</td></tr><tr><td>#9</td><td style="text-align: center;">RMQ アラーム</td><td>RMT&nbsp;Server</td><td style="text-align: center;"><b>FAIL</b> アクティブなメモリまたはディスクのリソース アラームが発生しています。</td></tr><tr><td>#10</td><td style="text-align: center;">RabbitMQ SSL 証明書</td><td>RMT&nbsp;サーバー</td><td style="text-align: center;"><b>FAIL</b> 証明書の有効期限が切れています。<b>WARN</b> 証明書の有効期限が 30 日以内に切れます。</td></tr><tr><td>#11</td><td style="text-align: center;">FIPS 一致</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;"><b>FAIL</b> OS の FIPS 状態が isFIPSEnabled 構成と一致していません</td></tr><tr><td>#12</td><td style="text-align: center;">Web サーバー HTTP レスポンス</td><td>RMT&nbsp;サーバー</td><td style="text-align: center;">https://localhost:&lt;port&gt;/authentication/login への HTTP GET を実行したときの応答です。<b>PASS</b> 200 または 302 が返されました。<b>FAIL</b> 接続が拒否されました、またはタイムアウトしました。<b>WARN</b> その他のエラーが返されました。</td></tr><tr><td>#13</td><td style="text-align: center;">HTTPS 証明書の有効期限</td><td>RMT&nbsp;Server</td><td style="text-align: center;"><b>FAIL</b> Web サーバーの TLS 証明書の有効期限が切れています</td></tr><tr><td>#14a-d</td><td style="text-align: center;">ディスク容量</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;"><b>FAIL</b> 空きが 1 GB 未満です。<b>WARN</b>: 空きが 5 GB 未満です。</td></tr><tr><td>#15</td><td style="text-align: center;">最近のログ エラー</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;"><b>FAIL</b> ログに FATAL (致命的な) エラーがあります。<b>WARN</b>: CRITICAL (重大な) エラーがあります</td></tr><tr><td>#16</td><td style="text-align: center;">RMT ステータス</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;"><b>FAIL</b><code>rmtadmin</code> ステータスが失敗パターンを返します</td></tr><tr><td>#17</td><td style="text-align: center;">Agent ログ履歴</td><td>Agent</td><td style="text-align: center;">エージェントのデータ ディレクトリにあるログ追跡ファイル (<code>.history, .json</code>) を確認します。<b>WARN</b> ファイルが読み込めないか、破損しています。</td></tr><tr><td>#18a-f</td><td style="text-align: center;">インベントリ バージョン</td><td>RMT&nbsp;Server, Agent</td><td style="text-align: center;"><b>INFO</b> RMT バージョン、PostgreSQL バージョン、RabbitMQ バージョン、Erlang/OTP バージョン、.NET Runtime (Windows) / OS (Linux)、OS バージョン (Windows) / Kernel (Linux) についての情報です</td></tr></tbody></table>

## ヘルス チェックの終了コード

アップグレード前およびアップグレード後のヘルス チェック スクリプトの実行結果は、以下の終了コードに基づいて判定してください。

### アップグレード前のスクリプト

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"> <col style="width: 23%;"> <col style="width: 421px;"></colgroup><tbody><tr><td><b>終了コード</b></td><td style="text-align: center;"><strong>ステータス</strong></td><td><b>アップグレード時の動作</b></td></tr><tr><td>0</td><td style="text-align: center;">READY TO UPGRADE</td><td>アップグレードを続行します</td></tr><tr><td>1</td><td style="text-align: center;">UPGRADE&nbsp;WITH&nbsp;CAUTION</td><td>アップグレードを続行しますが、警告をレビューしてください</td></tr><tr><td>2</td><td style="text-align: center;">アップグレード不可</td><td>アップグレードがキャンセルされました</td></tr><tr><td>3</td><td style="text-align: center;">スクリプト エラー</td><td>実行環境を確認してください</td></tr></tbody></table>

### アップグレード後のスクリプト

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"> <col style="width: 669px;"></colgroup><tbody><tr><td style="font-weight: bold;">終了コード</td><td style="text-align: center;"><strong>ステータス</strong></td></tr><tr><td>0</td><td style="text-align: center;">ALL PASSED</td></tr><tr><td>1</td><td style="text-align: center;">WARNINGS PRESENT</td></tr><tr><td>2</td><td style="text-align: center;">CRITICAL FAILURES</td></tr></tbody></table>

## InstallerContext 重大度の変更

Windows MSI の自動アップグレードで `-InstallerContext` オプションを指定して実行した場合、以下のチェックは手動での既定の設定とは異なる動作になります。既定の (InstallerContext ではない) 動作では、「停止しているが無効化されていない」状態や「ポートがリッスンしていない」状態はすでに警告 (WARN) 扱いであり、失敗 (FAIL) は「停止し、かつ無効化されている」状態にのみ適用されます。「-`InstallerContext`」では、インストーラーによるアップグレードの処理が途中でも、インストーラーが修正する一時的な状態によって処理が妨げられないようにするため、「無効化されている」ケースも含めて警告 (WARN) として通知されます。

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"> <col style="width: 23%;"> <col style="width: 21%;"> <col style="width: 21%;"></colgroup><tbody><tr><td><b>チェック</b></td><td style="text-align: center;"><strong>名前</strong></td><td><b>既定</b></td><td style="text-align: center;"><strong>InstallerContext</strong></td></tr><tr><td>#17</td><td style="text-align: center;">PG サービス</td><td><b>WARN</b> 停止しています、<b>FAIL</b> 停止し、無効化されています、<b>INFO</b> すべて停止しています</td><td style="text-align: center;">WARN (警告)</td></tr><tr><td>#18</td><td style="text-align: center;">PG ポート</td><td><b>WARN</b> リッスンしていません、<b>INFO</b> すべてのサービスが停止しています</td><td style="text-align: center;">WARN (警告)</td></tr><tr><td>#22</td><td style="text-align: center;">RabbitMQ サービス</td><td><b>WARN</b> 停止しています、<b>FAIL</b> 停止し、かつ無効化されています、<b>INFO</b> すべて停止しています</td><td style="text-align: center;">WARN (警告)</td></tr><tr><td>#23</td><td style="text-align: center;">Port 5672 (AMQP)</td><td><b>WARN</b> リッスンしていません、<b>INFO</b> すべてのサービスが停止しています</td><td style="text-align: center;">WARN (警告)</td></tr><tr><td>#38a</td><td style="text-align: center;">取り残された RMT プロセス</td><td>(確認項目の説明を参照してください)</td><td style="text-align: center;">SKIP (インストーラーがプロセスのライフサイクルを管理します)</td></tr></tbody></table>

### アップグレード前のしきい値

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"> <col style="width: 23%;"> <col style="width: 21%;"> <col style="width: 21%;"></colgroup><tbody><tr><td><b>しきい値</b></td><td style="text-align: center;"><strong>RMT&nbsp;Server</strong></td><td style="font-weight: bold;">Agent</td><td style="text-align: center;font-weight: bold;">単位</td></tr><tr><td>ディスク容量 FAIL</td><td style="text-align: center;">20</td><td>5</td><td style="text-align: center;">GB 空き</td></tr><tr><td>ディスク容量 WARN</td><td style="text-align: center;">50</td><td>10</td><td style="text-align: center;font-weight: bold;"><span style="font-weight: normal;">GB 空き</span></td></tr><tr><td>一時ディレクトリ FAIL</td><td style="text-align: center;">5</td><td>5</td><td style="text-align: center;">GB 空き</td></tr><tr><td>一時ディレクトリ WARN</td><td style="text-align: center;">10</td><td>10</td><td style="text-align: center;font-weight: bold;"><span style="font-weight: normal;">GB 空き</span></td></tr><tr><td>RAM&nbsp;FAIL</td><td style="text-align: center;">8</td><td>4</td><td style="text-align: center;font-weight: bold;"><span style="font-weight: normal;">GB</span></td></tr><tr><td>RAM&nbsp;WARN</td><td style="text-align: center;">16</td><td>8</td><td style="text-align: center;font-weight: bold;"><span style="font-weight: normal;">GB</span></td></tr><tr><td>CPU&nbsp;FAIL</td><td style="text-align: center;">4</td><td>2</td><td style="text-align: center;">コア</td></tr><tr><td>CPU&nbsp;WARN</td><td style="text-align: center;">8</td><td>4</td><td style="text-align: center;">コア</td></tr><tr><td>データベース サイズ FAIL</td><td style="text-align: center;">500</td><td>-</td><td style="text-align: center;">GB</td></tr><tr><td>データベース サイズ WARN</td><td style="text-align: center;">200</td><td>-</td><td style="text-align: center;">GB</td></tr><tr><td>Hangfire スキーマ FAIL</td><td style="text-align: center;">10</td><td>-</td><td style="text-align: center;">GB</td></tr><tr><td>Hangfire スキーマ WARN</td><td style="text-align: center;">1</td><td>-</td><td style="text-align: center;">GB</td></tr><tr><td>WAL ディレクトリ FAIL (Windows)</td><td style="text-align: center;">10</td><td>-</td><td style="text-align: center;">GB</td></tr><tr><td>WAL ディレクトリ FAIL (Windows)</td><td style="text-align: center;">2</td><td>-</td><td style="text-align: center;">GB</td></tr><tr><td>WAL ディレクトリ FAIL (Linux)</td><td style="text-align: center;">10</td><td>-</td><td style="text-align: center;">GB</td></tr><tr><td>Mnesia ディレクトリ WARN</td><td style="text-align: center;">5</td><td>-</td><td style="text-align: center;">GB</td></tr><tr><td>RabbitMQ ディスク アラーム FAIL</td><td style="text-align: center;">10</td><td>-</td><td style="text-align: center;">GB 空き</td></tr><tr><td>Queue バックログ WARN</td><td style="text-align: center;">10,000</td><td>-</td><td style="text-align: center;">メッセージ</td></tr><tr><td>証明書の有効期限 WARN</td><td style="text-align: center;">30</td><td>30</td><td style="text-align: center;">日</td></tr><tr><td>クリーンアップの保持 WARN</td><td style="text-align: center;">180</td><td>-</td><td style="text-align: center;">日</td></tr><tr><td>不要タプル率 WARN</td><td style="text-align: center;">20</td><td>-</td><td style="text-align: center;">パーセント</td></tr><tr><td>エージェントのハートビートが途絶</td><td style="text-align: center;">15</td><td>-</td><td style="text-align: center;">分</td></tr><tr><td>ネットワーク ドライバーの経過年数 WARN</td><td style="text-align: center;">3</td><td>-</td><td style="text-align: center;">年</td></tr><tr><td>ログ ディレクトリ サイズ WARN</td><td style="text-align: center;">5</td><td>5</td><td style="text-align: center;">GB</td></tr><tr><td>ログ ディレクトリ サイズ WARN (深刻)</td><td style="text-align: center;">20</td><td>20</td><td style="text-align: center;">GB</td></tr></tbody></table>

### アップグレード後のしきい値

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 207px;"> <col style="width: 23%;"> <col style="width: 421px;"></colgroup><tbody><tr><td style="font-weight: bold;">しきい値</td><td style="text-align: center;font-weight: bold;"><strong>値</strong></td><td style="font-weight: bold;">単位</td></tr><tr><td>ディスク容量 FAIL</td><td style="text-align: center;">1</td><td>GB 空き</td></tr><tr><td>ディスク容量 WARN</td><td style="text-align: center;">5</td><td>GB 空き</td></tr><tr><td>証明書の有効期限 WARN</td><td style="text-align: center;">30</td><td>日</td></tr><tr><td>Queue バックログ WARN</td><td style="text-align: center;">10,000</td><td>メッセージ</td></tr><tr><td>ログのスキャン対象期間</td><td style="text-align: center;">60</td><td>分</td></tr><tr><td>RabbitMQ 起動の再試行</td><td style="text-align: center;">6 試行 x 5 秒</td><td>計 30 秒</td></tr></tbody></table>

## サポート対象となるコンポーネントの最低バージョン

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"> <col style="width: 23%;"></colgroup><tbody><tr><td style="font-weight: bold;">コンポーネント</td><td style="text-align: center;font-weight: bold;"><strong>最低バージョン</strong></td></tr><tr><td>RabbitMQ</td><td style="text-align: center;">3.10.10 以上</td></tr><tr><td>エージェント バージョン</td><td style="text-align: center;">2023.1.0 以上</td></tr></tbody></table>

### 自動化と CI/CD の統合

**Linux の場合:**

\`\`\`base  
\# Linux  
sudo bash rmt-pre-upgrade-check.sh --component master --db-password "$DB\_PASSWORD"  
EXIT\_CODE=$?  
if \[ $EXIT\_CODE -eq 2 \]; then  
echo "BLOCKED: Fix critical issues before upgrading"  
exit 1  
fi  
\`\`\`

**Windows の場合:**

\`\`\`powershell  
\# Windows  
.\\rmt-pre-upgrade-check.ps1 -Component master  
if ($LASTEXITCODE -eq 2) {  
Write-Error "BLOCKED: Fix critical issues before upgrading"  
exit 1  
}  
\`\`\`

## インストール ディレクトリの参照

内部の診断ユーティリティを手動で実行したり、インストール構造を確認したりするには、プラットフォーム固有のディレクトリ パスを参照してください。

### Linux ディレクトリ構成

\`\`\`

`/opt/tableau/tabrmt/ # Install root`

+`-- master/ # Master application binaries`

`+-- agent/ # Agent application binaries`

`+-- prerequisites/ # Bundled dependencies`

`/var/opt/tableau/tabrmt/ # Data root`

`+-- master/config/ # config.json, setup.json`

`+-- master/logs/ # Application logs`

`+-- data/postgresql15/ # PostgreSQL data files`

`+-- data/rabbitmq313/ # RabbitMQ data/mnesia`

`+-- data/ssl/ # TLS certificates`

`/etc/opt/tableau/tabrmt/`

`+-- master/environment.bash # Master environment variables`

`+-- agent/environment.bash # Agent environment variables`

\`\`\`

### Windows ディレクトリ構造

\`\`\`

`C:\Program Files\Tableau\Tableau Resource Monitoring Tool\ # Install root`

`C:\ProgramData\Tableau\Tableau Resource Monitoring Tool\ # Data root`

\`\`\`

### 必須ネットワーク ポート

<table style="width: 100%;margin-left: 0;margin-right: auto;" class="simple-table"><colgroup><col style="width: 136px;"> <col style="width: 23%;"> <col style="width: 421px;"></colgroup><tbody><tr><td><b>ポート</b></td><td style="text-align: center;"><strong>サービス</strong></td><td><b>Direction</b></td></tr><tr><td>80</td><td style="text-align: center;">RMT Web UI (HTTP)</td><td>インバウンド</td></tr><tr><td>443</td><td style="text-align: center;">RMT Web UI (HTTPS)</td><td>インバウンド</td></tr><tr><td>5672</td><td style="text-align: center;">RabbitMQ AMQP</td><td>RMT&nbsp;サーバーへのインバウンド</td></tr><tr><td>5671</td><td style="text-align: center;">TLS 上の RabbitMQ AMQP</td><td>RMT&nbsp;サーバーへのインバウンド</td></tr><tr><td>15672</td><td style="text-align: center;">RabbitMQ 管理 UI</td><td>ローカル</td></tr><tr><td>25672</td><td style="text-align: center;">RabbitMQ ノード間</td><td>ローカル</td></tr><tr><td>5555</td><td style="text-align: center;">内部 PostgreSQL</td><td>ローカル</td></tr></tbody></table>