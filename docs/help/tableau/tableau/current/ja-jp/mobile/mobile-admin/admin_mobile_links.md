---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1174effab087b2cbda1601b72dba57c3dd07f62f3cad5e2bede4d3764f45e0ea
title: Tableau Mobile のディープ リンクを制御する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/mobile/mobile-admin/admin_mobile_links.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_links.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d0f643498ac1df5a12bdbdc6a70cdd7adc66e36abdc6dff28e8ec482c377a76
description: ディープ リンクが有効になっているときは、ビューとメトリクスへのリンクが Tableau Mobile で開きます。これらのタイプのコンテンツへのリンクを選択すると、コンテンツがアプリで直接開くか、Web ブラウザーで開き、自動的にアプリにリダイレクトされます。
---
[メイン コンテンツに進む](#main-content)

# Tableau Mobile のディープ リンクを制御する

ディープ リンクが有効になっているときは、ビューとメトリクスへのリンクが Tableau Mobile で開きます。これらのタイプのコンテンツへのリンクを選択すると、コンテンツがアプリで直接開くか、Web ブラウザーで開き、自動的にアプリにリダイレクトされます。

Tableau Mobile でビュー (ワークブック内の個々のダッシュボードまたはシート) へのリンクが開いているときは、ワークブック全体またはプロジェクトへのリンクはアプリで開かないことに注意してください。Tableau のコンテンツ タイプの概要については、[「Tableau サイトの概要」](https://help.tableau.com/current/pro/desktop/ja-jp/navigating.htm)を参照してください。

## Tableau Mobile へのディープ リンクを無効にする

この機能はデフォルトで有効になっています。ディープ リンクを無効にすると、リンクは Tableau Mobile ではなく Web ブラウザーで開きます。

ディープ リンクを無効にするには、Tableau サービス マネージャーのコマンドライン インターフェイスで次のように入力します。

`tsm configuration set -k mobile.deep_linking.on_prem.enabled -v false`

詳細については、[「TSM 構成の設定オプション」](https://help.tableau.com/current/server/ja-jp/cli_configuration-set_tsm.htm#mobile_link)を参照してください。

## ディープ リンク動作の違い

ビューまたはメトリクスへのリンクを Tableau Mobile で開くときは、次の条件に依存して動作します。

- リンクする Tableau のバージョン
- 使用するモバイル デバイスのタイプ
- リンクのソース

- ブラウザーのアドレス バーからコピー。  
    または
- サブスクリプション、アラート、共有ダイアログで生成。これらの機能の詳細については、[「ビューまたはワークブックへのサブスクリプションの作成](https://help.tableau.com/current/pro/desktop/ja-jp/subscribe_user.htm)」、「[Tableau Online または Tableau Server からのデータ主導アラートの送信](https://help.tableau.com/current/pro/desktop/ja-jp/data_alerts.htm)」、または[「Web コンテンツの共有](https://help.tableau.com/current/pro/desktop/ja-jp/shareworkbooks.htm)」を参照してください。

**注:** ビューやメトリック以外のコンテンツへのリンクは、Tableau Mobile ではなくブラウザーで開きます。

<table class="table--plain">
                    <thead>
                        <tr>
                            <th>Tableau のバージョン</th>
                            <th>デバイス</th>
                            <th>動作</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td rowspan="2">Tableau Cloud</td>
                            <td>Android</td>
                            <td>サブスクリプションやアラートから送信されたビューへのリンク、あるいは共有ダイアログからコピーまたは送信されたリンクは、アプリで直接開きます。<p>アドレス バーでコピーしたビューへのリンクは、ブラウザーで開き、アプリにリダイレクトされます。</p><p>任意のソースのメトリックへのリンクがアプリで開きます。</p></td>
                        </tr>
                        <tr>
                            <td>iOS</td>
                            <td>サブスクリプション、アラート、または共有からのリンクは、アプリで直接開きます。<p>アドレスバーでコピーしたリンクは、iOS 13以降の場合は、アプリで直接開きます。iOS 12 以前の場合は、ブラウザーで開き、アプリにリダイレクトされます。</p></td>
                        </tr>
                        <tr>
                            <td>Tableau Server</td>
                            <td>Android と iOS</td>
                            <td>サブスクリプション、アラート、または共有からのリンクと、アドレス バーでコピーしたリンクは、どちらもブラウザーで開き、アプリにリダイレクトされます。</td>
                        </tr>
                    </tbody>
                </table>