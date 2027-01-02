---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 266267d9b9fc3ef7e32d2302871488a6388f8718cdf840cade24e435138ec8c1
title: Studio でのプラットフォームコンテンツの問題のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/faq-default-browser-config.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/faq-default-browser-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a8544fef6937295a119567dad29cef088a6e1c422db62bacd944edd9db67852a
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Studio でのプラットフォームコンテンツの問題のトラブルシューティング

Anypoint Studio はシステムのデフォルトレイアウトエンジンを使用して Anypoint Platform UI を表示します。

アプリケーションを Anypoint Platform にデプロイするときの Runtime Manager UI や、プロジェクトのアセットを参照するときの Exchange など、Web コンテンツの視覚化で問題が発生した場合、Mozilla/XULRunner ランタイム環境を Web UI の基礎レンダラーとして使用するように Studio を設定します。

- [Windows](https://docs.mulesoft.com/jp/studio/7.x/studio-xulrunner-wx-task)
- [Linux](https://docs.mulesoft.com/jp/studio/7.x/studio-xulrunner-lnx-task)
- [MacOS](https://docs.mulesoft.com/jp/studio/7.x/studio-xulrunner-unx-task)

## [](#関連情報)関連情報

- この設定についての詳細は、 [Eclipse ドキュメントリソース](https://www.eclipse.org/swt/faq.php#howusemozilla)​を参照してください。