---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1a308478c18af944a17f561083080636baa4ae0c09a5ef811ca5393c9298c444
title: ドキュメントページの破損した画像
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-community-manager/troubleshooting-broken-images-on-documentation-pages.md
canonical_url: https://docs.mulesoft.com/jp/api-community-manager/troubleshooting-broken-images-on-documentation-pages
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fde1a23c45e93be2096cf851a07e32c901e8fa5009fa4d57b772cf9c8747326e
description: MuleSoft Documentation Site
products:
  - API コミュニティマネージャー
latest: true
---
# ドキュメントページの破損した画像

マークダウンエディターで Exchange にアップロードされた画像は、Exchange に保存されます。

コミュニティの API ドキュメントページに破損した画像が表示され、Exchange の API ドキュメントページにはその画像が正しく表示される場合、次の手順に従います。

1. 画像が Exchange に保存されている場合、Exchange API バージョンアセットを公開し、コミュニティで画像を表示できるようにします。
2. S3 や Dropbox など、Exchange 以外の Web の場所に画像が保存されている場合、次の手順に従います。
    
    1. Salesforce の \[設定\] を開きます。
    2. コミュニティのコンテンツセキュリティポリシー (CSP) 信頼済みサイトリストを開きます。
    3. リストに画像サイトドメインが含まれていることを確認します。
    4. 一部のファイル共有サービスは複数のリダイレクトを介して URL を解決するため、リストに最終 URL のドメインが含まれていることを確認します。

コミュニティのコンポーネントまたはページのコンテンツがコンテンツセキュリティポリシーによってブロックされているかどうかを確認するには、次の手順に従います。

1. API コミュニティマネージャーコントロールパネルを開きます。
2. **\[Community Builder (コミュニティビルダー)\]**​ をクリックします。
3. **\[プレビュー\]**​ をクリックします。
4. コンテンツが含まれるページを開きます。

コミュニティページを表示するときにブラウザーが読み込む URL を調べるには、ブラウザー開発者ツールを使用します。