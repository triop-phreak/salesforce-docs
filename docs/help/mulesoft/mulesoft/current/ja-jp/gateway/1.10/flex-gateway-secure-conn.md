---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8547a423c5d635f0719d96354bd05937ad8a20f37c792728f0e8eee0f36fd34d
title: 管理 Flex Gateway と接続モードでのポリシーの適用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-gateway-secure-conn.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-gateway-secure-conn
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b95172aa06367eb820bd1dedd9f872dc457297bde2cf3bfd0c18ac9cb36988dd
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# 管理 Flex Gateway と接続モードでのポリシーの適用

管理 Flex Gateway と接続モードで実行されている Flex Gateway では、​**API Manager**​ を使用してインバウンドおよびアウトバウンドポリシーを適用します。Flex Gateway によって提供されるポリシーについては、​[インバウンドポリシーディレクトリ](https://docs.mulesoft.com/jp/gateway/1.10/policies-included-directory) and [アウトバウンドポリシーディレクトリ](https://docs.mulesoft.com/jp/gateway/1.10/policies-outbound-directory)​を参照してください。

## [](#インバウンドポリシーを適用する)インバウンドポリシーを適用する

1. **\[Anypoint Platform\] > \[API Manager\]**​ に移動します。
2. **\[API Administration (API 管理)\]**​ で、ポリシーを適用する API の名前をクリックします。
3. サイドナビゲーションメニューから、​**\[Policies (ポリシー)\]**​ をクリックします。
4. **\[+ Add policy (+ ポリシーを追加)\]**​ をクリックします。
5. 適用するポリシーを選択します。
6. 必須のパラメーターを設定します。
    
    ポリシー設定パラメーターについては、[インバウンドポリシーディレクトリ](https://docs.mulesoft.com/jp/gateway/1.10/policies-included-directory)を参照してください。
7. 必要に応じて、​**\[Advanced options (詳細オプション)\]**​ を設定します。
8. **\[Apply (適用)\]**​ をクリックします。

ポリシーは、デフォルトで API 全体に適用することも、API 内の特定のメソッドやリソースに適用することもできます。

## [](#アウトバウンドポリシーを適用する)アウトバウンドポリシーを適用する

1. **\[Anypoint Platform\] > \[API Manager\]**​ に移動します。
2. **\[API Administration (API 管理)\]**​ で、ポリシーを適用する API の名前をクリックします。
3. サイドナビゲーションメニューから、​**\[Policies (ポリシー)\]**​ をクリックします。
4. **\[Outbound policies (アウトバウンドポリシー)\]**​ タブをクリックします。
5. **\[+ Add outbound policy (+ アウトバウンドポリシーを追加)\]**​ をクリックします。
6. ポリシーを適用する ​**\[Upstream (アップストリーム)\]**​ を選択します。
7. 追加のアップストリームにポリシーを適用するには、​**\[Add upstream (アップストリームを追加)\]**​ をクリックして追加のアップストリームを選択します。ポリシーを適用するすべてのアップストリームでこの手順を繰り返します。
8. **\[Next (次へ)\]**​ をクリックします。
9. 適用するポリシーを選択します。
10. 必須のパラメーターを設定します。
    
    ポリシー設定パラメーターについては、[アウトバウンドポリシーディレクトリ](https://docs.mulesoft.com/jp/gateway/1.10/policies-outbound-directory)を参照してください。
11. 必要に応じて、​**\[Advanced options (詳細オプション)\]**​ を設定します。
12. **\[Apply (適用)\]**​ をクリックします。

ポリシーは、デフォルトでアップストリーム全体に適用することも、アップストリームの特定のメソッドやリソースに適用することもできます。

## [](#関連情報)関連情報

- [Flex Gateway の概要](https://docs.mulesoft.com/jp/gateway/1.10/)
- [自己管理 Flex Gateway の使用開始](https://docs.mulesoft.com/jp/gateway/1.10/flex-gateway-getting-started)