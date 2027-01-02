---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 55b81fcfd17f1792be92cfd29eebbb4ca1cffd3146057abae26dd9a6fbdf1094
title: 変換コードの個別ファイルへの移動 (Anypoint Studio)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.6/transform-move-transformations-separate-file-studio-task.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.6/transform-move-transformations-separate-file-studio-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c0d462d996a39c816a5bb0c52bcf0e438fc9d747e540512fdd4112de35035255
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.6"
latest: false
---
# 変換コードの個別ファイルへの移動 (Anypoint Studio)

デフォルトでは、Transform Message コンポーネントの DataWeave コードは Mule XML ファイル内に記述されます。このコードを個別のファイル (​`.dwl`​) に記述して、XML から参照することもできます。これらのファイルは、ビルド時に Mule アプリケーションと一緒にバンドルされます。

DataWeave コードを ​`.dwl`​ ファイルにエクスポートするには次の手順を実行します。

1. **\[Edit Current Target (現在の対象を編集)\]**​ ボタンをクリックします。
    
    ![対象の編集](/mulesoft/current/ja-jp/mule-runtime/4.6/_images/dw-multiple-outputs-edit.png)
2. **\[File (ファイル)\]**​ ラジオボタンを選択します。
    
    ![外部ファイル 2](/mulesoft/current/ja-jp/mule-runtime/4.6/_images/dataweave-externalfile2.png)
    
    - `.dwl`​ ファイルの名前を入力します。
    - **\[OK\]**​ をクリックします。

DataWeave コードが格納されたファイルがプロジェクトの ​`src/main/resources`​ フォルダーに作成されます。

## [](#関連情報)関連情報

[DataWeave 言語](https://docs.mulesoft.com/jp/mule-runtime/4.6/dataweave)

[Transform Message コンポーネント](https://docs.mulesoft.com/jp/mule-runtime/4.6/transform-component-about)