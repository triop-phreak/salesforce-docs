---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4e4f2b00bb2204ba65758c4b57e4bd78813151f99a54fa4db75f02b7b9c781e2
title: API 仕様プロジェクトの Exchange ファイルの編集
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/edit-exchange-json-file.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/edit-exchange-json-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c0d6410abe5341b8e4f66dd843985a82065ee659eee848c2bd51ecdedea2c131
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# API 仕様プロジェクトの Exchange ファイルの編集

Anypoint Studio では API 仕様プロジェクトの ​`exchange.json`​ ファイルを編集できます。​`exchange.json`​ ファイルには、Anypoint Exchange で API アセットを記述するために必要なメタデータが含まれます。

`exchange.json`​ ファイルを編集する手順は、次のとおりです。

1. \[Project Explorer\] ビューで API 仕様プロジェクトから該当のファイルを選択します。
    
    ![\[Package Explorer\] ビューに表示された Exchange.json ファイル](_images/exchange-json-package-explorer.png)
2. エディターを使用して ​`exchange.json`​ ファイルの値を更新します。
    
    ![Exchange.json エディタービュー](/mulesoft/current/ja-jp/studio/7.x/_images/exchange-json-studio-editor.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>1 番目の項目の ​<strong>[Name (名前)]</strong>​ は API 仕様アセットのアーティファクト名のため編集できません。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>2 番目の項目の ​<strong>[Main file (メインファイル)]</strong>​ を使用して、API 仕様アセットのメインファイルを選択します。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td>3 番目の項目の ​<strong>[Artifact ID (アーティファクト ID)]</strong>​ は API 仕様アセットのアーティファクト ID のため編集できません。</td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td>4 番目の項目の ​<strong>[Group ID (グループ ID)]</strong>​ は API 仕様アセットのグループ ID のため編集できません。</td></tr><tr><td><i class="conum" data-value="5"></i><b>5</b></td><td>5 番目の項目の ​<strong>[Asset Version (アセットバージョン)]</strong>​ を使用して、API 仕様アセットバージョンを更新します。</td></tr><tr><td><i class="conum" data-value="6"></i><b>6</b></td><td>6 番目の項目の ​<strong>[API Version (API バージョン)]</strong>​ を使用して、API 仕様アセットの API バージョンを選択します。</td></tr><tr><td><i class="conum" data-value="7"></i><b>7</b></td><td>緑のプラスアイコンを使用して、新しい連動関係を API 仕様アセットに追加します。</td></tr></tbody></table>

また、エディターの ​**exchange.json**​ タブを選択して、​`exchange.json`​ ファイルの XML を編集することもできます。

![exchange json editor](/mulesoft/current/ja-jp/studio/7.x/_images/exchange-json-editor.png)

## [](#関連情報)関連情報

- [Design Center との API 仕様の同期](https://docs.mulesoft.com/jp/studio/7.x/sync-api-projects-design-center)
- [プロジェクトの API 仕様の更新](https://docs.mulesoft.com/jp/studio/7.x/sync-update-api-spec)
- [Exchange への API プロジェクトのパブリッシュ](https://docs.mulesoft.com/jp/studio/7.x/publish-api-project-to-exchange)