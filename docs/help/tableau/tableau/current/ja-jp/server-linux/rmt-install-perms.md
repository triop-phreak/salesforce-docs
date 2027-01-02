---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a89f20a0339a9b5975e57e9662a68c70d6374b20a28b38f171f488943ed042da
title: RMT の既定のインストール パーミッション
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-install-perms.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-install-perms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26a27364e189caa58e1202ebff3923930f56d91e4bd5418616fa56aa044ac4fb
description: Understand default installation permissions for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# 既定のインストール パーミッション - Tableau Resource Monitoring Tool

次のトピックでは、インストール中にさまざまなシステム アカウントまたはグループに設定される既定のパーミッションについて説明します。お客様の環境または組織では既定以外のアカウントを使用する必要がある場合、Resource Monitoring Tool (RMT) が適切に機能するために必要なパーミッションを判断するのに役立ちます。

**注:** Resource Monitoring Tool (RMT) のサーバーとエージェントは連邦情報処理標準 (FIPS) 140-2 に準拠していないため、FIPS モードが有効になっているオペレーティング システムでは正しく機能しません。  

## Windows インストール

既定では、Tableau Resource Monitoring Tool はインストール時に次のアカウントを作成します。

- NT SERVICE\\TableauResourceMonitoringTool
- NT SERVICE\\TableauResourceMonitoringToolPostgreSQL
- NT SERVICE\\TableauResourceMonitoringToolRabbitMQ

