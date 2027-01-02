---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fa964791c27a81f6808e87b6db3c119e9c708499b4f0948f4ccfbdf591d3e132
title: 処理されたドキュメントの確認
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/idp/reviewing-processed-documents.md
canonical_url: https://docs.mulesoft.com/jp/idp/reviewing-processed-documents
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 11bfbdbf1e7cd2aa501b7b69412fa644e88e105c7af84301dafbc29475a1cde1
description: MuleSoft Documentation Site
products:
  - IDP
latest: true
---
# 処理されたドキュメントの確認

ドキュメントを処理した後、次の場合、ドキュメントはレビューのキューに追加されます。

- _visible (表示)_​ とマークされた項目の 1 つ以上で、信頼度スコアが設定されたしきい値を下回っている。
- _visible (表示)_​ かつ ​_required (必須)_​ とマークされた項目の 1 つ以上が見つからない、または抽出できなかった。

この場合、ユーザーはドキュメントをレビューして、矛盾する項目の値を確認する必要があります。レビューが完了すると、抽出の状況が ​`SUCCEEDED`​ に変更されます。

## [](#始める前に)始める前に

ドキュメントをレビューする前に、以下を確認してください。

- 対応するドキュメントアクションのレビュー担当者として割り当てられている。

## [](#ui-でドキュメントをレビューする)UI でドキュメントをレビューする

処理されたドキュメントの結果をレビューする手順は、次のとおりです。

1. ナビゲーションパネルで、​**\[Review Tasks (レビュータスク)\]**​ をクリックします。
2. レビューするドキュメントの名前をクリックします。
3. **\[Results (結果)\]**​ パネルで、各項目から抽出された値を確認します。
    
    このステップ中に、調整が必要な値を変更できます。
    
    抽出された値の信頼度スコアが設定されたしきい値を下回っている場合、項目が黄色で強調表示されます。
4. すべての値を確認したら、​**\[Submit This Page (このページを送信)\]**​ をクリックします。
    
    結果ページが複数ある場合は、​**\[Submit and Next (送信して次へ)\]**​ をクリックし、すべてのページを確認するまでプロセスを続けます。

## [](#関連情報)関連情報

- [API を使用したドキュメントの処理と結果の取得](https://docs.mulesoft.com/jp/idp/automate-document-processing-with-the-idp-api)
- [RPA を使用したドキュメントの処理と結果の取得](https://docs.mulesoft.com/jp/idp/automate-document-processing-with-rpa)
- [レビュー担当者の追加](https://docs.mulesoft.com/jp/idp/adding-reviewers)