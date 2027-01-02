---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b218dfb62457801fa169e1d5672f6395eb29d2d5d6556e911407c5a76e5788be
title: Advanced Management について
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/itm_intro.md
canonical_url: https://help.tableau.com/current/online/ja-jp/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e03af8834cef006addfca891596e5a362daed6d0004c578b78f176baa577b406
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Cloud 上の Tableau Advanced Management について

**重要:** 2024 年 9 月 16 日以降、Advanced Management は独立したアドオン オプションとしては利用できなくなりました。Advanced Management 機能をご利用いただけるのは、以前に Advanced Management をご購入いただいた場合、または、次の特定のエディションのライセンスをご購入いただいている場合に限られます (Tableau Cloud で利用可能な Tableau Enterprise、Tableau Cloud+、Tableau+ Bundle、あるいは Tableau Server で利用可能な Tableau Enterprise、Tableau Server+)。

Tableau Advanced Management は、Tableau Cloud 展開において、セキュリティ、管理性、拡張性を強化するために設計された機能の集合体です。

## Advanced Management のライセンス

Advanced Management は、Tableau Enterprise、Tableau Cloud+、または Tableau+ Bundle の一部として Tableau Cloud での導入環境ごとにライセンスが付与されます。

- Advanced Management は Tableau Cloud 展開でのみ使用できます。既存の Tableau Cloud 展開で使用する Advanced Management を購入する方法については、アカウント マネージャーにお問い合わせください。
- 展開で Advanced Management を削除または非アクティブにすると、Advanced Management に関連付けられている機能を使用できなくなります。

## 機能テーブル

次の表は、Advanced Management に含まれる機能の一覧です。

<table style="width: 100%;" class="table--plain">
                        <colgroup><col>
                        <col>
                        <col>
                        </colgroup><thead>
                            <tr>
                                <th>機能</th>
                                <th>説明</th>
                                <th>機能を使用する要件</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>
                                </td>
                                <td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> を使用すると、<span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> 展開の Tableau プロジェクト間でコンテンツを簡単にコピーまたは移行できます。<p>詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/cmt-intro.htm" class="xref">Tableau Content Migration Tool について</a>」を参照してください。</p></td>
                                <td>
                                    <ul>
                                        <li><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> は、.NET 4.6.1 をサポートするバージョンの Microsoft Windows (Windows 7 以降、Windows Server 2008R2 以降) にインストールする必要があります。</li>
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td>アクティビティ ログ</td>
                                <td>アクティビティ ログには、テナントとサイトレベルのイベントが記録され、監査と分析に使われます。確認するイベントに応じて、Tableau Cloud Manager (TCM) REST API または Amazon Simple Storage Service (S3) を使用してログ データにアクセスします。データは 15 分未満で更新され、最大 365 日間保持されます。<p>詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/activity_log_overview.htm" class="xref">アクティビティ ログ</a>」を参照してください。</p></td>
                                <td>
                                    <ul>
                                        <li>
                                            <p>TCM REST API: Cloud 管理者ロールを持つ Tableau ユーザーと、API 呼び出しを行うことができるクライアントが必要です。詳細については、「<a href="https://help.tableau.com/current/api/cloud-manager/ja-jp/index.html" target="_blank">TCM REST API の概要</a>」を参照してください。</p>
                                        </li>
                                        <li>
                                            <p>Amazon S3: アマゾン ウェブ サービス (AWS) アカウント、データを受信するための Amazon S3 バケット、AWS Key Management Service キーが必要です。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/activity_log_setup.htm" class="xref">アクティビティ ログの設定</a>」を参照してください。</p>
                                        </li>
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td>管理者インサイトのデータ保持</td>
                                <td>管理者インサイトのデータ ソースは、最大 365 日間のサイト データを保持します。<p>詳細については、<a href="https://help.tableau.com/current/online/ja-jp/adminview_insights.htm" class="xref">管理者インサイトを使用したカスタム ビューの作成</a>を参照してください。</p></td>
                                <td>&nbsp;</td>
                            </tr>
                            <tr>
                                <td>カスタマー管理の暗号化キー</td>
                                <td>カスタマー管理の暗号化キーは、顧客が管理するサイト固有のキーを使用してサイト データ抽出を暗号化できるようにすることで、セキュリティをさらに強化します。詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/to_customer_managed_encryption_keys.htm" class="xref">カスタマー管理の暗号化キー</a>」を参照してください。</td>
                                <td>&nbsp;</td>
                            </tr>
                            <tr>
                                <td>サイト容量の拡大</td>
                                <td><span class="mc-variable Variables.ITM_name variable">Advanced Management</span> を使用すると、ライセンスを取得したサイトで次のように容量が増加します。<ul><li>最大ストレージ 5 (TB) テラバイト</li><li>推奨ファイル サイズ 25 ギガバイト (GB)</li></ul><p>サイト容量の詳細については、「<a href="https://help.tableau.com/current/online/ja-jp/to_site_capacity.htm" class="xref">Tableau Cloud の容量</a>」を参照してください。</p></td>
                                <td>&nbsp;</td>
                            </tr>
                        </tbody>
                    </table>

## このセクションの他の記事