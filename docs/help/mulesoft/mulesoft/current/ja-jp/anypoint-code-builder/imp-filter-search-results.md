---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2095f14ce5ab383947ec47b591f075ff4ec1751e56e7cead1022f70cf29c9123
title: 検索結果の絞り込み
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/imp-filter-search-results.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/imp-filter-search-results
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d4f2465037993dbfb27ec5393e5a188ad1444fe1801ed79d7b9e0cd97d0d3caa
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# 検索結果の絞り込み

![logo cloud IDE](/mulesoft/current/ja-jp/_/img/logos/deployment-cloud-ide.png "Cloud IDE") Cloud IDE

![logo desktop IDE](/mulesoft/current/ja-jp/_/img/logos/deployment-desktop-ide.png "Desktop IDE") Desktop IDE

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

API を実装する場合、詳細な検索条件を使用して Exchange 内の API 仕様を見つけます。

検索条件を使用して API を検索する手順は、次のとおりです。

1. IDE のアクティビティバーで、​![](anypoint-code-builder::icon-ms-logo.png)​ (​**Anypoint Code Builder**​) アイコンをクリックします。
    
    ![アクティビティバー内で強調表示されている \[Anypoint Code Builder\] アイコン](_images/anypoint-code-builder-view.png)
2. **\[Quick Actions (クイックアクション)\]**​ から ​**\[Implement an API (API を実装)\]**​ をクリックします。
    
    ![\[Quick Actions (クイックアクション)\] メニューの \[Implement an API (API を実装)\]](_images/implement-api-option-mat.png)
3. **\[Show Filters (検索条件を表示)\]**​ を選択して、検索条件を表示します。
    
    ![\[Show filters (検索条件を表示)\] 表示ラベルが強調表示されている \[Implement API specification (API 仕様を実装)\] 画面](_images/imp-api-filters.png)
    
    Anypoint Code Builder では、API アセットに対して次の検索条件がサポートされています。
    
    - Tag (タグ)
        
        特定の検索を記述するキーワードまたは語句
    - Type (タイプ)
        
        アセットタイプのリストは、次のようにビジネスグループで使用できるタイプに応じて異なります。
        
        - GraphQL API
            
            GraphQL 仕様を通じて API を操作するために使用されるオブジェクト種別および定義が含まれるスキーマ定義。 GraphQL を使用すると、REST よりもはるかに柔軟にこの言語をサポートする API を照会できます。
        - REST API
            
            メタデータを公開するために HTTP Request Connector で参照される API を指定する RAML または OAS ファイル。
    - Category/Industry (カテゴリ/業界)
        
        ビジネスグループのシステム管理者または組織のオーナーが設定したアセットの固有のグループ分け。
    - 組織
        
        アセットを表示する権限があるビジネスグループ。
        
        検索条件では、API の取得元であるビジネスグループが ​**\[Organization (組織)\]**​ 列に表示されます。
        
        ![\[Organization (組織)\] 列が強調表示されている \[Implement API specification (API 仕様を実装)\] 画面](_images/imp-api-business-group.png)
4. **\[Add Asset (アセットを追加)\]**​ をクリックして、選択した API 仕様を Mule アプリケーションプロジェクトに追加します。