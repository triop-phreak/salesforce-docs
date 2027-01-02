---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5a14b79edade0c5c833fc7718fb237d176a9cd8d8bb9ff081211d47759e116cc
title: ハードウェアおよびソフトウェアの要件
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-bot/1.1/hardware-software-requirements.md
canonical_url: https://docs.mulesoft.com/jp/rpa-bot/1.1/hardware-software-requirements
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6707ed5e8c614ae21846abec843de71bb345fb95cdb57454d30bc59fb38e1500
description: MuleSoft Documentation Site
products:
  - RPA Bot
release: "1.1"
latest: false
---
# ハードウェアおよびソフトウェアの要件

RPA Bot をインストールする前に、環境がハードウェアおよびソフトウェアの最小要件を満たしていることを確認してください。

## [](#ハードウェア要件)ハードウェア要件

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">最小</th>
<th class="tableblock halign-left valign-top">推奨</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">デュアルコア 2 GHz CPU (MMX/SSE 互換)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デュアルコア 3 GHz CPU (MMX/SSE 互換)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 GB の RAM</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">16 GB の RAM</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">30GB のディスク領域</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30GB (SSD) のディスク領域</p></td>
</tr>
</tbody>
</table>

### [](#サポートされていないハードウェア構成)サポートされていないハードウェア構成

- Intel Graphics 520 および 530 を搭載したノートブック

## [](#ソフトウェア要件)ソフトウェア要件

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ソフトウェア</th>
<th class="tableblock halign-left valign-top">必要なバージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Microsoft .NET Framework</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>4.5</p>
</li>
<li>
<p>4.7.2</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">オペレーティングシステム</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Unresolved include directive in modules/ROOT/pages/_partials/hard-soft-requirements.adoc - include::rpa-home::partial$windows-versions-support.adoc[]</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#セキュアセッションテクノロジーの要件)セキュアセッションテクノロジーの要件

- セキュアセッションで使用される Windows ログインには ​`127.0.0.2`​ でローカル RDP セッションを開く権限が必要です。
- 64 ビットオペレーティングシステム。
- 複数のプロセスを同時に実行できる十分なリソースがある専用の Windows Server マシン (セッションあたり 2 GB 以上の RAM)
- RPA Bot サービスは​_ローカルシステムアカウント_​で実行されます (デフォルトでは、セットアップにより RPA Bot はこのアカウントを使用するように設定されます)。
- ボットで複数のセキュアセッションを並列で実行する場合、ターミナルサーバーソフトウェアがボットのコンピューターにインストールされていることを確認します。

### [](#ファイルシステム権限要件)ファイルシステム権限要件

RPA Bot には、その機能にとって重要ないくつかのフォルダーへの完全な更新アクセス権が必要です。セットアッププロセス中およびその後の RPA Bot の実行中に問題が発生しないように次のことを確認してください。

- RPA Bot を管理者としてインストールする
    
    セットアップファイルを管理者として実行しない場合、インストールプロセスが正常に終了しない可能性があります。これが発生した場合は、必ずセットアップファイルを管理者として実行して RPA Bot を再インストールします。
- RPA Bot には、次のフォルダーとサブフォルダーおよびそれらの内部のファイルに対する完全な更新アクセス権があります。
    
    - `C:\Program Files\Mulesoft\RPABot`
    - `C:\ProgramData\Mulesoft\RPABot`
- 使用している環境で RPA プロセスの実行はブロックされていません。
    
    オペレーティングシステムにより特定のファイルの実行がブロックされる可能性があります。RPA Bot ホームディレクトリとそのサブフォルダー内のすべての実行可能 (​`.exe`​) ファイルを実行できることを確認します。

### [](#インターネットルート要件)インターネットルート要件

RPA Manager と通信するには、RPA Bot では、RPA Bot コンフィグレーターポップアップで次のインターネットルートを ​**\[RPA Manager to connect (接続する RPA Manager)\]**​ 項目に入力する必要があります。

- `+ https://[対象のサブドメイン]​.rpa.mulesoft.com+`

また、内部で使用されている URL ​`https://*.cloudfront.net`​ も開く必要があります。通常、これは、ネットワークチームまたはセキュリティチームによって実行されます。

RPA Bot コンフィグレーターポップアップについての詳細は、​[「RPA Bot の設定」](https://docs.mulesoft.com/jp/rpa-bot/1.1/configuration#common-settings)​を参照してください。

## [](#互換性)互換性

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アプリケーション</th>
<th class="tableblock halign-left valign-top">バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Builder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6.1.1 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Recorder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6.0.0 以降</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [RPA Bot のインストール](https://docs.mulesoft.com/jp/rpa-bot/1.1/installation)