---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 80f63cc01de2e55ecfb975c0a5d56a098d0737906e5e72cf804a24b08ee1800f
title: ペイロードストレージが適切に設定されていないため、このメッセージフローをデプロイできない
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/ts-payload-not-configured.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/ts-payload-not-configured
source_site: docs.mulesoft.com
content_type: documentation
content_hash: df69df24f6d3679934275f937e23e33e63fc3934e082698764404f96c2f1421d
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# ペイロードストレージが適切に設定されていないため、このメッセージフローをデプロイできない

## [](#原因)原因

ペイロードストレージが設定されていません。

## [](#解決策)解決策

ペイロードストレージが設定されている場合は、アクティブであることを確認してください。

1. Anypoint Partner Manager で、自分の ​`hostname`​ プロファイルを選択します。
2. \[Payload storage (ペイロードストレージ)\] までスクロールダウンして、​**\[Edit (編集)\]**​ をクリックします。
3. ペイロードストレージ設定と状況を確認します。
4. ペイロードストレージが設定されていない場合は、[ペイロードストレージ API の設定](https://docs.mulesoft.com/jp/partner-manager/latest/setup-payload-storage-API)の説明に従って設定してください。