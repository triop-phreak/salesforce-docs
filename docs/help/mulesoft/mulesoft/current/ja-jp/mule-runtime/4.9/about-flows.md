---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: af250f90f3c31f2a9d52293cfa0dd4d1dfc6dac7c22ef12196634af49bdd4440
title: フローおよびサブフロー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.9/about-flows.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.9/about-flows
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ec2f75da451c37dc4a46479dc7195bb55ec8ff546f7f4b6f9a725d3aabb9acea
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
# フローおよびサブフロー

Mule アプリケーションは、アプリケーション内の Flow および Subflow コンポーネントのスコープ内でセットアップされた Mule コンポーネント、 コネクタ、およびモジュールを使用して、Mule イベントのメッセージと他の要素を処理します。

単一のフローでアプリケーションを構成したり、処理を個別のフローとサブフローに分割し、それらをまとめてアプリケーションに追加および接続したりできます。通常、本番環境の Mule アプリケーションは複数のフローとサブフローを使用して、アプリケーションを機能モジュール別または​[エラー処理](#error_handling)​目的で分割します。たとえば、1 つのフローで レコードを受信してデータを特定の形式に変換し、別の フローでそのデータを特別な方法で処理できます。

[Flow Reference](https://docs.mulesoft.com/jp/mule-runtime/4.9/flowref-about)​ コンポーネントを使用するか、式および変換内で DataWeave ​`lookup`​ 関数を使用して、それらを接続し、実行をトリガーできます。この関数は、現在のイベントをその後の処理を行う別の フローに渡します。Flow Reference は、イベントを入力として受け取り、変更されたイベントを返す関数コールと考えることができます。

## [](#フローの使用)フローの使用

フローには、フローの実行をトリガーする Mule ソース (要求を受信する HTTP リスナーなど) を使用できます。ソースがフローをすぐに開始しないようにする場合、最初に停止し、後で ​[Runtime Manager](https://docs.mulesoft.com/jp/runtime-manager/flow-management)​ を介して開始するようにフローを設定できます。

他のプログラミング言語の関数やメソッドと同様に、Web クライアントから API 要求を受信し、イベントを処理してから適切な応答を返すなど、 特定の (たとえば再利用可能な) アクティビティにフローの焦点を絞る ことをお勧めします。イベント処理が複雑になったり、他のサービスをコールする 必要がある場合は、その動作を他のフローに組み込むことができます。

## [](#サブフローの使用)サブフローの使用

_サブフロー_​は、フローに似た方法でイベントプロセッサーをグループ化できるスコープですが、いくつかの相違点や制限があります。

- サブフローには Mule イベントソースがありません。
- サブフローにはエラー処理スコープがありません。
- 設計中には、サブフローはそれをコールする Flow Reference コンポーネントを置き換えるマクロとして機能します。  
    アプリケーションをビルドすると、サブフローをコールするすべての Flow Reference コンポーネントは、参照されるサブフローのコンテンツに置き換えられます。
- フローを参照するよりもサブフローを参照する方がパフォーマンスは高くなります。

### [](#制限事項)制限事項

サブフローを参照する Flow Reference コンポーネントがサブフローのコンテンツに置き換えられるため、実行時には、そのサブフロー内のイベントプロセッサーの複数のインスタンスがアプリケーション内に存在します。一意の ID またはインスタンスを使用して実行するイベントプロセッサー (バッチプロセッサーなど) では、この動作が問題になる可能性があります。

たとえば、サブフロー内でバッチジョブを設定すると、そのサブフローが複数の Flow Reference コンポーネントで参照されている場合には、アプリケーションがデプロイメント中に失敗します。アプリケーションがデプロイに失敗する理由は、同じジョブインスタンス ID のバッチジョブの複数のインスタンスが存在し、それが許可されないためです。

## [](#error_handling)エラー処理

(サブフローではない) 各フローは、独自のエラー処理を使用できます。Flow Reference コンポーネントを 介してフローをコールする理由の 1 つは、エラー処理をさまざまな コンテキストに分離することです。たとえば、Web クライアント要求を受信する親フローで HTTP 関連のエラー処理を定義するとします。この親フローで その後の処理のために JMS キューをコールする場合、JMS イベントプロセッサーを 個別の子フローに配置し、Flow Reference コンポーネントを使用してそのフローを コールできます。その後、この子フローで独自の JMS 関連エラー処理を定義できます。 この方法は、Java などの他のプログラミング言語でエラーを処理または伝達 する方法と似ています。

フローまたはサブフローのように、​[Try スコープ](https://docs.mulesoft.com/jp/mule-runtime/4.9/try-scope-concept)​も独自の エラー処理を使用してイベントプロセッサーのシーケンスをグループ化します。個別の フローまたはサブフローを作成することなく、フローまたはサブフロー内に Try スコープを配置してフロー内のエラー処理を分離できます。このトレードオフは、 Try スコープによるエラー処理がフロー内でインラインで実行されるため、 他のフローまたはサブフロー間での再利用が困難になることです。

どちらの場合も、Java コード内での Try-Catch ブロックの使用と同様に、 フローをコールするか Try スコープを含めることで、エラー処理が分離されます。たとえば、 JMS キューイベント処理 (前述) を独自のフローまたは Try スコープ内に 配置すると、まったく同じエラー処理動作になりますが、 Try スコープ内のイベントプロセッサーを別のフローからコールする ことはできません。

## [](#イベント処理の分岐)イベント処理の分岐

フローでイベント処理を別々のスレッドに分岐し、フローの特定ポイントで イベントの非同期処理を可能にするスコープがいくつかあります。たとえば、 ​[Scatter-Gather](https://docs.mulesoft.com/jp/mule-runtime/4.9/scatter-gather-concept)​ や ​[Async](https://docs.mulesoft.com/jp/mule-runtime/4.9/async-scope-reference)​ スコープなどです。​[Choice](https://docs.mulesoft.com/jp/mule-runtime/4.9/choice-router-concept)​ ルーターでは、条件に基づいてイベントプロセッサーのダウンストリームシーケンス を変更できます。

## [](#関連情報)関連情報

- [Flow および Subflow スコープ](https://docs.mulesoft.com/jp/mule-runtime/4.9/flow-component)
- [Mule Runtime](https://docs.mulesoft.com/jp/mule-runtime/4.9/)