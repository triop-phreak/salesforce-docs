---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 81955abf49b1e0a0858425fa99595f8be2dacd0f3f447701fe3a2aed6c92afa7
title: Anypoint Studio を使用した JMS Connector 1.10 の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/jms-connector/1.10/jms-studio-configuration.md
canonical_url: https://docs.mulesoft.com/jp/jms-connector/1.10/jms-studio-configuration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c70d88186728255ad01cc15b365b94bcd0886218e68a768ca1c9045a963310a5
description: MuleSoft Documentation Site
products:
  - JMS Connector
release: "1.10"
latest: true
---
# Anypoint Studio を使用した JMS Connector 1.10 の設定

Anypoint Studio (Studio) エディターは、Mule アプリケーション、プロパティ、および設定ファイルの設計と更新に役立ちます。

Studio でコネクタを追加および設定する手順は、次のとおりです。

1. [Mule プロジェクトを作成します](#create-mule-project)​。
2. [コネクタを Mule プロジェクトに追加します](#add-connector-to-project)​。
3. [コネクタのフローのソースを設定します](#configure-input-source)​。
4. [フローにコネクタの操作を追加します](#add-connector-operation)​。
5. [コネクタのグローバル要素を設定します](#configure-global-element)​。
6. [ブローカーへの接続を設定します](#configure-connection)​。

[「アプリケーションログの表示」](#view-app-log)​で説明されているように、コネクタを実行するときに、アプリケーションログを表示して問題を確認できます。

Studio で初めてコネクタを設定する場合は、​[「Anypoint Studio を使用したコネクタの設定」](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)​を参照してください。このトピックを参照した後、コネクタ項目についての詳細情報が必要な場合は、​[「JMS Connector リファレンス」](https://docs.mulesoft.com/jp/jms-connector/1.10/jms-connector-reference)​を参照してください。

## [](#create-mule-project)Mule プロジェクトを作成する

Studio で、コネクタを追加および設定する新しい Mule プロジェクトを作成します。

1. Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ を選択します。
2. Mule プロジェクトの名前を入力して、​**\[Finish (完了)\]**​ をクリックします。

## [](#add-connector-to-project)コネクタを Mule プロジェクトに追加する

JMS 用 Anypoint Connector (JMS Connector) を Mule プロジェクトに追加して、XML コードにコネクタの名前空間およびスキーマの場所を自動的に入力し、プロジェクトの ​`pom.xml`​ ファイルに必須の連動関係を追加します。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
2. **\[Add Dependencies to Project (連動関係をプロジェクトに追加)\]**​ ウィンドウで、検索項目に「​`jms`​」と入力します。
3. **\[Available modules (使用可能なモジュール)\]**​ で ​**\[JMS Connector\]**​ をクリックします。
4. **\[Add (追加)\]**​ をクリックします。
5. **\[Finish (完了)\]**​ をクリックします。

Studio でコネクタを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのコネクタを使用できません。

## [](#configure-input-source)ソースの設定

ソースは、指定された条件が満たされたときにフローを開始します。 次の入力元のいずれかを設定して、JMS Connector で使用できます。

- **\[JMS\] > \[On New Message\]**​  
    受信メッセージをリスンすることでフローを開始する
- **\[HTTP\] > \[Listener\]**​  
    設定されたホストとポートで要求を受信するたびにフローを開始する
- **Scheduler**​  
    時間ベースの条件が満たされたときにフローを開始する

たとえば、​**On New Message**​ ソースを設定する手順は、次のとおりです。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[JMS\] > \[On New Message\]**​ を選択します。
2. **\[On New Message\]**​ を Studio キャンバスにドラッグします。
3. **\[On New Message\]**​ 設定画面で、必要に応じて ​**\[Display Name (表示名)\]**​ 項目の値を変更します。
4. **\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックして、アプリケーション内のすべてのソースのインスタンスで使用できるグローバル要素を設定します。
5. **\[JMS Config (JMS 設定)\]**​ ウィンドウの ​**\[Connection (接続)\]**​ で、この設定に指定する接続種別のいずれかを選択します。
    
    - **Active MQ Connection (Active MQ 接続)**
    - **Active MQ Connection -No Connectivity Test - (Active MQ 接続 - 接続テストなし -)**​ (非推奨)
    - **Generic Connection (汎用接続)**

1. **\[General (一般)\]**​ タブで、コネクタの接続情報 (ブローカーで必要なライブラリ、JMS 仕様、キャッシュ戦略、認証、接続ファクトリーなど) を指定します。
2. **\[TLS/SSL\]**​ タブで、必要に応じて TLS 設定を指定します。
3. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略と XA 接続プールを指定します。
4. **\[OK\]**​ をクリックして、ウィンドウを閉じます。
5. **\[On New Message\]**​ 設定画面の ​**\[Destination (宛先)\]**​ でメッセージのコンシューム元である宛先の名前を指定します。
6. **\[On New Message\]**​ 設定画面で他の省略可能な項目を設定します。

## [](#add-connector-operation)フローにコネクタの操作を追加する

フローにコネクタの操作を追加すると、そのコネクタで実行する特定の操作をすぐに定義できます。

JMS Connector の操作を追加するには、次の手順に従います。

1. **\[Mule Palette (Mule パレット)\]**​ ビューで、​**\[JMS Connector\]**​ を選択し、目的の操作を選択します。
2. その操作を Studio キャンバスの入力元の右にドラッグします。

次のスクリーンショットは、Anypoint Studio の \[Mule Palette (Mule パレット)\] ビューの JMS Connector の操作を示しています。

![Anypoint Studio の右側にある \[Mule Palette (Mule パレット)\] ビューから JMS Connector のいずれかの操作を選択する](_images/jms-operations.png)

Figure 1. JMS Connector の操作

## [](#configure-global-element)コネクタのグローバル要素を設定する

接続の問題を回避するには、パブリッシュとコンシュームの両方に共有 JMS 設定を作成する代わりに、パブリッシュとコンシュームに個別の JMS 設定を作成します。JMS Connector にはメッセージのパブリッシュとコンシュームを目的として微調整された一連のデフォルト値が用意されています。設定する必要があるのは、使用する接続のみです。設定に関連するすべての操作のグローバルのデフォルト動作を定義し、カスタム動作が必要な操作でのみ各パラメーターを上書きすることができます。

JMS Connector のグローバル要素を設定する手順は、次のとおりです。

1. Studio キャンバスで操作を選択します。
2. 操作の設定画面で、​**\[Connector configuration (コネクタ設定)\]**​ 項目の横にあるプラス記号 (​**+**​) をクリックし、グローバル要素設定項目にアクセスします。
3. **\[JMS Config (JMS 設定)\]**​ ウィンドウの ​**\[Connection (接続)\]**​ で、この設定に指定する接続種別のいずれかを選択します。
    
    - **Active MQ Connection (Active MQ 接続)**
    - **Active MQ Connection -No Connectivity Test - (Active MQ 接続 - 接続テストなし -)**​ (非推奨)
    - **Generic Connection (汎用接続)**

1. **\[General (一般)\]**​ タブで、コネクタの接続情報 (ブローカーで必要なライブラリ、JMS 仕様、キャッシュ戦略、認証、接続ファクトリーなど) を指定します。
2. **\[TLS/SSL\]**​ タブで、必要に応じて TLS 設定を指定します。
3. **\[Advanced (詳細)\]**​ タブで、必要に応じて再接続戦略と XA 接続プールを指定します。
4. **\[Consumer (コンシューマー)\]**​ タブで、必要に応じて、フロー内にあるすべての ​**Consume**​ および ​**On New Message**​ 操作のグローバルのデフォルト動作の設定を定義します。
5. **\[Producer (プロデューサー)\]**​ タブで、必要に応じて、フロー内にあるすべての ​**Publish**​ および ​**Publish consume**​ 操作のグローバルのデフォルト動作の設定を定義します。
6. **\[OK\]**​ をクリックして、ウィンドウを閉じます。

次のスクリーンショットは、Anypoint Studio の JMS Connector の ​**\[Global Element Configuration (グローバル要素設定)\]**​ ウィンドウを示しています。

![JMS Connector の \[Global Element Configuration (グローバル要素設定)\] ウィンドウ](_images/jms-global-configuration.png)

Figure 2. JMS Connector の \[Global Element Configuration (グローバル要素設定)\]

XML エディターでは、​`<jms:config>`​ 設定は次のように記述されます。

```xml
<jms:config name="JMS_Config">
  <jms:active-mq-connection clientId="${env.clientId}"/>
</jms:config>
```

次の例では、この設定に関連付けられた ​**Consume**​ または ​**On New Message**​ 操作のいずれかでメッセージをコンシュームするときのデフォルトの​**セレクター**​動作を定義します。また、各 ​**Publish**​ または ​**Publish consume**​ 操作で​**存続期間**​ (TTL) が 60 秒の送信メッセージを生成します。

1. Studio で、​**\[Global Elements (グローバル要素)\]**​ タブに移動します。
2. **\[Create (作成)\]**​ をクリックします。
3. 検索条件ボックスに ​`jms`​ と入力し、​**\[JMS Config (JMS 設定)\]**​ を選択します。
4. **\[OK\]**​ をクリックします。
5. **\[JMS Config (JMS 設定)\]**​ ウィンドウの ​**\[Connection (接続)\]**​ で ​**\[Active MQ Connection (Active MQ 接続)\]**​ を選択します。
6. **\[Consumer (コンシューマー)\]**​ タブで ​**\[Selector (セレクター)\]**​ 項目を ​`JMSType`​ = \[INVOICE (請求書)\]\` に設定し、受信メッセージを請求書で絞り込みます。

![「Consumer (コンシューマー)」 タブで、受信メッセージを請求書で絞り込むように 「Selector (セレクター)」 項目を設定します。](/mulesoft/current/ja-jp/jms-connector/1.10/_images/jms-global-configuration-consumer.png)

Figure 3. JMS Connector のコンシューマーのグローバル設定

1. **\[Producer (プロデューサー)\]**​ タブで ​**\[Time to live (存続期間)\]**​ 項目を ​`60000`​ に設定し、メッセージが期限切れになって破棄されるまでブローカーに残るデフォルトの時間を定義します。

![「Producer (プロデューサー)」 タブで 「Time to live (存続期間)」 項目を設定し、メッセージがブローカーに残るデフォルトの時間を定義します。](/mulesoft/current/ja-jp/jms-connector/1.10/_images/jms-global-configuration-producer.png)

Figure 4. JMS Connector のプロデューサーのグローバル設定

XML エディターでは、​`<jms:config>`​、​`selector`​、および ​`timeToLive`​ の設定は次のように記述されます。

```xml
<jms:config name="JMS_Config">
  <jms:active-mq-connection/>
  <jms:consumer-config selector="JMSType = `INVOICE`"/>
  <jms:producer-config timeToLive="60000"/>
</jms:config>
```

これらプロパティは必要に応じて操作レベルで上書きできます。次の例では、より短い TTL でメッセージをパブリッシュします。グローバル要素で設定された ​**\[Time to live (存続期間)\]**​ 項目の値を上書きする手順は、次のとおりです。

1. Studio で、フローから ​**\[Publish\]**​ 操作を選択します。
2. **\[Publish\]**​ 設定画面で ​**\[Publish Configuration (パブリッシュ設定)\]**​ セクションまでスクロールダウンします。
3. **\[Time to live (存続期間)\]**​ 項目を ​`10000`​ に設定し、以前に設定したデフォルトのグローバル設定を上書きします。

![「Publish Configuration (パブリッシュ設定)」 セクションで、「Time to Live (存続期間)」 項目を設定して、以前に設定したデフォルトのグローバル設定を上書きします。](/mulesoft/current/ja-jp/jms-connector/1.10/_images/jms-publish-configuration-1.png)

Figure 5. JMS Connector のパブリッシュ設定の上書き

XML エディターでは、​`<jms:publish>`​ および ​`timeToLive`​ の設定は次のように記述されます。

```xml
<jms:publish config-ref="JMS_Config" timeToLive="10000"/>
```

## [](#configure-connection)ブローカーへの接続の設定

グローバル要素で接続を設定するには、​**\[ActiveMQ Connection (ActiveMQ 接続)\]**​ または ​**\[Generic Connection (汎用接続)\]**​ のいずれかを選択して接続を定義し、接続ライブラリと JMS 仕様をセットアップします。  
JMS Connector では、認証済み接続が必要な場合にログイン情報を指定することもできます。また、接続キャッシュを設定してアプリケーションのパフォーマンスを高めることもできます。

### [](#active-mq-接続の設定)Active MQ 接続の設定

JMS Connector では、​**\[ActiveMQ Connection (ActiveMQ 接続)\]**​ 設定を使用することで ActiveMQ 5 がサポートされます。この接続では、​`JMS_1_1 (Default)`​ または ​`JMS_1_0_2b`​ 仕様を使用できます。また、JMS の全般的なすべての接続パラメーターや、ActiveMQ でのみ表示されるカスタムパラメーターを設定することもできます。

ActiveMQ 接続を宣言したら、目的の設定に合わせて​**接続ファクトリー**​をカスタマイズします。接続のすべてのパラメーターにはデフォルト値があります。つまり、自分のユースケースに関連するパラメーターのみを設定する必要があります。また、ActiveMQ 接続では ​**\[Initial redelivery delay (初期再配信遅延)\]**​ などの ActiveMQ 実装専用のパラメーターが公開されています。

次の例では、​**ActiveMQ 接続**​を設定します。

1. Studio で、​**\[Global Elements (グローバル要素)\]**​ タブに移動します。
2. **\[Create (作成)\]**​ をクリックします。
3. 検索条件ボックスに ​`jms`​ と入力し、​**\[JMS Config (JMS 設定)\]**​ を選択します。
4. **\[OK\]**​ をクリックします。
5. **\[Connection (接続)\]**​ 項目で ​**\[ActiveMQ Connection (ActiveMQ 接続)\]**​ を選択します。
6. **\[Factory configuration (ファクトリー設定)\]**​ 項目で、​**\[Edit Inline (インライン編集)\]**​ を選択します。
7. **\[Broker url (ブローカー URL)\]**​ 項目値を、接続先のブローカーのアドレス (​`tcp://localhost:61616`​ など) に設定します。
8. **\[OK\]**​ をクリックします。

![ActiveMQ 接続の設定。](/mulesoft/current/ja-jp/jms-connector/1.10/_images/jms-activemq-configuration.png)

Figure 6. JMS Connector の ActiveMQ 設定

XML エディターでは、​`<jms:active-mq-connection>`​ および ​`<jms:factory-configuration>`​ 設定は次のように記述されます。

```xml
 <jms:config name="JMS_Config">
  <jms:active-mq-connection >
   <jms:factory-configuration brokerUrl="tcp://localhost:61616" />
  </jms:active-mq-connection>
 </jms:config>
```

### [](#汎用接続の設定)汎用接続の設定

**\[Generic Connection (汎用接続)\]**​ を使用して、任意のブローカー実装への接続を設定します。JMS Connector には JNDI (Java Naming and Directory Interface) ベースの接続ファクトリービルダーが用意されており、これによってアプリケーションのコンテキストで JNDI を使用して接続を設定できます。

次の例では、JNDI を使用して、​`JMS_2_0`​ 仕様を使用するように Artemis への ​**\[Generic Connection (汎用接続)\]**​ を設定します。

1. Studio で、​**\[Global Elements (グローバル要素)\]**​ タブに移動します。
2. **\[Create (作成)\]**​ をクリックします。
3. 検索条件ボックスに ​`jms`​ と入力し、​**\[JMS Config (JMS 設定)\]**​ を選択します。
4. **\[OK\]**​ をクリックします。
5. **\[Connection (接続)\]**​ 項目で ​**\[Generic Connection (汎用接続)\]**​ を選択します。
6. **\[Specification (仕様)\]**​ 項目で ​**JMS\_2\_0**​ を選択します。
7. **\[Connection factory (接続ファクトリー)\]**​ 項目で、​**\[Edit inline (インライン編集)\]**​ を選択します。
8. **\[Connection factory jndi name (接続ファクトリーの JNDI 名)\]**​ 項目を ​`ConnectionFactory`​ に設定します。
9. **\[Lookup destination (ルックアップ宛先)\]**​ 項目で、次のいずれかのオプションを選択します。
    
    - **NEVER**
        
        ルックアップは実行されず、宛先は既存の JMS セッションを使用して作成されます。
    - **TRY\_ALWAYS**
        
        JNDI を使用して宛先を探そうと試みて、存在しない場合は、現在の JMS セッションを使用して宛先を作成します。
    - **ALWAYS**
        
        JNDI 経由でキューまたはトピックが見つからない場合、ルックアップは失敗して ​`JMS:DESTINATION_NOT_FOUND`​ エラーが発生します。
10. **\[Name resolver builder (名前解決機能ビルダー)\]**​ 項目を選択します。
11. **\[Jndi initial context factory (JNDI 初期コンテキストファクトリー)\]**​ 項目を ​`org.apache.activemq.artemis.ActiveMQInitialContextFactory`​ に設定します。
12. **\[Jndi provider url (JDNI プロバイダー URL)\]**​ 項目を ​`tcp://localhost:61616?broker.persistent=false&broker.useJmx=false`​ に設定します。
13. **\[Provider properties (プロバイダープロパティ)\]**​ を ​**\[Edit inline (インライン編集)\]**​ に設定します。
14. プラス記号 (​**+**​) をクリックして、新しいプロバイダープロパティを追加します。
15. **\[Provider property (プロバイダープロパティ)\]**​ ウィンドウで、​**\[Key (キー)\]**​ 項目を ​`queue.jndi-queue-in`​ に設定し、​**\[Value (値)\]**​ 項目を ​`in.queue`​ に設定します。
16. **\[Finish (完了)\]**​ をクリックします。
17. ステップ 14 を繰り返します。
18. **\[Key (キー)\]**​ 項目を ​`topic.jndi-topic-in`​ に設定し、​**\[Value (値)\]**​ 項目を ​`in.topic`​ に設定します。
19. **\[OK\]**​ をクリックします。

![汎用接続の設定。](/mulesoft/current/ja-jp/jms-connector/1.10/_images/jms-generic-configuration.png)

Figure 7. JMS Connector の汎用接続

XML エディターでは、​`<jms:generic-connection>`​ および ​`<jms:jndi-connection-factory>`​ 設定は次のように記述されます。

```xml
<jms:config name="JMS_Config">
    <jms:generic-connection specification="JMS_2_0">
        <jms:connection-factory>
            <jms:jndi-connection-factory connectionFactoryJndiName="ConnectionFactory" lookupDestination="ALWAYS">
                <jms:name-resolver-builder
                        jndiInitialContextFactory="org.apache.activemq.artemis.ActiveMQInitialContextFactory"
                        jndiProviderUrl="tcp://localhost:61616?broker.persistent=false&amp;broker.useJmx=false">
                    <jms:provider-properties>
                        <jms:provider-property key="queue.jndi-queue-in" value="in.queue"/>
                        <jms:provider-property key="topic.jndi-topic-in" value="in.topic"/>
                    </jms:provider-properties>
                </jms:name-resolver-builder>
            </jms:jndi-connection-factory>
        </jms:connection-factory>
    </jms:generic-connection>
</jms:config>
```

### [](#接続ライブラリの設定)接続ライブラリの設定

JMS Connector はどの特定の実装にもバインドされていないため、何らかの接続種別を設定する場合は、常に JMS クライアント実装を含むライブラリを設定する必要があります。Studio のグローバル要素ビューに表示されている ActiveMQ 外部ライブラリと汎用外部ライブラリを設定できます。また、​`pom.xml`​ ファイルにライブラリの連動関係を手動で追加できます。

#### [](#activemq-の外部ライブラリ)ActiveMQ の外部ライブラリ

**\[ActiveMQ Connection (ActiveMQ 接続)\]**​ では、3 つのライブラリを設定できます。

- **ActiveMQ KahaDB**​  
    `activemq-kahadb-store`​ 連動関係は VM トランスポート (​`vm://localhost?broker.persistent=true`​ など) に基づいて永続的なメモリ内ブローカーを使用する場合のみ必須です。この連動関係は、有効な ​`org.apache.activemq.store.kahadb.KahaDBPersistenceAdapter`​ 実装を提供します。
    
    Studio の ​`pom.xml`​ ファイルでは、連動関係の追加は次のようになります。
    
    ```xml
    <dependency>
        <groupId>org.apache.activemq</groupId>
        <artifactId>activemq-kahadb-store</artifactId>
        <version>5.14.4</version>
    </dependency>
    ```
- **ActiveMQ ブローカー**​  
    `activemq-broker`​ 連動関係は VM トランスポート (デフォルトで設定される) に基づいてメモリ内ブローカーを使用する場合のみ必須です。この連動関係は、有効な ​`org.apache.activemq.broker.Broker`​ 実装を提供します。
    
    Studio の ​`pom.xml`​ ファイルでは、連動関係の追加は次のようになります。
    
    ```xml
    <dependency>
        <groupId>org.apache.activemq</groupId>
        <artifactId>activemq-broker</artifactId>
        <version>5.14.4</version>
    </dependency>
    ```
- **ActiveMQ クライアント**​  
    `activemq-client`​ 連動関係は常に必須です。有効な ​`org.apache.activemq.ActiveMQConnectionFactory`​ 実装を提供する連動関係を選択します。

Studio の ​`pom.xml`​ ファイルでは、連動関係の追加は次のようになります。

+

```xml
<dependency>
     <groupId>org.apache.activemq</groupId>
     <artifactId>activemq-client</artifactId>
     <version>5.14.4</version>
 </dependency>
```

これらのライブラリを \[Global Element (グローバル要素)\] ビューで設定する手順は、次のとおりです。

1. Studio で、​**\[Global Elements (グローバル要素)\]**​ タブに移動します。
2. **\[Create (作成)\]**​ をクリックします。
3. 検索条件ボックスに ​`jms`​ と入力し、​**\[JMS Config (JMS 設定)\]**​ を選択します。
4. **\[OK\]**​ をクリックします。
5. **\[Connection (接続)\]**​ 項目で ​**\[ActiveMQ Connection (ActiveMQ 接続)\]**​ を選択します。
6. **\[ActiveMQ KahaDB\]**​、​**\[ActiveMQ Broker (ActiveMQ ブローカー)\]**​、および ​**\[ActiveMQ Client (ActiveMQ クライアント)\]**​ ライブラリが表示されている ​**\[Required Libraries (必須のライブラリ)\]**​ セクションで ​**\[Configure…​ (設定…​)\]**​ ボタンをクリックし、連動関係をインストールします。
7. 次のインストールオプションのいずれかを選択します。
    
    - **Add recommended library (推奨されるライブラリを追加)**​: 推奨されるライブラリをインストールします。
    - **Use local file (ローカルファイルを使用)**​: ローカルファイルで必要なエンジンライブラリを探してインストールします。
    - **Add Maven dependency (Maven 連動関係を追加)**​: 連動関係を探してインストールします。

#### [](#汎用外部ライブラリ)汎用外部ライブラリ

**\[Generic Connection (汎用接続)\]**​ では、実装の接続ファクトリーで必要なすべてのライブラリを指定します。必ずアプリケーションへのすべての必須の連動関係を指定してください。

次の例では、Apache Artemis などの異なるクライアントライブラリとの汎用接続が必要な JMS 2.0 仕様を使用する接続用の汎用ライブラリを設定します。

Studio の ​`pom.xml`​ ファイルでは、連動関係の追加は次のようになります。

```xml
<dependency>
    <groupId>org.apache.activemq</groupId>
    <artifactId>artemis-jms-client-all</artifactId>
    <version>2.17.0</version>
</dependency>
```

これらのライブラリを \[Global Element (グローバル要素)\] ビューで設定する手順は、次のとおりです。

1. Studio で、​**\[Global Elements (グローバル要素)\]**​ タブに移動します。
2. **\[Create (作成)\]**​ をクリックします。
3. 検索条件ボックスに ​`jms`​ と入力し、​**\[JMS Config (JMS 設定)\]**​ を選択します。
4. **\[OK\]**​ をクリックします。
5. **\[Connection (接続)\]**​ 項目で ​**\[Generic Connection (汎用接続)\]**​ を選択します。
6. **\[JMS Client (JMS クライアント)\]**​ が表示されている ​**\[Required Libraries (必須のライブラリ)\]**​ セクションで ​**\[Configure…​ (設定)\]**​ ボタンをクリックし、連動関係をインストールします。
7. 次のインストールオプションのいずれかを選択します。
    
    - **Add recommended library (推奨されるライブラリを追加)**​: 推奨されるライブラリをインストールします。
    - **Use local file (ローカルファイルを使用)**​: ローカルファイルで必要なエンジンライブラリを探してインストールします。
    - **Add Maven dependency (Maven 連動関係を追加)**​: 連動関係を探してインストールします。

### [](#jms-仕様の設定)JMS 仕様の設定

設定する JMS ​**仕様**​は、接続に関連付けられるブローカー実装でサポートされる必要があります。サポートされない場合、接続は失敗します。 `JMS_2_0`​ でのみ使用可能な機能は、他の仕様では動作しません。

Studio で JMS 仕様を設定する手順は、次のとおりです。

1. Studio で ​**\[JMS Config (JMS 設定)\]**​ グローバル要素ウィンドウを開きます。
2. **\[Specification (仕様)\]**​ 項目で、次のサポートされる仕様のいずれかを選択します。
    
    - **JMS\_1\_1​ (デフォルト)**
    - **JMS\_1\_0\_2​b**
    - **JMS\_2\_0**
3. **\[OK\]**​ をクリックします。

![「Specification (仕様)」 項目で、サポートされる仕様のいずれかを選択する](/mulesoft/current/ja-jp/jms-connector/1.10/_images/jms-spec-config.png)

Figure 8. JMS Connector の仕様の設定

XML エディターでは、​`specification`​ 設定は次のように記述されます。

```xml
<jms:config name="JMS_Config" >
		<jms:active-mq-connection specification="JMS_1_0_2b" />
	</jms:config>
```

### [](#接続キャッシュの設定)接続キャッシュの設定

ブローカーに接続して必要な操作を実行するため、JMS Connector ではコンシューマーおよびプロデューサーの複数のセッションが作成されます。これらをキャッシュして再利用することで、アプリケーションのパフォーマンスを高めることができます。JMS Connector では、新規接続を作成するときに使用する ​**\[Caching strategy (キャッシュ戦略)\]**​ 項目を設定できます。デフォルトでは、コンシューマーとプロデューサーの両方がキャッシュされ、多くの同時インスタンスがメモリにキャッシュされます。

**\[No caching (キャッシュしない)\]**​ 設定を使用してセッションキャッシュを無効にしないでください。この設定は、すでに独自のキャッシュを管理しているカスタム接続ファクトリーでのみ使用します。

次の例では、キャッシュ戦略を設定します。

1. Studio で ​**\[JMS Config (JMS 設定)\]**​ グローバル要素ウィンドウを開きます。
2. **\[Caching strategy (キャッシュ戦略)\]**​ 項目で、​**\[Default caching (Default) (デフォルトキャッシュ (デフォルト))\]**​ を選択します。
3. **\[Session cache size (セッションキャッシュサイズ)\]**​ 項目を ​`100`​ に設定します。
4. **\[Cache producers (キャッシュプロデューサー)\]**​ を選択します。
5. **\[OK\]**​ をクリックします。

![「Caching strategy (キャッシュ戦略)」 項目で、目的のキャッシュ戦略を選択する](/mulesoft/current/ja-jp/jms-connector/1.10/_images/jms-caching-config.png)

Figure 9. JMS Connector のキャッシュ戦略の設定

XML エディターでは、​`<jms:caching-strategy>`​ および ​`<default-caching>`​ 設定は次のように記述されます。

```xml
<jms:config name="JMS_Config">
  <jms:active-mq-connection>
    <jms:caching-strategy>
      <jms:default-caching sessionCacheSize="100" consumersCache="false" producersCache="true"/>
    </jms:caching-strategy>
  </jms:active-mq-connection>
</jms:config>
```

次の XML 例では、​`<jms:no-caching/>`​ 設定は次のように記述されます。

```xml
<jms:config name="JMS_Config">
  <jms:generic-connection connectionFactory="customConnectionFactory">
    <jms:caching-strategy>
        <jms:no-caching/>
    </jms:caching-strategy>
  </jms:generic-connection>
</jms:config>
```

### [](#認証用のクライアント識別子とログイン情報の設定)認証用のクライアント識別子とログイン情報の設定

クライアント識別子は、接続およびそのオブジェクトを、クライアントの代わりにプロバイダーによって保持される状態と関連付けるものです。これは、共有されていない永続的なサブスクリプションを識別するために必要です。​**\[Client id (クライアント ID)\]**​ で識別されるクライアント状態は、同時に 1 つの接続によってのみ使用できます。

次の例では、認証済み接続とクライアント識別子を設定します。

1. Studio で ​**\[JMS Config (JMS 設定)\]**​ グローバル要素ウィンドウを開きます。
2. **\[Connection (接続)\]**​ セクションで、​**\[Username (ユーザー名)\]**​ 項目を ​`${env.user}`​ に設定し、​**\[Password (パスワード)\]**​ 項目を ​`${env.pass}`​ に設定します。
3. **\[Client id (クライアント ID)\]**​ 項目を ​`${env.clientId}`​ に設定します。
4. **\[OK\]**​ をクリックします。

![「\[Connection (接続)\] セクションで、\[Username (ユーザー名)\]、\[Password (パスワード)\]、\[Client id (クライアント ID)\] 項目を設定する。」](_images/jms-authentication-config.png)

Figure 10. JMS Connector の認証済み接続とクライアント識別子の設定

XML エディターでは、​`username`​、​`password`​、および ​`clientId`​ の設定は次のように記述されます。

```xml
<jms:config name="JMS_Config">
  <jms:active-mq-connection username="${env.user}" password="${env.pass}" clientId="${env.clientId}"/>
</jms:config>
```

## [](#view-app-log)アプリケーションログの表示

問題を確認するため、アプリケーションログを次の方法で表示できます。

- アプリケーションを Anypoint Platform から実行している場合、出力は Anypoint Studio のコンソールウィンドウに表示される。
- コマンドラインから Mule を使用してアプリケーションを実行している場合、アプリケーションログは OS コンソールに表示される。

アプリケーションのログファイル (​`log4j2.xml`​) でログファイルパスがカスタマイズされていない場合、デフォルトの場所 ​`MULE_HOME/logs/<app-name>.log`​ でアプリケーションログを表示することもできます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [Anypoint Studio を使用したコネクタの設定](https://docs.mulesoft.com/connectors/introduction/intro-config-use-studio)
- [JMS Connector リファレンス](https://docs.mulesoft.com/jp/jms-connector/1.10/jms-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)