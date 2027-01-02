---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e0916cbeb4d7e9389423e36508e8bb84c547a6573be79262057379ff9661dccb
title: ステレオタイプ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-sdk/1.1/stereotypes.md
canonical_url: https://docs.mulesoft.com/jp/mule-sdk/1.1/stereotypes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e8686fd706352a385e426b3650d65cb195c07624b0075650a9cd37f32ad58e35
description: MuleSoft Documentation Site
products:
  - Mule SDK
release: "1.1"
latest: false
---
# ステレオタイプ

ステレオタイプはコンポーネントを緩やかに分類する方法です。コンポーネントにステレオタイプを割り当てると、コンポーネントは特定の戻り値のデータ型や構造を持つものではなくなります。代わりに、同じステレオタイプの他のコンポーネントと共通するものがコンポーネントに保持されていることが示されます。ステレオタイプを割り当てて、パラメーターがそのステレオタイプに属するようにすることができます。

## [](#stereotype-アノテーション)Stereotype アノテーション

コンポーネントにステレオタイプを割り当てるには、​`@Stereotype`​ アノテーションを ​`StereotypeDefinition`​ クラスと共に使用する必要があります。

`@Stereotype`​ アノテーションは次のレベルで使用できます。

- メソッドレベル。特定の操作に影響します。
- クラスレベル。このクラスで定義されているすべての操作にステレオタイプを割り当てます。

コンポーネントは 1 つのステレオタイプにのみ属することができます。つまり、コンポーネントで ​`@Stereotype`​ アノテーションが使用されている場合、そのコンポーネントに他のアノテーションでステレオタイプを割り当てることはできません。

たとえば、操作でメッセージを変更せず、何らかの検証のみを実行することを示すために使用する ​`@Validator`​ アノテーションでは、ステレオタイプが操作に自動的に割り当てられます。

次の例では、操作で ​`@Stereotype`​ を使用しています。

```java
@Stereotype(JenkinsStereotypeDefinition.class)
public final class CommonJenkinsOperations {


  public void triggerBuild(String name, Map<String,String> arguments)
      throws Exception {
      // ...
  }

  public void createJobs(String name, Map<String,String> arguments)
      throws Exception {
      // ...
  }

  public Result<JenkinsInformation , JenkinsAttributes> ActiveJobs()
      throws Exception {
      // ...
  }
}
```

この場合、クラス ​`CommonJenkinsOperations`​ のすべての操作が、​`JenkinsStereotypeDefinition`​ で定義されたステレオタイプになります。

## [](#stereotypedefinition)StereotypeDefinition

このインターフェースは、ステレオタイプ名、名前空間、親を提供します。デフォルトでは、名前空間は拡張機能の名前空間に割り当てられます。

ステレオタイプには階層があります。指定しない限り、デフォルトでは、ステレオタイプは別のステレオタイプから拡張されません。

次の例は、​`StereotypeDefinition`​ の定義方法を示しています。

```java
public final class JenkinsStereotypeDefinition extends MuleStereotypeDefinition { (1)

  @Override
  public String getName() {
    return "JENKINS_OPERATION";
  }

  @Override
  public Optional<StereotypeDefinition> getParent() {
    return Optional.of(PROCESSOR_DEFINITION); (2)
  }

}
```

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><code>JenkinsStereotypeDefinition</code>​ クラスは、​<code>PROCESSOR_DEFINITION</code>​ などの複数の ​<code>StereotypeDefinition</code>​ を認識している ​<code>StereotypeDefinition</code>​ から拡張されます。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><code>MuleStereotypeDefinition</code>​ でこの ​<code>StereotypeDefinition</code>​ の親として定義されている ​<code>StereotypeDefinition</code>​ である ​<code>PROCESSOR_DEFINITION</code>​ を選択します。</td></tr></tbody></table>

## [](#パラメーターでの-allowedstereotypes-アノテーション)パラメーターでの AllowedStereotypes アノテーション

このアノテーションは、パラメーターで受け入れられる各 ​`StereotypeDefinition`​ を識別します。このアノテーションの値は、​`StereotypeDefinition`​ の単一値または配列です。これは、種別 ​`Chain`​ または ​`Route`​ のパラメーターにのみ割り当てることができます。

次の例では、特定のステレオタイプをパラメーターとして適用します。

