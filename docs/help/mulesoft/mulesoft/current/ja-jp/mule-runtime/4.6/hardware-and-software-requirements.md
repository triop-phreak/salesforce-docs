---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2c23460d8bbe4cf04fb279b9a1e65dd3281f530f19e0a7fe89c520fa183f6520
title: ハードウェアおよびソフトウェアの要件
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.6/hardware-and-software-requirements.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.6/hardware-and-software-requirements
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e5f4109c9b1c32b7270889c2f8924987a4006990d27870b178a84a325e060c90
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.6"
latest: false
---
# ハードウェアおよびソフトウェアの要件

Mule をオンプレミスでインストールして実行する場合は、インストール前にハードウェアとソフトウェアの最小要件を確認します。

## [](#最小ハードウェア要件)最小ハードウェア要件

- 2 GHz の CPU または仮想環境の 1 仮想 CPU。
- 1 GB の RAM。
- 4 GB のストレージ。

レイテンシー要件と、アプリケーションで処理する同時メッセージのサイズおよび数に合わせて、RAM を調整します。

Mule では、x86 および x64 アーキテクチャがサポートされています。

## [](#必須ソフトウェア)必須ソフトウェア

Mule をインストールする前に、サポートされているバージョンの Java を使用していることを確認してください。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 15%;">
<col style="width: 85%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ソフトウェア</th>
<th class="tableblock halign-left valign-top">バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JDK</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JDK 1.8.0、JDK 11、JDK 17</p>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">別の JDK を実行することもできますが、その JDK が原因で問題が発生した場合、MuleSoft は修正のためのサポートを提供したり、対応策を講じたりすることはありません。</td></tr></tbody></table>

## [](#サポート対象のソフトウェア)サポート対象のソフトウェア

Mule は、サポート対象の JDK から Java Runtime Environment (JRE) を実行するすべてのオペレーティングシステムでサポートされます。

### [](#テスト済みソフトウェア)テスト済みソフトウェア

Mule Runtime Engine は、次のソフトウェアおよびオペレーティングシステムに対する機能テストに合格しました。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 15%;">
<col style="width: 85%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ソフトウェア</th>
<th class="tableblock halign-left valign-top">バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>OS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MacOS 10.15、HP-UX 11i V3、AIX 7.2、Windows Server 2019、Windows 10、Solaris 11.3、Red Hat Enterprise Linux 9.4、Ubuntu Server 20.04</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JDK</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Adoptium OpenJDK ディストリビューション</p>
</div></div></td>
</tr>
</tbody>
</table>

このバージョンの Mule Runtime Engine は Runtime Manager エージェントプラグインバージョン 2.4.21 にバンドルされています。Runtime Manager エージェントの互換性については、​[Runtime Manager エージェントのリリースノート](https://docs.mulesoft.com/jp/release-notes/runtime-manager-agent/runtime-manager-agent-release-notes)​を参照してください。

## [](#関連情報)関連情報

- [Anypoint Platform PCE の前提条件](https://docs.mulesoft.com/private-cloud/latest/install-checklist)