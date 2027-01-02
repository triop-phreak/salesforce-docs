---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c32a35b34d2b1e5477f0e24abedf60a2fb7fff9ed7ea50c67a9425e6e916d1b1
title: DataWeave ライブラリをインポートする
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/import-dataweave-library.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/import-dataweave-library
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3c9d36ed8fd87455eda8a08a49e68b803c96453213622f1c40ceaabd4949938d
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# DataWeave ライブラリをインポートする

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Anypoint Code Builder を使用すると、Exchange から Mule アプリケーションに DataWeave ライブラリをインポートできます。

DataWeave ライブラリは、DataWeave モジュールとマッピングファイルおよびリソースファイル (JSON、XML、CSV など) の再利用可能なパッケージです。

DataWeave ライブラリをインポートする方法は、Exchange から他のアセットをインポートする方法と同じです。

1. Anypoint Code Builder で、Ctrl+Shift+p (Windows) または Cmd+Shift+p (Mac) を押してコマンドパレットを開き、次のコマンドを入力します。
    
    ```command
    MuleSoft: Import Asset from Exchange
    ```
    
    ![コマンドパレットの検索結果でコマンドが強調表示されています。](/mulesoft/current/ja-jp/anypoint-code-builder/_images/import-asset-exchange-implementation.png)
2. **\[DataWeave Library (DataWeave ライブラリ)\]**​ を選択します。
    
    ![\[DataWeave Library (DataWeave ライブラリ)\] オプションがアセットタイプのリストで強調表示されています。](_images/add-dw-library-from-exchange.png)
3. 必要な DataWeave ライブラリの名前の入力を開始して Enter キーを押すと、検索に一致するアセット (​**DataWeave**​ など) が Anypoint Code Builder により提案されます。
    
    ![使用可能な DataWeave ライブラリのリストで \[DataWeave JWT Library (DataWeave JWT ライブラリ)\] が強調表示されています。](_images/acb-dw-libraries.png)
4. DataWeave ライブラリを選択します。
5. インポートする DataWeave ライブラリのバージョンを選択します。

連動関係が正常に追加されたことを示すメッセージが Anypoint Code Builder に表示されます。

## [](#関連情報)関連情報

- [Sharing and Reusing Custom DataWeave Modules and Mappings (カスタム DataWeave モジュールおよびマッピングの共有および再利用)](https://beta.docs.mulesoft.com/beta-dataweave/dataweave/2.4/dataweave-share-reuse)
- [DataWeave ライブラリを使用したデータのモック](https://docs.mulesoft.com/jp/anypoint-code-builder/mock-data-using-dw-library)