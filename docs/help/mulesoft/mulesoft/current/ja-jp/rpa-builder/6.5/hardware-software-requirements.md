---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 625d4adc1fdfb451b4f1597f3b152d01dadc865a671458a9ff148c938aa14b7a
title: ハードウェアおよびソフトウェアの要件
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/hardware-software-requirements.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/hardware-software-requirements
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 630ff7443150d17ab232974b8b872c2debbd1f9b4b2bce03399e11357b8b3497
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# ハードウェアおよびソフトウェアの要件

RPA Builder を使用する前に、環境がハードウェアおよびソフトウェアの最小要件を満たしていることを確認してください。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">デュアルコア 2 GHz CPU (MMX/SSE 互換)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4 GB の RAM</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 GB の RAM</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">30GB のディスク領域</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30GB (SSD) のディスク領域</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">グラフィックアクセラレーターカード</p></td>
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
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4.8</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">オペレーティングシステム</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Unresolved include directive in modules/ROOT/pages/_partials/hard-soft-requirements.adoc - include::rpa-home::partial$windows-versions-support.adoc[]</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Java</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>次のいずれか</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Java Runtime Environment 11 (JRE、64 ビットバージョン) 以上</p>
</li>
<li>
<p>Adoptium 11 (JRE、64 ビットバージョン) 以上</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

### [](#ファイルシステム権限要件)ファイルシステム権限要件

RPA Builder には、その機能にとって重要なフォルダーへの完全な更新アクセス権が必要です。セットアッププロセス中およびその後の RPA Builder の実行中に問題が発生しないように次のことを確認してください。

- RPA Builder を管理者としてインストールする
    
    セットアップファイルを管理者として実行しない場合、インストールプロセスが正常に終了しない可能性があります。これが発生した場合は、必ずセットアップファイルを管理者として実行して RPA Builder を再インストールします。
- RPA Builder には、次のフォルダーとサブフォルダーおよびそれらの内部のファイルに対する完全な更新アクセス権があります。
    
    - `C:\Users\<USERNAME>\Documents\Mulesoft`
    - `C:\Users\Public\Documents\Mulesoft`
    - `C:\Users\<USERNAME>\AppData\Local\MuleSoft_LLC`
    - `C:\Users\<USERNAME>\AppData\Roaming\MuleSoft`
    - `C:\ProgramData\Mulesoft\RPABuilder\Cache`
- 使用している環境で RPA プロセスの実行はブロックされていません。
    
    オペレーティングシステムにより特定のファイルの実行がブロックされる可能性があります。RPA Builder ホームディレクトリとそのサブフォルダー内のすべての実行可能 (​`.exe`​) ファイルを実行できることを確認します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Recorder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6.4.0 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Bot</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.0 以降</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [RPA Builder のインストールと設定](https://docs.mulesoft.com/jp/rpa-builder/6.5/install-and-configure)