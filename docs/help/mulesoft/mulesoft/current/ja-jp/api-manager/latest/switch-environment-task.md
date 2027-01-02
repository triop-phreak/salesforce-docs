---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1aa9c499851535ec9af60ce88b191400178a66b62887fb9a0d813401dd1a6b3d
title: 環境の切り替え
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/switch-environment-task.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/switch-environment-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 376e80b550358ace4bd475153551f59cbd4eeffc747bd27852311489c559f6dd
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# 環境の切り替え

この手順では、組織に複数の環境を追加済みであることを前提とし、API を環境間で切り替える方法について説明します。環境が追加されていない場合は、切り替えようとするときに環境が表示されません。\[Exception: The Unclassified environment (例外: 未分類の環境)\] が表示される場合があります。以前のバージョンの API Manager から API をアップグレードした場合は、API が未分類の環境にある可能性があります。これらの API を分類する必要があります。下記のリンクを参照してください。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>API Manager では、設計環境への切り替えはできません。</p>
</div>
</td>
</tr>
</tbody></table>

この手順は、​**\[Access Management (アクセス管理)\]**​ > ​**\[Environments (環境)\]**​ > ​**\[Add Environment (環境を追加)\]**​ で複数の環境を追加したことを前提とします。

1. API Manager で環境コントロールをクリックします。次の例では、このコントロールに「SANDBOX」という表示ラベルが付いています。
    
    ![環境 Sandbox が選択された 「API Manager」 の 「API Administration (API 管理)」。](/mulesoft/current/ja-jp/api-manager/latest/_images/environment3.png)
2. \[Switch Environment (環境を切り替え)\] で、表示された使用可能な環境のいずれかを選択します。
3. **\[Switch (切り替え)\]**​ をクリックします。

## [](#関連情報)関連情報

- [環境](https://docs.mulesoft.com/jp/access-management/environments)
- [API Manager における環境への API インスタンスの分類](https://docs.mulesoft.com/jp/api-manager/latest/classify-api-task)