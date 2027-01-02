---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a86cd234fbe499f660a0e5e8b0a400704c3b661180c901cd55f6caef71f0946
title: データ ソース接続設定の構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/runas_datasource.md
canonical_url: https://help.tableau.com/current/server/ja-jp/runas_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 61d01a63d3a350a076be2e66494582aa7218546e2b531ccf6b8159b15e465899
description: Configure data source connection settings for Windows-authenticated data.
---
[メイン コンテンツに進む](#main-content)

# データ ソース接続設定の構成

アクセスするワークブックがライブの Windows 認証データ ソースに接続するときに、ユーザーを自動的に認証するには、\[Windows 認証を使用する\] オプションを選択して Tableau データ接続を構成します。

<table class="Simple" style="border-top: none; border-bottom: none; border-left: none; border-right: none;">
                    <colgroup><col title="1" style="width: 47;">
                    <col title="2" style="width: 5;">
                    <col title="3" style="width: 48;">
                    </colgroup><thead>
                        <tr>
                            <th style="border-bottom: none; border-right: none; border-top: none; border-left: none;">Windows 認証</th>
                            <th style="border-bottom: none; border-left: none; border-right: none; border-top: none;">&nbsp;</th>
                            <th style="border-bottom: none; border-left: none; border-top: none; border-right: none;">ユーザー名とパスワード</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="border-top: none; border-bottom: none; border-right: none; border-left: none;">サーバーの実行ユーザー サービス アカウントで認証します。</td>
                            <td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">&nbsp;</td>
                            <td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">各 Tableau Server ユーザーにはデータベースの認証資格情報が要求されます。</td>
                        </tr>
                        <tr>
                            <td style="border-top: none; border-right: none; border-bottom: none; border-left: none;">
                                <img src="https://help.tableau.com/current/server/ja-jp/Img/auth1.png" style="text-align: left;" alt="Microsoft SQL Server にサインインするための認証に使用する空のフィールドがあるダイアログ ボックス。">
                            </td>
                            <td style="border-top: none; border-left: none; border-right: none; border-bottom: none;">&nbsp;</td>
                            <td style="border-top: none; border-left: none; border-bottom: none; border-right: none;">
                                <img src="https://help.tableau.com/current/server/ja-jp/Img/auth2.png" style="text-align: left;" alt="Microsoft SQL Server にサインインするための認証に使用するユーザー名とパスワードを入力するダイアログ ボックス。">
                            </td>
                        </tr>
                    </tbody>
                </table>

実行サービス アカウントが組織内のユーザーに代わってデータにアクセスする方法を理解することが重要です。場合によっては、ユーザー アカウントが明示的にアクセス許可されていないデータにユーザーが誤ってアクセスすることがあります。ユーザーが実行サービス アカウントでデータにアクセスできるようにする前に、 [実行サービス アカウントを使用したデータ アクセス](https://help.tableau.com/current/server/ja-jp/runas_access.htm)を確認してください。