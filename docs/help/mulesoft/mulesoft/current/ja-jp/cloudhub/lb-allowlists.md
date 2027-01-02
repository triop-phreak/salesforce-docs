---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 900c2a2d33a8c4407ce993f8e52b4b82f25df9e4c6263dfd7618387ebbac2c8b
title: 専用ロードバランサーの許可リスト
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/lb-allowlists.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/lb-allowlists
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 57e11c4c987b734384b9c73d094c88c5a8dc252fc7617aa1344468b609cf7ab1
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# 専用ロードバランサーの許可リスト

IP アドレスによる専用ロードバランサー (DLB) へのアクセスを許可するには、それらの IP アドレスを DLB の許可リストに CIDR 表記で追加する必要があります。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">許可リストは、CN 証明書レベルではなく、ロードバランサーレベルのインバウンド接続でのみ動作します。</td></tr></tbody></table>

許可リストに登録した IP アドレスは、DLB を作成するときに追加するか、または Runtime Manager やコマンドラインインターフェースを使用して既存の DLB に追加できます。

## [](#dlb-許可リストエントリの制限)DLB 許可リストエントリの制限

DLB 許可リストに追加できる IP アドレスエントリの最大数は、HTTP 要求を受信したときの DLB の動作を指定する DLB 設定のインバウンド HTTP モード設定によって異なります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">インバウンド HTTP モード</th>
<th class="tableblock halign-left valign-top">許可リストエントリの最大数</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Off (オフ)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>240</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>On (オン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>120</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Redirect (リダイレクト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>120</p>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">DLB 許可リストのエントリ数が 120 を超えると、HTTP モードを ​<strong>[On (オン)]</strong>​ に設定できなくなります。</td></tr></tbody></table>

## [](#既存の-dlb-の許可リストに-ip-アドレスを追加する)既存の DLB の許可リストに IP アドレスを追加する

Runtime Manager を使用して DLB の許可リストに IP アドレスを追加する手順は、次のとおりです。

1. Anypoint Platform から ​**\[Runtime Manager\]**​ をクリックします。
2. **\[Load Balancers (ロードバランサー)\]**​ をクリックして、ロードバランサー名をクリックします。
3. **\[Allowlisted CIDRs (許可リストに登録されている CIDR)\]**​ タブで、​**\[Add New CIDR (新規 CIDR を追加)\]**​ をクリックします。
    
    ![ロードバランサーの設定ページの \*\[Add New CIDR (新規 CIDR を追加)\]\* オプション](_images/lb-allowlist-update.png)
    
    Figure 1. **\[Allowlisted CIDRs (許可リストに登録されている CIDR)\]**​ タブの ​**\[Add New CIDR (新規 CIDR を追加)\]**​ を示す矢印。
4. 有効な CIDR 形式で IP アドレスを入力します (例: `10.2.0.0/16`​)。
5. **\[Add To List (リストに追加)\]**​ をクリックします。
6. CIDR を削除する場合は、​**…​**​ アイコンにマウスポインターを置いて、ごみ箱アイコンを表示します。
7. **\[Apply Changes (変更を適用)\]**​ をクリックします。

CLI を使用して DLB の許可リストに IP アドレス範囲を追加するには、次のように入力します。

cloudhub load-balancer allowlist add myLB\_name myCIDRblock

IP アドレスは有効な CIDR 形式で指定されている必要があります (例: `10.2.0.0/16`​)。

許可リストから IP アドレスを削除するには、次のように入力します。

cloudhub load-balancer allowlist remove myLB\_name myCIDRblock

## [](#関連情報)関連情報

- [cloudhub load-balancer allowlist add](https://docs.mulesoft.com/jp/cloudhub/cloudhub-cli#cloudhub-load-balancer-allowlist-add)
- [cloudhub load-balancer allowlist remove](https://docs.mulesoft.com/jp/cloudhub/cloudhub-cli#cloudhub-load-balancer-allowlist-remove)
- [IPv4 CIDR ブロック](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing#IPv4_CIDR_blocks)
- [Runtime Manager でのロードバランサーの作成](https://docs.mulesoft.com/jp/cloudhub/)
- [Anypoint Platform CLI でのロードバランサーの作成](https://docs.mulesoft.com/jp/cloudhub/lb-create-cli)
- [内部ワーカー DNS と CloudHub の内部 DLB DNS](https://help.mulesoft.com/s/article/Internal-Worker-DNS-vs-Internal-DLB-DNS-in-CloudHub)