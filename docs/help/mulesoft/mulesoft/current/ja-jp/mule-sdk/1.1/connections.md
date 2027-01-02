---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d4fca106d97713f840605496e2b5081e112d866ec04c0d4eae07dab65226d017
title: モジュール接続フレームワーク
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-sdk/1.1/connections.md
canonical_url: https://docs.mulesoft.com/jp/mule-sdk/1.1/connections
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7c800977e64a6cb4f8e0dea99bcbe9c4e2ffeeba18e1732fa16348ada96d46d5
description: MuleSoft Documentation Site
products:
  - Mule SDK
release: "1.1"
latest: false
---
# モジュール接続フレームワーク

接続モジュール (コネクタ) は、最も一般的なモジュールです。Mule フローと外部リソース間の接続を提供します。 接続フレームワークの ​`ConnectionProvider`​ でこれらの接続を設定して、Mule Runtime Engine が処理する接続を作成、切断、および説明します。 接続を使用する方法についての詳細は、​[接続の使用](#use-connections)​を参照してください。

## [](#接続プロバイダーの宣言)接続プロバイダーの宣言

新しい ​`ConnectionProvider`​ を宣言するには、​`ConnectionProvider`​ インターフェースを実装する新しいクラスを作成する必要があります。​`ConnectionProvider`​ インターフェースは、​`ConnectionProvider`​ が処理するインスタンスのクラスを示す 1 つの型引数を受け取る型付けされたインターフェースです。

この例は、​`ConnectionProvider`​ インターフェースを実装する ​`MyConnectionProvider`​ クラスを宣言します。

```java
public class MyConnectionProvider implements ConnectionProvider<MyConnection> {

  @Parameter
  private String password;

  public MyConnection connect() throws ConnectionException {
    return new MyConnection(password);
  }

  public void disconnect(MyConnection connection) {
    connection.invalidate();
  }

  public ConnectionValidationResult validate(MyConnection connection) {
    return connection.isValid() ?
      ConnectionValidationResult.success() :
      ConnectionValidationResult.failure("Connection is not valid", new InvalidConnectionException());
  }
}
```

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">定義された各 ​<code>ConnectionProvider</code>​ は、インスタンス化可能で公開されており、デフォルトのコンストラクターがある必要があります。</td></tr></tbody></table>

接続へのアクセスを必要とする他のコンポーネント (操作やソースなど) は、​`MyConnection`​ クラスのインスタンスを介して接続へのアクセスを取得します。

上記の例には、​`@Parameter`​ とメソッド ​`connect()`​、​`disconnect()`​、および ​`validate()`​ が含まれます。次のセクションでそれぞれについて説明します。

### [](#接続プロバイダーパラメーター)接続プロバイダーパラメーター

その他の ​`Module`​ 要素と同様に、​`ConnectionProvider`​ には ​`@Parameters`​ を使用できます。 各 ​`ConnectionProvider`​ の ​`@Parameters`​ は、​`connect()`​ メソッドで、実際の接続をインスタンス化するために必要な設定可能な要素である必要があります。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">複数の操作で必要な一般的な ​<code>@Parameters</code>​ は、​<code>ConnectionProvider</code>​ には含まれて​<strong>いない</strong>​必要があります。それは​<a href="https://docs.mulesoft.com/jp/mule-sdk/1.1/configs" class="xref page">設定</a>​ ​<code>@Parameter</code>​ で一般的なケースです。「​<a href="https://docs.mulesoft.com/jp/mule-sdk/1.1/parameters" class="xref page">​<code>@Parameter</code>​ セクション</a>​」を参照してください。</td></tr></tbody></table>

### [](#_connections_connect)Connect

`connect()`​ メソッドは、設定されたすべてのパラメーターを使用して実際の接続をインスタンス化します。返される接続はすぐに使用可能であると期待されることを知ることが​**非常に重要**​です。

返される​**接続**​は、インターフェースやコントラクトを実装する必要はありません。ソケット接続を参照するとは限りません。単なるクライアントやそれと同様の何かである可能性があります。

### [](#disconnect)Disconnect

`disconnect(Connection)`​ メソッドは、ライブ接続を受信して破棄し、割り当てられたすべてのリソースを解放します。

### [](#validate)Validate

[上記](#_connections_connect)​のように、​`ConnectionProvider`​ の ​`connect()`​ メソッドは有効で完全に機能する接続を返す​**必要があります**​。接続はアイドル状態中に古くなる可能性があるため、​`ConnectionProvider`​ には ​`validate(Connection)`​ メソッドが用意されています。このメソッドは、使用する前に接続を確認するために呼び出されます。

検証に失敗した場合、接続は無効になり、新しい接続が取得されます。

#### [](#接続検証結果)接続検証結果

`validate(Connection)`​ メソッドは、​`ConnectionValidationResult`​ 型のオブジェクトを返します。これは ​`ConnectionValidationResult.success()`​ と ​`ConnectionValidationResult.failure()`​ の 2 つの型のいずれかになります。

`failure()`​ が返されると、説明メッセージと失敗 ​`Exception`​ (接続が無効な理由を提供) が新しい ​`failure()`​ に提供されます。必要に応じて、​[エラー処理](https://docs.mulesoft.com/jp/mule-sdk/1.1/errors)​機能を追加するために ​`ErrorType`​ を指定できます。

- `failure(String, Exception)`
- `failure(String, ErrorType, Exception)`

## [](#接続プロバイダーの追加)接続プロバイダーの追加

各 ​`ConnectionProvider`​ は、0、1 つ、または複数の ​`ConnectionProvider`​ を持つことができる接続にバインドされます。

`ConnectionProvider`​ の実装をモジュール設定に追加するには、​`@ConnectionProviders`​ アノテーションを使用する必要があります。このアノテーションは、​`Module`​ が定義する各 ​`ConnectionProvider`​ を宣言します。​`@Extension`​ または ​`@Configuration`​ レベルで使用できます。

拡張に複数の ​`ConnectionProvider`​ が含まれる場合、​`@Alias`​ を使用してそれぞれに意味のある名前を付ける必要があります。慣例により、その接続プロバイダーの名前については、指定された名前に ​`` `-connection ``​ サフィックスが追加されます。

`@Extension`​ レベルで宣言された ​`ConnectionProvider`​ の例:

```java
@Extension(name="xyz")
@Operations(Operations.class)
@ConnectionProviders(MyConnectionProvider.class)
public class MyModule {

  @Parameter
  private String someParameter;

  public String getSomeParameter() {
    return someParameter;
  }
}
```

サンプル ​`MyConnectionProvider`​ を使用したこの設定の XML の例:

```xml
<xyz:config name="a-xyz-config" someParameter="value">
    <xyz:connection password="aVeryDifficultPassword"/>
</xyz:config>
```

## [](#接続管理)接続管理

`ConnectionProvider`​ のいくつかの接続管理戦略を 指定できます。

### [](#プーリング戦略)プーリング戦略

接続はプールされます。接続のキャッシュは維持されるため、将来の要求で必要になったときに再利用できます。

これは、接続の作成にコストがかかる場合や、接続インスタンスへの同時アクセスがサポートされていない場合に役立ちます。

このプーリング戦略では、プーリングプロファイル設定が自動的に接続に追加されます。次の表に、​**\[Use default connection pool configuration (デフォルトの接続プール設定を使用)\]**​ 種別のプーリングプロファイルのデフォルト値を示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>名前</strong></th>
<th class="tableblock halign-left valign-top"><strong>デフォルト値</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Active (最大アクティブ)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>5</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Idle (最大アイドル)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>5</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Max Wait (最大待機)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>5</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Exhausted Action (枯渇アクション)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>GROW</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Initialisation Policy (初期化ポリシー)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>INITIALIZE_ONE</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Min Eviction Millis (最小除去時間)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>1800000</code></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Eviction Check Interval Millis (除去確認間隔)</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>-1</code></p></td>
</tr>
</tbody>
</table>

プーリング接続管理を有効にするには、​`PoolingConnectionProvider`​ インターフェースを実装します。

詳細は、​[「Pooling Profiles (プーリングプロファイル)」](https://docs.mulesoft.com/mule-runtime/latest/tuning-pooling-profiles)​を参照してください。

### [](#キャッシュ戦略)キャッシュ戦略

設定インスタンスごとに、1 つの特定の設定が常に同じ接続を取得するように、接続が確立されてキャッシュされます。設定自体が停止されるまで、接続は維持されます。

キャッシュ接続管理を有効にするには、​`CachedConnectionProvider`​ インターフェースを実装します。

詳細は、​[「Caching (キャッシュ)」](https://docs.mulesoft.com/mule-runtime/latest/tuning-caching)​を参照してください。

### [](#戦略なし)戦略なし

ランタイムでは、プーリングの場合のような追加インフラストラクチャは追加されません。 `ConnectionProvider`​ が接続処理動作の全体を提供します。接続が必要な操作は、接続が必要になるたびに ​`connect()`​ メソッドをコールし、操作が完了したら接続を破棄します。

`ConnectionProvider`​ インターフェースを実装することは、戦略がないことを意味します。

## [](#use-connections)接続の使用

操作とソースでの接続の使用は大きく異なります。次を参照してください。

- [操作での接続の使用](https://docs.mulesoft.com/jp/mule-sdk/1.1/operations#_using_connections)
- [ソースでの接続の使用](https://docs.mulesoft.com/jp/mule-sdk/1.1/sources-config-connection)