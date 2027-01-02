---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3aa17c831b8e2aeeedf37b04930726afc0cde2d47add23a05fdcef5afba453ef
title: トランスミッションの TA1 肯定応答がない
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/ts-no-T1-acks.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/ts-no-T1-acks
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bd42918605d22860eac6fe68fa267e41a9cd85492765ef90174a889a3641b95a
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# トランスミッションの TA1 肯定応答がない

Anypoint Partner Manager は、そのように設定されている場合、受信したトランスミッションについて TA1 肯定応答を送信します。 パートナーから連絡を受け、TA1 肯定を受信していないと伝えられる場合もあります。

## [](#原因)原因

次のいずれかの状況でこのようなエラーが発生する可能性があります。

- パートナーの X12 設定が TA1 をパートナーに送信し返すように設定されていない。
- TA1 を送信し返すエンドポイントの設定が間違っている。

## [](#解決策)解決策

TA1 の設定を受信していない場合、次の設定を確認してください。

1. Anypoint Partner Manager 環境 (Sandbox または本番環境) 内で、​**\[Partners (パートナー)\]**​ および ​**\[Receive from <Partner\_Name> (<パートナー名> から受信)\]**​ を選択します。
2. \[Validation (検証)\] 設定と \[Acknowledgment (肯定応答)\] 設定までスクロールして ​**\[X12\]**​ をクリックします。
3. \[Acknowledgements (肯定応答)\] セクション内で、​_\[Send TA1 for each transmission from <partner name> (<パートナー名> からの各トランスミッションについて TA1 を送信)\]_​ のオプションが選択されていることを確認します。
4. [\[Endpoints (エンドポイント)](https://docs.mulesoft.com/jp/partner-manager/latest/endpoints)\]​ で肯定応答エンドポイントを設定します。
5. 完了したら、​**\[Save (保存)\]**​ をクリックします。

これにより、特定のパートナーから受信したすべてのトランスミッションについて TA1 肯定応答が行われるようになります。