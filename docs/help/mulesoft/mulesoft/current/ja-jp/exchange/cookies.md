---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 12302b820e49b2b5e7180c3d0256923ea3f7fe2da1134284f272b35bfb0d6b22
title: Exchange Cookie について
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/exchange/cookies.md
canonical_url: https://docs.mulesoft.com/jp/exchange/cookies
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fe03f30d6f7dfa91f45fe3022e6a799d85f8d87dc52e14a4527e567d8bdb79f8
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
# Exchange Cookie について

Anypoint Exchange では、Cookie を使用して、ユーザー設定の保存、ユーザーエクスペリエンスの強化、パフォーマンスの改善が行われます。

通常、Web サイトでは複数の種類の Cookie が使用されます。

- サイトが正常に機能するために必要な Cookie
- 特定のサイト機能に必要な機能性 Cookie
- どのサイト機能にも必要ない機能性 Cookie
- 広告 Cookie

Exchange が正常に機能するには、いくつかの Cookie (セッション詳細の Cookie や認証情報の Cookie など) が必要です。

通常、Exchange では機能性 Cookie (サイト分析の Cookie など) が使用されます。ただし、Exchange ではサイト機能の機能性 Cookie は必要ありません。

Exchange ドキュメントのコンテンツでは、広告 Cookie がよく使用されます。Exchange ポータルに埋め込まれた動画が広告 Cookie を使用するサードパーティサイト (YouTube など) でホストされている場合、広告 Cookie を無効にしている Web サイト訪問者に動画は表示されず、そのことを説明するメッセージが表示されます。

## [](#cookie-同意管理)Cookie 同意管理

Exchange では、マーケティングおよびプライバシーの規制に準拠して、公開ポータル Web サイト訪問者に Cookie 同意管理とすべての Cookie の完全なドキュメントが提供されます。

一部の国では、Web サイト訪問者から明示的な同意を得てからでないと必須でない Cookie を Web サイトで使用できません。

この要件のある国のユーザーが Exchange 公開ポータルを初めてアクセスすると、ブラウザーに保存される Cookie について Exchange から通知があり、ユーザーはデフォルト設定を受け入れるか、Cookie 同意マネージャーを開いて Cookie を設定します。Exchange は、IP アドレスでユーザーの国を判断します。

Exchange の \[cookie preferences (Cookie 設定)\] ボタンにより、すべての国のユーザーは Cookie 同意マネージャーを開いて、いつでも各自の設定を確認または変更できます。

Cookie 同意マネージャーには、必須の Cookie、機能性 Cookie、広告 Cookie の設定と Cookie に関する一般情報が表示されます。

Web サイト訪問者は、Cookie 同意マネージャーを使用して、サイトで使用されている Cookie を表示したり、すべての個々の Cookie の説明を参照したり、これらの Cookie で何が行われているのかを確認したり、機能性 Cookie や広告 Cookie を有効または無効にしたりします。

## [](#バニティドメイン)バニティドメイン

Exchange 公開ポータルのバニティドメインを有効にする場合、​[公開ポータルのバニティドメインの指示](https://docs.mulesoft.com/jp/exchange/portal-vanity-domain)​に従って Cookie 同意管理を有効にします。

## [](#exchange-で使用される-cookie)Exchange で使用される Cookie

<table class="tableblock frame-ends grid-all stretch">
<colgroup>
<col style="width: 12.5%;">
<col style="width: 12.5%;">
<col style="width: 12.5%;">
<col style="width: 62.5%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Cookie の名前</th>
<th class="tableblock halign-left valign-top">Duration (所要時間)</th>
<th class="tableblock halign-left valign-top">Cookie の種類</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">__cfduid</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">お客様の Web サイトへの悪意のある訪問者を Cloudflare で検出しやすくして、正当なユーザーがブロックされることを最小限に抑えます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​__tld__​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">機能性</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">複数の Web サイトの訪問者を追跡し、訪問者の設定に関連する広告を表示します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">_csrf</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クロスサイトリクエストフォージェリ攻撃を防ぎやすくして、サイトのセキュリティを確保します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">_ga</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">730 日</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">機能性</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サイト分析のために訪問者、セッション、キャンペーンデータを計算します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">_gat</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">機能性</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求レートを調整して、トラフィックの多いサイトのデータ収集を制限します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">_gid</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 日</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">機能性</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一意の ID を登録して、訪問者がどのように Web サイトを使用するのかに関する統計データを生成します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ajs%3Acookies</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">365 日</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">機能性</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Web サイトの使用、サービスパフォーマンス、機能をサポートします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ajs%3Atest</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">365 日</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">機能性</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パフォーマンス分析のために参照数を数え、Web サイトトラフィックに関連する他のメトリクスを追跡します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ajs_anonymous_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">365 日</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">機能</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">サイト分析のためにサイトの訪問者数を数えます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ajs_group_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">365 日</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">機能性</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Web サイト内の訪問者の使用状況とイベントを追跡します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ajs_user_id</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">365 日</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">機能性</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">訪問者の使用状況、イベント、対象マーケティングを追跡しやすくし、場合によってはアプリケーションのパフォーマンスと安定性も測定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">amplitude_cookie_test</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">機能性</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーのデータ同期が機能していて、現在実行されているかどうかを検出します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">amplitude_id_7856322d613393b800727439f0954eb9mulesoft.com</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3650 日</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">機能性</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">正確な Web 分析のために、振幅を使用して一意のユーザーアクセスを識別します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">amplitude_idundefinedmulesoft.com</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">機能性</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">正確な Web 分析のために、振幅を使用して一意のユーザーアクセスを識別します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">amplitude_testmulesoft.com</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">機能性</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">正確な Web 分析のために、振幅を使用して一意のユーザーアクセスを識別します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">exchange.sess</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange 内のユーザーセッションを維持します。個人情報は Cookie に保存されません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">exchange.sess.sig</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Exchange セッション Cookie の検証に使用される署名を保存します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">exchange.loginCSRFToken</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ログインのクロスサイトリクエストフォージェリ攻撃を阻止します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IDE</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">729 日</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">広告</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Doubleclick プラットフォーム (リアルタイム入札広告エクスチェンジ) をサポートします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JSESSIONID</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">機能性</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Web およびモバイルアプリケーションのパフォーマンスを監視する New Relic プラットフォームをサポートします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mulesoft.sess</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform 内のユーザーセッションを維持します。個人情報は Cookie に保存されません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mulesoft.sess.sig</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform セッション Cookie の検証に使用される署名を保存します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">test_cookie</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">広告</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Doubleclick プラットフォーム (リアルタイム入札広告エクスチェンジ) をサポートします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">XSRF-TOKEN</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セッション</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">必須</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クロスサイトリクエストフォージェリ攻撃を防ぎやすくして、サイトのセキュリティを確保します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">zarget_visitor_info</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">365 日</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">機能性</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">分析とカスタマイズをサポートします。</p></td>
</tr>
</tbody>
</table>