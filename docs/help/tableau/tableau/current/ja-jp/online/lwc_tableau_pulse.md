---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c44773d1a133b7d32c67a37cfc91b92ac1a6de48111753db08e794663f5ccdfb
title: Tableau Pulse Lightning Web コンポーネントの構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/lwc_tableau_pulse.md
canonical_url: https://help.tableau.com/current/online/ja-jp/lwc_tableau_pulse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f1e30f2d4ad80f4cbcf3d7db921b80f4fdaa4894aba54debeda374672ecdf3a
description: Configure a Tableau Pulse Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau Pulse Lightning Web コンポーネントの構成

Tableau Pulse Lightning Web コンポーネント (LWC) を使用すると、Salesforce のお客様は、埋め込まれた Tableau Pulse メトリクスを Tableau Cloud から Salesforce Lightning ページにドラッグ アンド ドロップすることができます。Tableau Pulse LWC は、アプリ ページ、ホーム ページ、レコード ページ、Experience Cloud ページ、Salesforce ユーティリティ バーへの埋め込みをサポートしています。

Tableau LWC の有効化、信頼できる URL の追加、シームレスな認証とホスト マッピングの設定、Lightning ページへのコンポーネントの追加を行う際の手順については、[Tableau Lightning Web コンポーネントの構成](https://help.tableau.com/current/online/ja-jp/lwc_seamless_auth.htm)に関するページを参照してください。

Tableau Pulse LWC を Lightning ページに追加したら、コンポーネント フィールドを構成します。

コンポーネント フィールド説明<table class="table--plain">
                    <colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>コンポーネント フィールド</strong></td><td><strong>説明</strong></td></tr><tr><td>Tableau Pulse の URL</td><td>このフィールドは必須です。埋め込む Tableau Pulse ページまたはメトリクスの URL を入力します。</td></tr><tr><td>サイト ID</td><td>このフィールドは、<strong>Tableau Pulse URL</strong> フィールドで使用されている URL にホスト マッピングが指定されていない場合は、シームレス認証を行う際に必要になります。Tableau サイトにホスト マッピングが存在する場合、このフィールドの内容は無視されます。</td></tr><tr><td>高さ</td><td>ピクセル単位の高さ。既定値の 0 に設定すると、選択したレイアウトに最適な高さが自動的に調整されます。</td></tr><tr><td>レイアウト</td><td>表示されるサイズと詳細レベルを決定します。フル、コンパクト、ミニから選択します。</td></tr><tr><td>UAF 定義名</td><td><p><strong>アプリ、ホーム、レコード ページ</strong></p><p>Tableau UAF クレーム定義の設定で構成された UAF クレーム定義から選択します。</p><p>定義を追加するには、次の手順を実行します。</p><ol><li value="1"><p><span class="uicontrol">[Select… (選択…)]</span> を選択します。</p></li><li value="2"><p>矢印を使用して、利用可能な定義を <span class="uicontrol">[Selected (選択済み)]</span> フィールドに移動します。</p></li><li value="3"><p><span class="uicontrol">[OK]</span> を選択します。</p></li></ol><p><strong>Experience Cloud ページと Salesforce ユーティリティ バー</strong></p><p>UAF クレーム定義名のコンマ区切りリストを入力します。定義名をコピーするには、Salesforceアプリから <span class="uicontrol">[Tableau UAF Claims Definition (Tableau UAF クレーム定義)]</span> 設定ページに移動し、<span class="uicontrol">[コピー]</span> を選択します。</p></td></tr><tr><td>デバッグ モード</td><td>デバッグ モードをオンにするには、このボックスをオンにします。</td></tr><tr><td>強制更新の切り替え</td><td>トラブルシューティングを行う場合、このチェックボックスを切り替えて、Lightning アプリケーション ビルダー ページ全体または Lightning ページ上のすべてのコンポーネントを更新するのではなく、このコンポーネントのみを更新できます。</td></tr><tr><td>コンポーネントの可視性の設定: フィルター</td><td><p>コンポーネントを表示するタイミングに関するフィルターを作成します。たとえば、特定のユーザー、パーミッション、またはデバイスのフォーム ファクターでフィルタリングできます。</p><p>フィルターを追加するには、次の手順を実行します。</p><ol><li value="1"><span class="uicontrol">[フィルターの追加]</span> を選択します。</li><li value="2"><span class="uicontrol">[選択]</span> をクリックして、フィルタリングするフィールドを選択します。</li><li value="3">選択を完了してから、<span class="uicontrol">[完了]</span> を選択します。</li><li value="4"><span class="uicontrol">[完了]</span> をクリックしてフィルターを保存します。</li></ol><p><strong>重要</strong>: フィールド名は、データ ソースで定義されているとおりに入力する必要があります。たとえば、データ ソースが英語であるものの、データ ソース フィールドがユーザーのために日本語に翻訳されている場合、ユーザーは元の英語のフィールド名を入力する必要があります。</p></td></tr><tr><td>静的フィルター</td><td>静的フィルターを Tableau Pulse メトリクスに追加します (例: 地域=北部)。</td></tr></tbody></table>

### レコード ページでのみ使用可能なフィールド

以下のフィールドを使用すると、最大 2 つのフィールドを動的にフィルタリングできます。たとえば、チェック ボックスを使用して \[アカウント ID\] をフィルターし、詳細フィルターを使用して \[都道府県/州\] をフィルターできます。

コンポーネント フィールド説明

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>コンポーネント フィールド</strong></td><td><strong>説明</strong></td></tr><tr><td>レコード ID のフィルタリング</td><td>レコード ID を使用してビューを動的にフィルターするときに使用します。Pulse メトリクスのデータ ソース内のフィールドの名前は、「レコード タイプ ID」の形式と一致する必要があり、大文字と小文字が区別されます。たとえば、Lightning ページがアカウント レコード用の場合、Pulse メトリクスのフィールドの名前は「アカウント ID」である必要があります。</td></tr><tr><td>Tableau 動的フィルター名</td><td>現在のレコードの特定のフィールドを使用して動的にフィルターするときに使用します。Pulse メトリクスのデータ ソース内のフィールドの名前を入力します。</td></tr><tr><td>Salesforce 動的フィルター値</td><td>現在のレコードの特定のフィールドを使用して動的にフィルターするときに使用します。Salesforce レコードで対応するフィールドを選択します。</td></tr></tbody></table>

## Tableau Pulse コンポーネントのトラブルシューティング

Tableau Pulse Lightning Web コンポーネントを含むページで歯車アイコンを選択し、\[ページの編集\] をクリックします。

1. Tableau Pulse Lightning Web コンポーネントをクリックしてプロパティ エディターを開きます。
2. **Tableau Pulse の URL** フィールドに Tableau Pulse ページまたはメトリクス有効な URL が含まれていることを確認します。
3. **\[サイト ID\]** フィールドに Tableau サイトのサイト ID が入力されていることを確認します。サイト ID を見つけるには、ワークブックの \[共有\] ダイアログを開くか、Tableau サイトから表示します。

Tableau LWC およびシームレスな認証に関するその他の情報とトラブルシューティングについては、[Tableau Lightning Web コンポーネントの構成](https://help.tableau.com/current/online/ja-jp/lwc_seamless_auth.htm)に関するページを参照してください。