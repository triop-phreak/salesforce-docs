---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f2aa97f40c3ab93c3cda3b13d0dcad1776ccd96ca14f7bfa6c2fceaf6f540c80
title: Mule を使用したオーケストレーション
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.8/understanding-orchestration-using-mule.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.8/understanding-orchestration-using-mule
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a1a7d9c6c8e148639d5d4f32931f6d8088cdea259c06433271896d4f2797c6f2
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.8"
latest: false
---
# Mule を使用したオーケストレーション

オーケストレーションとは、フローに基づいて Mule 実装内でデータを移動するプロセスを容易にする手段です。オーケストレーションは、サービス呼び出しを組み合わせて、より抽象的で便利な複合サービスを作成する処理と考えることができ、いろいろなアプリケーションや情報システムに渡ってビジネス特有のサービスを組み合わせたビジネスレベルのプロセスを実装することを意味します。

## [](#オーケストレーションとフロー)オーケストレーションとフロー

オーケストレーションでは、ポイントツーポイントのインテグレーションを分離して、システムニーズやビジネスニーズの変化に合わせて再利用したり変更したりできる操作のチェーンを使用します。具体的には、パターンには縛られずにサービスベースのフレームワークへの移動を行い、複数のコンポーネントをソースでラップすることで、プロトコルやルーティング要件から分離します。これにより、実装要件で必要であれば、複数のサービスを 1 つにまとめて機能させることができます。フローがサービスのオーケストレーションをよく行う一般的なユースケースを挙げます。

- シンプルなインテグレーション
- データ処理のスケジューリング
- クラウドアプリケーションとオンプレミスアプリケーションの接続
- 複数のサービスを構成して同時に動作させる必要があるイベント処理

## [](#フローによるオーケストレーション実装の実現)フローによるオーケストレーション実装の実現

フローは、サービス仲介の新しいオーケストレーション方法を提供しています。たとえば、任意の数の接続元、ルーター、およびコンポーネントを一緒に機能するように組み合わせることで、実装の要件を達成することができます。また、フロー特有のルーターに基づいた新しい形態のデータ移動のオーケストレーションも可能です。オーケストレーションによって、フローとコンポーネントチェーンを作成して再利用したり、複数のコンポーネントを 1 つのフローに連結したり、フローの任意の場所で接続元やコネクタを統合したりできます。

## [](#オーケストレーションを使用する状況)オーケストレーションを使用する状況

オーケストレーションは、既存のサービスを組み合わせることによってビジネス要件を満足させる必要がある場合に使用します。たとえば、給与システムと HR システムの両方に入力する必要のある新しい従業員を追加する場合などには、オーケストレーションを使用すると便利です。注文処理にもオーケストレーションを利用できます。この場合は、オーケストレーションを使用して注文を受け付け、注文が在庫システムに登録されていることを確認し、クレジットチェックシステムを使用して顧客のクレジットの信頼性を確認して、注文を請求システムと発送システムに入力します。

## [](#オーケストレーションの例)オーケストレーションの例

このオーケストレーションの例では、フローを使用して以下の処理を行います。

1. ファイルのコンテンツを、1 つまたは複数の特定の注文を含む標準形式に変換します。
2. 注文を別々の処理用に分割し、書籍以外の注文を除外します。
3. 2 つのサービスを呼び出します。1 つは注文された書籍の在庫があるかどうかを確認し、もう 1 つは顧客の注文を作成します。
4. 注文情報を顧客にメールで送信し、データベースに保存します。

このプロセスのいずれかのステップが失敗した場合、メッセージは失敗した注文の JMS キューに登録されます。影響を受ける注文を表示、修正してから、再び送信できます。

```xml
<flow name="orderHandling">
  <file:listener directory="/myDirectory">
    <scheduling-strategy>
      <fixed-frequency/>
    </scheduling-strategy>
    <file:matcher filenamePattern="*.xml"/>
  </file:listener>
  <ee:transform>
    <ee:message>
      <ee:set-payload resource="createBookOrdersTransformation.dwl"/>
    </ee:message>
  </ee:transform>
  <foreach collection="#[payload.orders filterObject ((value, key, index) -> value.type == 'books')]">
      <http:request method="POST" path="/book/inventory"/>
      <http:request method="POST" path="/book/order"/>
      <email:send toAddresses="#[payload.customer.email]">
        <email:body >
          <email:content ><![CDATA[#['Your order has been placed.']]]></email:content>
        </email:body>
      </email:send>
      <db:insert>
        <db:sql >INSERT INTO ORDERS(CUSTOMER, AMOUNT) VALUES (:id, :amount)</db:sql>
        <db:input-parameters><![CDATA[#[{ id : payload.customer.id, amount: payload.order.total }]]]></db:input-parameters>
      </db:insert>
    </choice>
  </foreach>
  <error-handler >
    <on-error-continue>
      <jms:publish destination="failedOrders"/>
    </on-error-continue>
  </error-handler>
</flow>
```

## [](#関連情報)関連情報

- [フローおよびサブフロー](https://docs.mulesoft.com/jp/mule-runtime/4.8/about-flows)