```java
public class JenkinsScope {

  private static final Logger logger = getLogger(JenkinsScope.class);

  public void jenkinsGroupExecution(@AllowedStereotypes(JenkinsStereotypeDefinition.class) Chain operations,
                  CompletionCallback<Void, Void> callback)
      throws Exception {

    LOGGER.debug("Invoking Jenkins Operations.")
    operations.process(
      result -> {
        // Log information about the execution of the operations
        callback.success(result);
      },
      (error, previous) -> {
        LOGGER.error(error.getMessage());
        callback.error(error);
    });

  }

}
```

受信する ​`Chain`​ には、​`JenkinsStereotypeDefinition`​ クラスで定義されたステレオタイプを持つ操作のみを含めることができます。

## [](#設定リファレンス)設定リファレンス

各設定には自動的に割り当てられた一意のステレオタイプがあります。このステレオタイプには次の特性があります。

- 名前と名前空間の両方が大文字で構成され、単語はアンダースコアで区切られます。
- 名前空間は拡張機能の名前空間です。たとえば、HTTP Connector では「HTTP」、JMS Connector では「JMS」になります。
- 名前は設定の名前です。たとえば、「requestConfig」設定のステレオタイプ名は「​REQUEST\_CONFIG​」になります。

このデフォルトのステレオタイプは、​`@Stereotype`​ アノテーションを使用して上書きできます。

このステレオタイプを使用すると、​`@ConfigReference`​ アノテーションを使用して、​`String`​ パラメーターを設定の特定の種別の名前に制限できます。このアノテーションでは、設定のステレオタイプの名前と名前空間が必要です。

この機能の使用例を次に示します。

HttpService を使用する拡張機能を開発します。これを使用するのに HttpRequesterConfig が必要です。これで、拡張クライアントを使用すると、HttpService は実際の設定を使用します。

たとえば、HTTP Connector でこの ​`HttpRequesterConfig`​ を宣言したとします。

```java
@Configuration(name = "requestConfig")
@ConnectionProviders(HttpRequesterProvider.class)
@Operations({HttpRequestOperations.class})
public class HttpRequesterConfig {
  // Parameters and getters for the Configuration
}
```

Web サービスコンシューマーコネクタは次のように定義されています。

```java
@ErrorTypes(SoapErrors.class)
@Operations(ConsumeOperation.class)
@ConnectionProviders(SoapClientConnectionProvider.class) (1)
@SubTypeMapping(baseType = CustomTransportConfiguration.class, subTypes = CustomHttpTransportConfiguration.class)
@Extension(name = "Web Service Consumer")
@Xml(prefix = "wsc")
public class WebServiceConsumer {
}
```

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>この ConnectionProvider は、​<code>@ConfigReference</code>​ アノテーションを使用するパラメーターを保持します。このコネクタでは設定が宣言されていないため、デフォルトの ​<code>config</code>​ が使用されます。</td></tr></tbody></table>

次は、ConnectionProvider の宣言の一部を示しています。

```java
public class SoapClientConnectionProvider implements CachedConnectionProvider<SoapClientWrapper> {
  // ...
  @Inject
  private HttpService httpService;
  // ...
  @Placement(tab = "Transport")
  @Parameter
  @Optional
  @Expression(NOT_SUPPORTED)
  @DisplayName("Transport Configuration")
  private CustomTransportConfiguration customTransportConfiguration;
  // ...
}
```

次は、​`@ConfigReference`​ アノテーションが使用されている場所を示しています。

```java
@Alias("http-transport-configuration")
public class CustomHttpTransportConfiguration implements CustomTransportConfiguration {

  @ConfigReference(namespace = "HTTP", name = "REQUEST_CONFIG") (1)
  @Parameter
  private String requesterConfig;

  @Override
  public MessageDispatcher buildDispatcher(ExtensionsClient client) {
    return new HttpConfigBasedMessageDispatcher(requesterConfig, client); (2)
  }

  @Override
  public TransportResourceLocator resourceLocator(ExtensionsClient client) {
    return new HttpResourceLocator(requesterConfig, client); (2)
  }
}
```

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>文字列パラメーター ​<code>requesterConfig</code>​ は ​<code>HttpRequesterConfig</code>​ の名前の値を使用する必要があります。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>設定の名前は ​<code>ExtensionsClient</code>​ と共に使用されます。</td></tr></tbody></table>