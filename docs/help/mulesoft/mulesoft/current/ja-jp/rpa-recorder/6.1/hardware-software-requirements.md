---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: da9fcb83372e3a566cf0c990e38423823337d996f7f0a8a0e580f4a0bd840c25
title: ハードウェアおよびソフトウェアの要件
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-recorder/6.1/hardware-software-requirements.md
canonical_url: https://docs.mulesoft.com/jp/rpa-recorder/6.1/hardware-software-requirements
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 01314bdf6d564e3163453849a584b8da0208cba1935f61addef36cea172b3211
description: MuleSoft Documentation Site
products:
  - RPA Recorder
release: "6.1"
latest: false
---
# ハードウェアおよびソフトウェアの要件

RPA Recorder を使用する前に、お使いの環境が最小限のハードウェアおよびソフトウェア要件を満たしていることを確認してください。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">5GB のディスク領域</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10GB (SSD) のディスク領域</p></td>
</tr>
</tbody>
</table>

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

### [](#推奨されるシステム設定)推奨されるシステム設定

- ディスプレイ解像度: Full HD 1080p (1920 × 1080) 以上

### [](#ファイルシステム権限要件)ファイルシステム権限要件

RPA Recorder は、動作に必要なフォルダーへの完全な書き込みアクセス権を必要とします。設定プロセス中とその後の RPA Recorder の実行中に問題が発生しないように、以下を守ってください。

- RPA Recorder をシステム管理者としてインストールする
    
    セットアップファイルを管理者として実行しない場合、インストールプロセスが正常に終了しない可能性があります。この場合は、設定ファイルをシステム管理者として実行して、RPA Recorder を再インストールしてください。
- RPA Recorder が次のフォルダーとこれらのサブフォルダーおよびファイルに対して、完全な書き込みアクセス権を持っている
    
    - `C:\Program Files\MuleSoft\RPARecorder`
    - `C:\RPARecorder`
- 使用している環境で RPA プロセスの実行はブロックされていません。
    
    オペレーティングシステムにより特定のファイルの実行がブロックされる可能性があります。RPA Recorder のホームディレクトリとそのサブフォルダーにあるすべての実行ファイル (​`.exe`​ ファイル) の実行が許可されていることを確認してください。

## [](#関連情報)関連情報

[RPA Recorder のインストールと起動](https://docs.mulesoft.com/jp/rpa-recorder/6.1/getting-started)