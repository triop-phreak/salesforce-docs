---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8731b7ad8c1fe030d0e5d952bf6c1f87640b942b2fc9194d49e4a5249122e964
title: Exchange への API プロジェクトのパブリッシュ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/publish-api-project-to-exchange.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/publish-api-project-to-exchange
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d2774b2fbb165bf158645ffc2bcb1e1033d76ee312fe6bf3b7845c23d700cbb9
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Exchange への API プロジェクトのパブリッシュ

API プロジェクトを API 仕様の新しいバージョンとして Exchange にパブリッシュできます。

API プロジェクトを API として Exchange にパブリッシュする手順は、次のとおりです。

1. \[Package Explorer\] ビューで API 仕様プロジェクトを右クリックして、​**\[Manage API Specification (API 仕様を管理)\]**​ > ​**\[Publish to Exchange (Exchange にパブリッシュ)\]**​ を選択します。
    
    ![publish api project to exchange](/mulesoft/current/ja-jp/studio/7.x/_images/publish-api-project-to-exchange.png)
2. Exchange アセットにする API の次のプロパティを設定します。
    
    ![configure api spec](/mulesoft/current/ja-jp/studio/7.x/_images/configure-api-spec.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><strong>[Specification name (仕様名)]</strong>​ には、API の名前を入力します。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><strong>[Artifact ID (アーティファクト ID)]</strong>​ には、API アーティファクトの名前を入力します。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td><strong>[Group ID (グループ ID)]</strong>​ では、API アーティファクトが属するグループ ID を選択します。</td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td><strong>[Assert Version (アセットバージョン)]</strong>​ には、API アセットのバージョンを入力します。</td></tr><tr><td><i class="conum" data-value="5"></i><b>5</b></td><td><strong>[API Version (API バージョン)]</strong>​ には、API 仕様のバージョンを入力します。</td></tr></tbody></table>

1. **\[Finish (完了)\]**​ をクリックします。