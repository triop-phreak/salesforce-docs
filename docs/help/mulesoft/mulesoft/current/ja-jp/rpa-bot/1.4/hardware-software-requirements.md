---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 284efc63732cdc4bd7128511b66aa003c3852b73e1f6a764600e36fb9faee530
title: ハードウェアおよびソフトウェアの要件
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-bot/1.4/hardware-software-requirements.md
canonical_url: https://docs.mulesoft.com/jp/rpa-bot/1.4/hardware-software-requirements
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 556ba3323516fbf8ca362f13abb7eeb0a40670ab0e57809eb8c6e08386dc402f
description: MuleSoft Documentation Site
products:
  - RPA Bot
release: "1.4"
latest: false
---
# ハードウェアおよびソフトウェアの要件

RPA Bot をインストールする前に、環境がハードウェアおよびソフトウェアの最小要件を満たしていることを確認してください。

## [](#ハードウェア要件)ハードウェア要件

- 最適なパフォーマンスを得るには、RPA Bot を専用のコンピューターで実行してください。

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

### [](#システム設定)システム設定

- ディスプレイ解像度:
    
    - 最小: 1280 x 1080
    - 推奨: Full HD 1080p (1920 × 1080) 以上
- 画面上のテキストや他の項目の​`カスタムスケーリング`​: 100%
- `ClearType`​: オフ

### [](#セキュアセッションテクノロジーの要件)セキュアセッションテクノロジーの要件

セキュアセッションは、バックグラウンドで実行され、ボットのみがアクセスできる非表示デスクトップセッションです。 セキュアセッションを使用する利点の 1 つは、ボットが自身を増殖させて複数のプロセスインスタンスを並列実行できることです。

セキュアセッションを使用するには、すべての前提条件が満たされ、すべての責任者に通知されている必要があります。

- RPA Bot サービスは、デフォルトでは​`ローカルシステム`​アカウントで実行されます。
    
    - 別のアカウントを使用する場合は、そのアカウントが Windows サービスを実行する権限を持っていることを確認してください。
- RPA Bot サービスは、同じコンピューターまたは同じドメイン内のユーザーアカウントでプロセスを実行します。
    
    - ローカルユーザーとドメインユーザー、そして人間ユーザーとボットユーザーを区別できるように、専用アカウントとユーザー名スキームを使用してください。
    - ボットがプロセスを実行するために使用するユーザーアカウントは、​`リモートデスクトップユーザー`​グループに属し、ローカルループバックアドレス 127.0.0.2 経由でローカル RDP セッションを確立する権限を持っている必要があります。
- ボットが 1 つ以上 (Windows 10 と Windows 11)、または 2 つ以上 (Windows Server) のセキュアセッションを同時に実行できるようにするには、ボットがインストールされているコンピューターに、十分な数のライセンスユーザーを持つターミナルサーバーソフトウェアがインストールされていることを確認してください。コンピューターには、複数のプロセスを同時に実行できる十分なリソース (セッションあたり 2 GB 以上の RAM) が必要です。
- ライセンスされているセキュアセッションが 1 つしかないボットで実行設定をデプロイする場合は、その前に、セッションを切断せずに指定されたユーザーをサインアウトしてください。
    
    - ライセンスされているセキュアセッションが 1 つあるボットでプロセスが実行されるコンピューターにはサインインしないでください。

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

RPA Bot コンフィグレーターポップアップについての詳細は、​[「RPA Bot の設定」](https://docs.mulesoft.com/rpa-bot/latest/configuration#common-settings)​を参照してください。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">6.4.0 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Recorder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6.4.0 以降</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [RPA Bot のインストール](https://docs.mulesoft.com/jp/rpa-bot/1.4/installation)