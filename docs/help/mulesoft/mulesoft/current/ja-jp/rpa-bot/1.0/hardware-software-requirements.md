---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3ee697f1d5549ececc97de5458a1dcaf07a96179647c52e67b4b43eb45ebf77f
title: ハードウェアおよびソフトウェアの要件
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-bot/1.0/hardware-software-requirements.md
canonical_url: https://docs.mulesoft.com/jp/rpa-bot/1.0/hardware-software-requirements
source_site: docs.mulesoft.com
content_type: documentation
content_hash: be4811f707f10e4bf39205c264eb05f42b084747e2f690ec383f17ac0e956966
description: MuleSoft Documentation Site
products:
  - RPA Bot
release: "1.0"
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
<p>次のいずれか</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Windows 8.1 / 10 / 11</p>
</li>
<li>
<p>Windows Server 2016 / 2019 / 2022</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

### [](#セキュアセッションテクノロジーの要件)セキュアセッションテクノロジーの要件

- セキュアセッションで使用される Windows ログインには ​`127.0.0.2`​ でローカル RDP セッションを開く権限が必要です。
- 64 ビットオペレーティングシステム。
- 複数のプロセスを同時に実行できる十分なリソースがある専用の Windows Server マシン (セッションあたり 2 GB 以上の RAM)

## [](#関連情報)関連情報

- [RPA Bot のインストール](https://docs.mulesoft.com/jp/rpa-bot/1.0/installation)