---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f4cc2fffeddb3e8cf4585018b194a0de6dc603d5c7dd198b618e38abf461af8a
title: Windows ゲートウェイサービス設定ガイド
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/connectors/windows-gateway-services/windows-gateway-services-guide-mule4.md
canonical_url: https://docs.mulesoft.com/jp/connectors/windows-gateway-services/windows-gateway-services-guide-mule4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c73936723c0716b9f89d1a8515b3b059aea73d61e0a0a7b865dd648936b1717f
description: MuleSoft Documentation Site
products:
  - Connectors
latest: true
---
# Windows ゲートウェイサービス設定ガイド

Anypoint Windows ゲートウェイサービスは、Windows プラットフォームの専用機能への接続を実現します。これは次のコネクタで使用されます。

- [MSMQ Connector](https://docs.mulesoft.com/jp/msmq-connector/latest/)
- [Dynamics CRM Connector](https://docs.mulesoft.com/microsoft-dynamics-crm-connector/latest/)
- [Dynamics AX Connector](https://docs.mulesoft.com/microsoft-dynamics-ax-connector/latest/)

## [](#始める前に)始める前に

- `Java 暗号化拡張機能`​は、Mule がインストールされているサーバーにインストールされている必要があります。コネクタが HTTPS を使用して安全に通信するためには、JCE パッケージが必要です。Oracle Web サイトから各自の Java バージョンの JCE をインストールできます。
    
    [Oracle Java Downloads (Oracle Java ダウンロード)](http://www.oracle.com/technetwork/java/javase/downloads/index.html)
- Windows Server 2008 R2 が動作しているサーバー上で TLS 1.2 を有効にするためには、適切なサブキー (Client や Server) で ​`DisabledByDefault`​ エントリを作成して、​`「0」`​に設定する必要があります。デフォルトではこのエントリはレジストリには表示されず、​`「1」`​に設定されています。 [TLS/SSL Settings (TLS/SSL 設定)](https://technet.microsoft.com/en-us/library/dn786418\(v=ws.11\).aspx#BKMK_SchannelTR_TLS12)
- インストールには、Windows 2008 Server、Windows 2008 R2 Server、または Windows 2012 Server、および .NET Framework 4.5 以降が必要です。

## [](#windows-ゲートウェイサービスのインストール)Windows ゲートウェイサービスのインストール

Windows ゲートウェイサービスをインストールする手順は、次のとおりです。

1. [Windows ゲートウェイサービスインストーラーをダウンロード](https://repository-master.mulesoft.org/nexus/content/repositories/releases/org/mule/modules/anypoint-windows-gateway-service/1.12.0/anypoint-windows-gateway-service-1.12.0.zip)​します。
2. ソフトウェアディストリビューションを展開します。
3. `Anypoint-Windows-Gateway-Service.exe`​ ファイルをダブルクリックします。
4. **\[Options (オプション)\]**​ をクリックしてインストール場所を変更するか、または ​**\[Install (インストール)\]**​ をクリックしてインストールを開始します。
5. ゲートウェイサービスで MSMQ Connector を使用する場合は、Anypoint Studio で接続を設定する際に使用しますので、表示される認証トークンをコピーします。使用しない場合は、このステップをスキップしてください。
    
    1. トークンをコピーしたら ​**\[Install (インストール)\]**​ をクリックします。
        
        インストールが完了すると、​`readme.txt`​ ファイルを開いて追加の説明を表示するためのオプションが表示されます。
6. **\[Finish (完了)\]**​ をクリックして終了します。
7. インストールによって Anypoint Windows ゲートウェイサービスが作成され、インストーラーによって起動されます。

Windows 7 で実行中のサービスを表示するには、コントロールパネルの \[表示方法\] オプションが \[小さいアイコン\] に設定されている状態で、​**\[コントロール パネル\] > \[管理ツール\] > \[サービス\]**​ を選択します。サービスが \[Anypoint Gateway (Anypoint ゲートウェイ)\] として表示されます。

## [](#anypoint-ゲートウェイの設定)Anypoint ゲートウェイの設定

Windows ゲートウェイサービスはデフォルトで ​`c:\Program Files(x86)\Anypoint Gateway for Windows`​ にインストールされます。このフォルダーには、​`Mule.SelfHost.exe`​ 実行ファイルと ​`Mule.SelfHost.exe.config`​ 設定ファイルが入っています。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このフォルダーに設定ファイルが表示されない場合、Windows 7 では、コントロールパネルの [表示方法] オプションが [小さいアイコン] に設定されている状態で、​<strong>[コントロール パネル] &gt; [フォルダー オプション] &gt; [表示] &gt; [隠しファイル、隠しフォルダー、および隠しドライブを表示する]</strong>​ を選択します。</td></tr></tbody></table>

実行ファイルは、新しい Web サーバーをポート 9333 (デフォルト) で開始します。このポートは、HTTPS を使用した安全な接続のみを受け入れます。ゲートウェイがリッスンするポート番号は、​`Mule.SelfHost.exe.config`​ 設定ファイルの次の場所で変更できます。

```xml
<appSettings>
    <!-- Configure the service to listen on the following address. -->
    <add key="OwinHostAddress" value="https://+:9333/"/>
    ...
</appSettings>
 ...
<system.serviceModel>
    <services>
      <service behaviorConfiguration="routing"
          name="System.ServiceModel.Routing.RoutingService">
        <host>
          <baseAddresses>
            <add baseAddress="https://*:9333/router"/>
          </baseAddresses>
    ...
</system.serviceModel>
```

この Web サーバーは、インストール時に自動的に生成される自己署名 SSL 証明書を使用します。証明書は、ローカルコンピューター証明書ストアの Personal フォルダーに入っています。

![ローカルコンピューター証明書ストア](/mulesoft/current/ja-jp/connectors/_images/win-gw-local-computer-cert-store.png)

Windows サービスは、自己ホスト型 Web サーバーの ​`http.sys`​ に依存するため、ポート番号や SSL 証明書を変更した場合は、Windows の再設定が必要です。この作業は、インストールディレクトリにある Register-SslCert.ps1 PowerShell スクリプトが行います。ポートまたは証明書を変更した場合は、PowerShell コンソールから次のコマンドを実行してください。

Register-SslCert.ps1 <certificate-thumbprint> <windows-account> <port>

- `<certificate-thumbprint>`​: SSL 証明書のサムプリント。ローカルストアアカウントの Personal フォルダーに格納する必要があります。
- `<windows-account>`​: ポートを登録する権限を受け取る Windows ユーザーまたはグループ。Windows サービスやコンソールアプリケーションを偽装するアカウントは、このグループに属している必要があります。
- `<port>`​: 設定ファイルで設定した HTTP ポート (デフォルトは ​**9333**​)。

例:

Register-SslCert.ps1 a495cbf8c4af496f1ef81efb224c8097d039f922 everyone 9333

## [](#msmq-connector-設定)MSMQ Connector 設定

### [](#セキュリティの考慮事項)セキュリティの考慮事項

Mule Runtime で実行中の MSMQ Connector について、サービスは最初に RFC 2616 の指定に従って HTTP 認証ヘッダーを調べることで、呼び出しを認証します。

認証は、MSMQ Connector が使用する、この一意のセキュリティトークンによって行われます。このトークンは、Mule スキームを使用してゲートウェイに送信されるすべての HTTP 要求に含まれます。次の例では、MSMQ がゲートウェイを活用して、このセクションで指定されているようにセキュリティトークンを送信することで特定のキューに接続しています。

```text
GET: https://localhost:9333/msmq?count=50
Authorization: mule 3nGdw7W+G1fSO2YBEHDmpo4N1Tg=
Mule-Msmq-Queue-Name: .\private$\out
Mule-Api-Version: 1.0
```

認証トークンは、コネクタとゲートウェイ設定ファイルで一致する必要があります。次の例は、ゲートウェイ設定ファイルの Mule.SelfHost.exe.config でトークンがどのように設定されるかを示しています。

```xml
<appSettings>
    <!-- Token that must be sent by the Mule connector's client in the Authorization header when accessing the Rest Api. -->
    <add key="mule-auth-token" value="3nGdw7W+G1fSO2YBEHDmpo4N1Tg="/>
</appSettings>
```

Mule Runtime で実行されるコネクタを設定する際には、ゲートウェイアクセストークン設定 (コネクタの XML 設定にある accessToken 属性) で認証トークン値を設定してください。

**注意:**​ Windows ゲートウェイサービスのインストーラーは、最初のインストール時に、コーラーが使用する暗号化されたセキュアトークンを自動的に生成します。このトークンは、Mule アプリケーションに簡単にコピーできるように、インストール中に表示され、クリップボードに格納されます。

### [](#カスタム-http-ヘッダーによる-windows-ユーザーの偽装)カスタム HTTP ヘッダーによる Windows ユーザーの偽装

ゲートウェイが処理するコネクタの代わりにコールを実行するユーザーは、2 つのカスタム HTTP ヘッダーである mule-impersonate-username と mule-impersonate-password によって認証されます。

これらの 2 つのヘッダーは、Windows ゲートウェイサービスが動作している Active Directory フォレストにある既存ユーザーの Windows ログイン情報、またはサービスをホストしているマシンのローカルアカウントの Windows ログイン情報を表します。これらの HTTP ヘッダーが HTTP 要求に含まれている場合、Windows ゲートウェイサービスはこのユーザーを認証して偽装してから、コネクタが必要とする操作を実行します。これにより、Windows ログイン情報を使用して正しいアクセス制御リスト権限を設定できます。

## [](#msmq-connector-とゲートウェイのインタラクション)MSMQ Connector とゲートウェイのインタラクション

次の図は、MSMQ Connector とゲートウェイとのインタラクションと、使用する主なコンポーネントを示しています。

![Windows ゲートウェイサービス ASP .NET Web API と、選択した OS の JVM で Mule Runtime および Jersey HTTP クライアントが実行されている Mule ESB](/mulesoft/current/ja-jp/connectors/_images/msmq-windows-gateway.png)

### [](#msmq-設定)MSMQ 設定

MSMQ Connector にのみ関連する設定を次の表に示します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 30%;">
<col style="width: 70%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プロパティ</th>
<th class="tableblock halign-left valign-top">使用方法</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>invalid-queue-name</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>読めないメッセージの移動先となるキューの名前。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>transaction-timeout</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コネクタによって取得された後のメッセージの処理タイムアウト。クリーンアップタスクがタイムアウトの時間切れになったメッセージを見つけると、メインキューに戻して再び使用できるようにします。詳細は、コネクタユーザーガイドの 2 段階コミットのセクションを参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>invalid-message-timeout</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージのペイロードが不適切なフォーマッターで解析された場合の無効なメッセージのタイムアウト。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>cleanup-delay</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージが処理用に取得されてから、クリーンアップタスクが時間切れになったメッセージを探し始めるまでの遅延時間。詳細は、コネクタユーザーガイドの 2 段階コミットのセクションを参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>cleanup-username</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>(省略可能) クリーンアップタスクを実行する際に偽装するユーザー。この設定を空白にすると、サービスを実行しているユーザーアカウントが使用されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>cleanup-password</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>(省略可能) クリーンアップタスクを実行する際に偽装するユーザーのパスワード。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#リモートキューからの-windows-ユーザーの偽装)リモートキューからの Windows ユーザーの偽装

キューで認証が必要であるとマークされている場合、設定で指定されているようにコーラーユーザーを偽装することができます。さらに、リモートキューを使用している場合は、この動作を上書きするための特別なヘッダーがコネクタにあります。

### [](#work-with-remote-queues)リモートキューの操作

Anypoint Gateway サービスが 1 つのマシンで実行され、別のマシンのリモートキューにアクセスする必要がある場合は、(環境設定に基づいて) 次のオプションのいずれかを実行する必要があります。

- マシンのグループ化を確認する
    
    1. 両方のマシンが同じワークグループに属していることを確認します。
    2. 匿名アクセスが有効になっていない場合、リモートキューの ​`Anonymous`​ ユーザーにフルアクセス権を付与します。
    3. これらの更新された匿名アクセス設定で ​`GET`​ 操作が正常に動作することを確認します。
- ドメインメンバーシップと権限を付与する
    
    1. 両方のマシンが同じドメインのメンバーであることを確認します。
    2. Anypoint Gateway サービスを実行しているマシンをリモートキューの権限設定に追加します。リモートキューのこのマシンへのフルアクセス権を付与します。
    3. これらのドメインと権限の設定で ​`GET`​ 操作が正常に機能することを確認します。

### [](#負荷分散設定)負荷分散設定

Windows ゲートウェイサービスは、フォールトトレランスを高めるために負荷分散設定での動作をサポートしています。複数のゲートウェイサービスインスタンスを実行する場合は、重複しない間隔で MSMQ バックグラウンドジョブを実行するように各メンバーを設定する必要があります。

MSMQ バックグラウンドジョブの処理は、デフォルトでは正時から 10 分間隔で実行されます。負荷分散設定において、複数のゲートウェイインスタンスが同時にキューのクリーンアップを実行しないようにするには、​`cleanup-delay`​ と呼ばれる設定を、ゲートウェイインスタンスごとに行う必要があります。この場合に各マシンで推奨される値は (10 / instanceCount) \* (instanceNumber - 1) で、instanceNumber は 1 …​ n の整数です。

たとえば、マシンが 2 台のクラスターでは、cleanup-delay をマシン 1 では 0、マシン 2 では 5 に設定します。マシンが 3 台のクラスターでは、cleanup-delay をマシン 1 では 0、マシン 2 では 3、マシン 3 では 6 に設定します。このオフセットが正しく適用されるように、NTP や同等のメカニズムでクラスター内のマシンのクロックを同期させます。

`cleanup-delay`​ 設定は ​`Mule.SelfHost.config`​ ファイルにあります。

```xml
<appSettings>
    <!-- MSMQ: Delay in minutes to launch the cleanup process for sub-queues -->
    <add key="cleanup-delay" value="0"/>
</appSettings>
```

**注意:**​ 負荷分散設定において、関与するノード (MSMQ、ゲートウェイ) がワークグループに属していてドメインには結合されていない場合には、ゲートウェイサービスを「管理者として実行」するように設定する必要があります。同じドメインに結合した場合は、ドメイン管理者は関与する各ノードとオブジェクト (キュー) の権限を適切に設定する必要があります。

## [](#windows-ゲートウェイサービスのトラブルシューティング)Windows ゲートウェイサービスのトラブルシューティング

Windows ゲートウェイサービスは、組み込み .NET トレースシステムを活用します。トレースメッセージはスイッチ経由でリスナーに送信され、特定のストレージメディアに連結されます。コネクタが使用するトレースソースのリスナーは、設定ファイルで指定します。

```xml
<sharedListeners>
   <add name="console" type="System.Diagnostics.ConsoleTraceListener" />
   <add name="file" type="System.Diagnostics.TextWriterTraceListener" initializeData="mule.gateway.log" />
   <add name="etw" type="System.Diagnostics.Eventing.EventProviderTraceListener, System.Core, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089" initializeData="{47EA5BF3-802B-4351-9EED-7A96485323AC}" />
</sharedListeners>

<sources>
    <source name="mule.gateway">
        <listeners>
            <clear />
            <add name="console" />
            <add name="etw"/>
        </listeners>
    </source>
</sources>
```

上の例では、出力コンソール用、ファイル用、そして Windows イベントトレーシング (ETW) 用に 3 つのリスナーを設定しています。mule.gateway コネクタ用のトレースソースは、コンソールと ETW にのみトレースを出力するように設定されています。

### [](#トレースレベルの変更)トレースレベルの変更

Windows ゲートウェイサービスは、\[Information (情報)\] イベントをログに記録するように設定されています。この設定は ​`<switches>`​ 要素で行います。すべてをログに記録する場合は、トレースレベルを設定要素で \[Verbose (冗長)\] レベルに変更してください。

設定ファイルの ​`<switch>`​ レベルでトレースレベルを設定します。

```xml
<switches>
    <add name="mule.gateway" value="Information" />
</switches>
```

他にも次のレベルが使用できます。

- Error (エラー): エラー処理メッセージを出力
- Warning (警告): 警告とエラー処理メッセージを出力
- Information (情報): 情報メッセージ、警告、およびエラー処理メッセージを出力
- Off (オフ): トレースを無効化

Windows ゲートウェイサービス内のルーティングサービスをトレースまたはデバッグするには、ルーティングサービスの接続時に生成されたエラーの詳細を取得するための設定を有効にします。この情報をトレースリスナーで取得するには、​`serviceDebug`​ 要素の ​`includeExceptionDetailInFaults`​ 属性で有効にします。これを行うには、その値を ​`true`​ に設定します。

```xml
<serviceBehaviors>
  <behavior name="routing">
    ...
    <serviceDebug includeExceptionDetailInFaults="true" />
  </behavior>
</serviceBehaviors>
```

この設定は、サービスが返すエラーメッセージを拡張して、原因の内部スタックトレースを追加します。このことが、場合によっては問題を理解するのに役立つ可能性があります。

### [](#コマンドラインからのコンソールトレースの有効化)コマンドラインからのコンソールトレースの有効化

問題のトラブルシューティングに役立つ手段の 1 つは、コンソールリスナーを有効にして (デフォルトでは有効ですが、有効ではない場合には、リスナーセクションに追加する必要があります)、Windows ゲートウェイサービスをコマンドラインから実行することです。

コンソールでは、要求、応答、警告、エラーなど、トレースされている情報をリアルタイムで見ることができます。コネクタがゲートウェイに正しく接続されているかどうかを確認したり、障害につながる可能性がある、考えられる他の原因を確認したりするのに便利です。

1. コンソールリスナーが有効になっていない場合は、​`リスナー`​コレクションに追加することで有効にします。
    
    ```xml
    <sources>
        <source name="mule.gateway">
            <listeners>
                <clear />
                <add name="console" />
                ...
            </listeners>
        </source>
    </sources>
    ```
2. コマンドラインから実行するには、Anypoint ゲートウェイサービスを停止します。
3. Anypoint ゲートウェイサービスがインストールされているフォルダー (デフォルトでは ​`c:\Program Files(x86)\Anypoint Gateway for Windows`​) に移動します。
4. Mule.SelfHost.exe アプリケーションを実行します。コンソールが実行され、イベントのトレース結果がリアルタイムで表示されます。
5. トラブルシューティングが完了したら、コンソールを閉じて Windows サービスを再起動してください。

### [](#windows-イベントトレーシングの有効化)Windows イベントトレーシングの有効化

Windows イベントトレーシング (ETW) は、カーネルレベルでイベントのトレースを実行する非常に効率的な組み込みパブリッシュ/サブスクライブメカニズムです。I/O に依存してファイルやデータベースなどに永続的に保存する従来のトレースソリューションと比較して、この機能を使用するにあたってオーバーヘッドはほとんどありません。Windows の組み込みメカニズムであるため、オペレーティングシステムの多くのサービスやコンポーネントもこの機能を使用しています。そのため、トラブルシューティングの対象は、アプリケーションだけではなく、同じ実行中に関与する多くの OS コンポーネントにも及びます。

ETW では、一部のアプリケーションがイベントをキュー (プロバイダー) にパブリッシュし、他のアプリケーションが ETW セッションを介してリアルタイムでこれらのキューからイベントをコンシュームします。プロバイダーでイベントがパブリッシュされると、そのキューからイベントを収集するセッションが発生しない限り、イベントはどこにも行きません。(イベントは持続的ではありません。)

​.NET のトレースシステムには、ETW 用のトレースリスナーである EventProviderTraceListener があり、ETW がトレースを収集するために使用するセッション識別子で設定できます。

```xml
<sharedListeners>
   <add name="etw"type="System.Diagnostics.Eventing.EventProviderTraceListener, System.Core, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b77a5c561934e089" initializeData="{47EA5BF3-802B-4351-9EED-7A96485323AC}"/>
</sharedListeners>
```

この例では、この識別子にセッションが関連付けられています。

`{47EA5BF3-802B-4351-9EED-7A96485323AC}`

### [](#セッショントレースの収集)セッショントレースの収集

1. Windows コンソールを開いて、次のコマンドで新しいセッションを開始します。
    
    logman start mysession -p {47EA5BF3-802B-4351-9EED-7A96485323AC} -o etwtrace.etl -ets
2. 次のコマンドを実行してセッションを停止します。
    
    logman stop mysession -ets
    
    トレースセッションデータが入った ​`etwtrace.etl`​ ファイルが生成されます。
3. 次のコマンドで、人間が読めるファイルを生成します。
    
    tracerpt etwtrace.etl

このコマンドは、有益な情報を ​`dumpfile.xml`​ というテキストファイルに転送します。詳細については、「Tracerpt」を参照してください。

## [](#関連情報)関連情報

- [RFC 2616](https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.8)​。
- [Windows ゲートウェイサービスのダウンロード](https://repository-master.mulesoft.org/nexus/content/repositories/releases/org/mule/modules/anypoint-windows-gateway-service/1.12.0/anypoint-windows-gateway-service-1.12.0.zip)​。
- [JCE のダウンロード](http://www.oracle.com/technetwork/java/javase/downloads/)​。
- [Tracerpt](http://technet.microsoft.com/en-us/library/cc732700.aspx)​。
- [DisabledByDefault エントリの作成](https://technet.microsoft.com/en-us/library/dn786418\(v=ws.11\).aspx#BKMK_SchannelTR_TLS12)​。
- Windows ゲートウェイサービスは、次のテクノロジーとフレームワークを利用しています。
    
    ASP.NET Web API は、未処理のメッセージを送受信するための HTTP Web API を提供します。
    
    [OWIN](http://owin.org/)​ は HTTP 層を提供します。Open Web Interface for .NET (OWIN) は、アプリケーションを Web サーバーの機能と切り離し、すべての HTTP 関連処理をホスティングプラットフォームから独立させるための層を提供するオープンな仕様です。
    
    Katana は、OWIN アプリケーションの自己ホスティングおよび IIS ホスティングを処理する OWIN の Microsoft 実装を提供します。
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)