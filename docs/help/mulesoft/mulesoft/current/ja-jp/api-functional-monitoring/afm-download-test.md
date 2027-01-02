---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b50337199de85d8905d267121f0de5c3e4a14ddf1b61a869ee7122dc6ba66228
title: 監視のダウンロード
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-functional-monitoring/afm-download-test.md
canonical_url: https://docs.mulesoft.com/jp/api-functional-monitoring/afm-download-test
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 796ea2466100fa42aa18a93fdf0bce0f5c91af68b74a6d52bb349e63f01f481d
description: MuleSoft Documentation Site
products:
  - API 機能監視
latest: true
---
# 監視のダウンロード

監視をダウンロードして、コンピューターで監視を変更できます。次に、BAT CLI を使用して監視を実行するか、監視を API 機能監視のオンラインインターフェースにアップロードできます。

初めて監視を手動で記述する場合、監視をダウンロードしてその構造を確認し、ファイルのコンテンツを参照できます。得た知識は、独自の監視を記述するのに役立ちます。

## [](#監視のダウンロード)監視のダウンロード

1. ダウンロードする監視を選択します。
2. 監視をクリックすると、監視の詳細ページが表示されます。
3. 監視を BAT ソースとしてダウンロードするには、​**\[More (その他)\]**​ (​![afm ui more button](/mulesoft/current/ja-jp/api-functional-monitoring/_images/afm-ui-more-button.png)​) > ​**\[Download Monitor (監視をダウンロード)\]**​ をクリックします。
    
    次の命名規則で ZIP ファイルがダウンロードされます。
    
    `<your Anypoint Platform group ID>​_<the name of the monitor>_​<the test version>.zip`