既定のアカウントの代わりに他のアカウントを使用する要望や必要がある場合は、インストール後に `rmt-admin` コマンド ライン ユーティリティを使用してそれらを指定できます。詳細については、[rmtadmin コマンド ライン ユーティリティ](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-cmdline.htm#rmtadmin-service-setup)を参照してください。

これらの既定のサービス アカウントで使用されるパーミッションと、最小限必要なパーミッションを以下に示します。サービス アカウントは、最小限のパーミッションまたは既定のパーミッションと一致する必要があります。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                        <colgroup><col style="width: 30%;" class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        </colgroup><thead>
                            <tr class="TableStyle-Basic-Border-Head-Header1">
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">サービス アカウント</th>
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">リソース</th>
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">既定のパーミッション</th>
                                <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">最小限必要なパーミッション</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Resource Monitoring Tool マスター</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">アプリケーション ファイル<p><code>Tableau Resource Monitoring Tool\master</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>フル コントロール: 読み取り、書き込み、実行、変更</p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">フル コントロール</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ログ ディレクトリとファイル<p><code>Tableau Resource Monitoring Tool\master\logs</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>フル コントロール: 読み取り、書き込み、実行、変更</p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">読み取り、書き込み</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">設定ディレクトリ<p><code>Tableau Resource Monitoring Tool\master\config</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>フル コントロール: 読み取り、書き込み、実行、変更</p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">フル コントロール</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Resource Monitoring Tool PostgreSQL</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">アプリケーション ディレクトリ<p><code>Tableau Resource Monitoring Tool\prerequisites\postgresql&lt;nn&gt;</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フル コントロール: 読み取り、書き込み、実行、変更</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">フル コントロール</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>データ ディレクトリ</p>
                                    <p><code>Tableau Resource Monitoring Tool\data\postgresql&lt;nn&gt;</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フル コントロール: 読み取り、書き込み、実行、変更</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">フル コントロール</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ログ ディレクトリ<p><code>Tableau\Tableau Resource Monitoring Tool\master\logs\pgsql</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フル コントロール: 読み取り、書き込み、実行、変更</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">読み取り、書き込み</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Resource Monitoring Tool RabbitMQ</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>データ ディレクトリ</p>
                                    <p><code>Tableau Resource Monitoring Tool\data\rabbitmq</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フル コントロール: 読み取り、書き込み、実行、変更</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">フル コントロール</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>アプリケーション ファイル</p>
                                    <p><code>Tableau Resource Monitoring Tool\prerequisites\rabbitmq</code>
                                    </p>
                                    <p><code>Tableau Resource Monitoring Tool\prerequisites\erlang</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フル コントロール: 読み取り、書き込み、実行、変更</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">フル コントロール</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>ログ ファイル</p>
                                    <p><code>Tableau Resource Monitoring Tool\master\logs\rabbitmq</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フル コントロール: 読み取り、書き込み、実行、変更</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">読み取り、書き込み</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Resource Monitoring Tool エージェント</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>アプリケーション ファイル</p>
                                    <p><code>Tableau Resource Monitoring Tool\agent</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フル コントロール: 読み取り、書き込み、実行、変更</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">フル コントロール</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>ログ ディレクトリとファイル</p>
                                    <p><code>Tableau Resource Monitoring Tool\agent\logs</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">フル コントロール: 読み取り、書き込み、実行、変更</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">読み取り</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                    <p>設定ディレクトリ</p>
                                    <p><code>Tableau Resource Monitoring Tool\agent\config</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">フル コントロール: 読み取り、書き込み、実行、変更</td>
                                <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">フル コントロール</td>
                            </tr>
                        </tbody>
                    </table>

## Linux インストール

既定では、Tableau Resource Monitoring Tool はインストール時に特定のアカウントを作成します。既定の代わりにグループやユーザーを使用する要望または必要がある場合は、インストール後に `rmt-admin` コマンド ライン ユーティリティを使用してそれらを指定できます。詳細については、[rmtadmin コマンド ライン ユーティリティ](https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-cmdline.htm#rmtadmin-service-setup)を参照してください。

これらのサービス アカウントで使用される既定のパーミッションを以下に示します。パーミッションは次のパーミッションと一致する必要があります。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                        <colgroup><col style="width: 30%;" class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        </colgroup><thead>
                            <tr class="TableStyle-Basic-Border-Head-Header1">
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">サービス アカウント</th>
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">リソース</th>
                                <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">パーミッション</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Resource Monitoring Tool マスター</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">アプリケーション ファイル<p><code>/var/opt/tableau/tabrmt/master</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - フル パーミッション (読み取り、書き込み、実行)<p>グループ - 読み取り、書き込み、実行</p><p>その他 - 読み取り、実行</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ログ ディレクトリとファイル<p><code>/var/opt/tableau/tabrmt/master/logs</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - フル パーミッション (読み取り、書き込み、実行)<p>グループ - 読み取り、書き込み、実行</p><p>その他 - 読み取り、実行</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">設定ディレクトリ<p><code>/var/opt/tableau/tabrmt/master/config</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - フル パーミッション (読み取り、書き込み、実行)<p>グループ - 読み取り、書き込み、実行</p><p>その他 - 読み取り、実行</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Resource Monitoring Tool PostgreSQL</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">アプリケーション ディレクトリ<p><code>/opt/tableau/tabrmt/prerequisites/postgresql13</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - フル パーミッション (読み取り、書き込み、実行)<p>グループ - 読み取り、実行</p><p>その他 - 読み取り、実行</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>サービス ディレクトリ</p>
                                    <p><code>/var/opt/tableau/tabrmt/data/postgresql13/pg_*</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - フル パーミッション (読み取り、書き込み、実行)<p>グループ - なし</p><p>その他 - なし</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>データ ディレクトリ</p>
                                    <p><code>/var/opt/tableau/tabrmt/data/postgresql13/</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - フル パーミッション (読み取り、書き込み、実行)<p>グループ - 読み取り、書き込み、実行</p><p>その他 - 読み取り、実行</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>ログ ディレクトリ</p>
                                    <p><code>/var/opt/tableau/tabrmt/master/logs/pgsql</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - フル パーミッション (読み取り、書き込み、実行)<p>グループ - 読み取り、書き込み、実行</p><p>その他 - 実行</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">上記以外の PostgreSQL ディレクトリ下のディレクトリ <p><code>/var/opt/tableau/tabrmt/data/postgresql13/&lt;not mentioned above&gt;</code></p></td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - 読み取り、書き込み <p>グループ - なし</p><p>その他 - なし</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>/var/opt/tableau/tabrmt/data/postgresql13/base</code>
                                    <p><code>/var/opt/tableau/tabrmt/data/postgresql13/global</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - フル パーミッション (読み取り、書き込み、実行)<p>グループ - なし</p><p>その他 - なし</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>/var/opt/tableau/tabrmt/data/postgresql13/certificates</code>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - フル パーミッション (読み取り、書き込み、実行)<p>グループ - フル パーミッション (読み取り、書き込み、実行)</p><p>その他 - 実行</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Resource Monitoring Tool RabbitMQ</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>データ ディレクトリ</p>
                                    <p><code>/var/opt/tableau/tabrmt/data/rabbitmq</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - フル パーミッション (読み取り、書き込み、実行)<p>グループ - 読み取り、書き込み、実行</p><p>その他 - 読み取り、実行</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>アプリケーション ファイル</p>
                                    <p><code>/var/opt/tableau/tabrmt/rabbitmq/prerequisites/rabbitmq</code>
                                    </p>
                                    <p><code>/var/opt/tableau/tabrmt/rabbitmq/prerequisites/erlang</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - フル パーミッション (読み取り、書き込み、実行)<p>グループ - 読み取り、実行</p><p>その他 - 読み取り、実行</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>ログ ファイル</p>
                                    <p><code>/var/opt/tableau/tabrmt/master/logs/rabbitmq</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - フル パーミッション (読み取り、書き込み、実行)<p>グループ - 読み取り、書き込み、実行</p><p>その他 - 実行</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>その他のディレクトリ (<code>/rabbitmq</code> ディレクトリ)</p>
                                    <p><code>/var/opt/tableau/tabrmt/data/rabbitmq/certificates</code>
                                    </p>
                                    <p><code>/var/opt/tableau/tabrmt/data/rabbitmq/mnesia</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - フル パーミッション (読み取り、書き込み、実行)<p>グループ - 読み取り、書き込み、実行</p><p>その他 - 実行</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>/var/opt/tableau/tabrmt/data/rabbitmq/&lt;other than mentioned&gt;</code>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - 読み取り、実行 <p>グループ - 読み取り、実行</p><p>その他 - なし</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Resource Monitoring Tool エージェント</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>アプリケーション ファイル</p>
                                    <p><code>/var/opt/tableau/tabrmt/agent</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - フル パーミッション (読み取り、書き込み、実行)<p>グループ - 読み取り、書き込み、実行</p><p>その他 - 読み取り、実行</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                    <p>ログ ディレクトリとファイル</p>
                                    <p><code>/var/opt/tableau/tabrmt/agent/logs</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">所有者 - フル パーミッション (読み取り、書き込み、実行)<p>グループ - 読み取り、書き込み、実行</p><p>その他 - 読み取り、実行</p></td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                    <p>設定ディレクトリ</p>
                                    <p><code>/var/opt/tableau/tabrmt/agent/config</code>
                                    </p>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">所有者 - フル パーミッション (読み取り、書き込み、実行)<p>グループ - 読み取り、書き込み、実行</p><p>その他 - 読み取り、実行</p></td>
                            </tr>
                        </tbody>
                    </table>

### 実行可能なユーザー

上記のすべてのステップを実行するには、Resource Monitoring Tool をインストールするマシンの管理者であり、かつ、Tableau Server 管理者である必要があります。