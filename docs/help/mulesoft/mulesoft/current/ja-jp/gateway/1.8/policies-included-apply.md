---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 838fc039e925e9b6ef1e125d010bc589222512a40508587da8753298afc0520b
title: ポリシーの適用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.8/policies-included-apply.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.8/policies-included-apply
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b1f99d9df026089ba772d2397a4ad9e643b282348c5ef6da7333788fae78f9da
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.8"
latest: false
---
# ポリシーの適用

接続モードで実行されている Flex Gateway では、API Manager を介して内部ポリシーを適用します。

1. **\[Anypoint Platform\] > \[API Manager\]**​ に移動します。
2. **\[API Administration (API 管理)\]**​ で、ポリシーを適用する API の名前をクリックします。
3. 左側のナビゲーションメニューから、​**\[Policies (ポリシー)\]**​ をクリックします。
4. **\[+ Add policy (+ ポリシーを追加)\]**​ をクリックします。
5. 適用するポリシーを選択します。
6. 必須の設定パラメーターを設定します。
    
    ポリシー設定パラメーターについては、​[「内部ポリシーディレクトリ」](https://docs.mulesoft.com/jp/gateway/1.8/policies-included-directory)​を参照してください。
7. **\[Apply (適用)\]**​ をクリックします。

ポリシーは、API 全体 (デフォルト) または API の特定のメソッドやリソースに適用できます。