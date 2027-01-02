---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 389851d5180db1938e94c5d3bdebc94eef2f9f82d6cbb3a6ed42a26794a0a992
title: Chatter フィード追跡の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-experience-hub/configuring-chatter-feed.md
canonical_url: https://docs.mulesoft.com/jp/api-experience-hub/configuring-chatter-feed
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 88939d5e1d3035caea9c01301228673b9d90d18bf366b98400393040f0f7c468
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
# Chatter フィード追跡の設定

ポータルコミュニティと交流するには、Chatter フィード追跡を追加します。Chatter 追跡を使用すると、ポータルメンバーは API に関するディスカッションを作成し、リアルタイムの最新情報や通知を取得し、エキスパートにアドバイスを求め、関連するディスカッションを確認することができます。

既存の API Portal の場合、エクスペリエンスビルダーを使用してフィードおよびフィードパブリッシャーコンポーネントを手動で追加する必要があります。

## [](#フィード追跡を有効にする)フィード追跡を有効にする

1. Salesforce で ​**\[設定\]**​ をクリックします。
2. **\[クイック検索\]**​ ボックスに​**「フィード追跡」**​と入力し、​**\[フィード追跡\]**​ をクリックします。
3. **\[Community Asset (コミュニティアセット)\]**​ を選択し、​**\[フィード追跡の有効化\]**​ を選択します。
4. **\[保存\]**​ をクリックします。

## [](#既存の-api-portal-のフィードコンポーネントを追加する)既存の API Portal のフィードコンポーネントを追加する

既存のポータルのフィードコンポーネントを追加する手順は、次のとおりです。

1. ビルダーに移動します。
2. **\[プレビュー\]**​ モードで、​**\[API Details (API 詳細)\]**​ ページの ​**\[ビルダーに戻る\]**​ をクリックします。
3. **\[コンポーネント\]**​ をクリックし、​**\[タブのレイアウト (新規)\]**​ コンポーネントをクリックします。
4. **\[タブのレイアウト (新規)\]**​ ダイアログで、​**\[追加\]**​ をクリックします。
5. **\[タブ名\]**​ 項目に、​**「Feedback and discussions」**​ (フィードバックとディスカッション) またはタブの任意の名前を入力し、​**\[保存\]**​ をクリックします。
6. **\[保存\]**​ をクリックします。
7. **\[コンポーネント\]**​ をクリックし、​**\[検索\]**​ ボックスに​**「フィード」**​と入力します。
8. **\[Feedback and discussions (フィードバックとディスカッション)\]**​ の ​**\[タブのレイアウト (新規)\]**​ に ​**\[フィード\]**​ コンポーネントと ​**\[フィードパブリッシャー\]**​ コンポーネントをドラッグします。

## [](#関連情報)関連情報

- [フィードコンポーネントを設定する](https://docs.mulesoft.com/jp/api-experience-hub/common-builder-customizations#configure-feed-component)
- [フィードパブリッシャーコンポーネントを設定する](https://docs.mulesoft.com/jp/api-experience-hub/common-builder-customizations#configure-feed-publisher-component)