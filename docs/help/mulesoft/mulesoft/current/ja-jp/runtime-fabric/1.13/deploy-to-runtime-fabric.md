---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 261c65b7bc2912475e6137d1630c79034ba8a841fcea602ebfa2e3cbb04fd662
title: Runtime Fabric への Mule アプリケーションのデプロイ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/deploy-to-runtime-fabric.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/deploy-to-runtime-fabric
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d82246b94493ee8275007e684a4b580b5f227ba74cc45d234983941d4772059a
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# Runtime Fabric への Mule アプリケーションのデプロイ

Mule アプリケーションを Anypoint Runtime Fabric の Mule Runtime サーバーにデプロイします。

本番環境にデプロイされるアプリケーションは、本番以外のアプリケーションから分離された Runtime Fabric のインスタンスにデプロイされる必要があります。

アプリケーションをデプロイしたら、デプロイされたアプリケーションのインバウンドトラフィックをテストできます。

## [](#runtime-fabric-に-mule-アプリケーションをデプロイする)Runtime Fabric に Mule アプリケーションをデプロイする

デプロイメントプロセス全体には次の手順が含まれます。

1. アプリケーションとデプロイメント対象を選択する
2. デプロイメント対象を設定する
3. アプリケーションの公開エンドポイントを設定する (自己管理型 Kubernetes の場合) (自己管理型 Kubernetes の Runtime Fabric のみ)
4. アプリケーションのネットワーク設定を指定する (VM/ベアメタルの Runtime Fabric のみ)
5. 複製をセットアップする
6. (省略可能) TLSv1 および TLSv1.1 を有効にする
7. アプリケーションプロパティを設定する
8. アプリケーションをデプロイする

### [](#前提条件)前提条件

アプリケーションを Anypoint Runtime Fabric にデプロイする前に、次のことを実行します。

- Anypoint Runtime Fabric をインストールして設定する。詳細は、​[VM/ベアメタル上の Runtime Fabric](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-create-rtf-arm)​ または​[自己管理型 Kubernetes 上の Runtime Fabric](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-self-managed)​ のインストール手順を参照してください。
- Runtime Fabric が環境に関連付けられていることを確認する。​[「ビジネスグループと環境の Anypoint Runtime Fabric への関連付け」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/associate-environments)​を参照してください。
- アプリケーションのリソース割り当て要件を決定する。詳細は、​[「Runtime Fabric でのアプリケーションリソース割り当ての決定」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/deploy-resource-allocation)​を参照してください。
- Runtime Fabric にアプリケーションをデプロイするために「​**Exchange Contributors (Exchange コントリビューター)**​」権限が必要かどうかを確認する。
- アプリケーションを特定のドメイン (エンドポイント) にデプロイするには、環境にドメイン (エンドポイント) がセットアップされていることを確認する。​[「自己管理型 Kubernetes の Runtime Fabric のイングレスの設定」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/custom-ingress-configuration)​または​[「Anypoint Runtime Fabric でのインバウンドトラフィックの有効化 (VM/ベアメタル)」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/enable-inbound-traffic)​を参照してください。

### [](#アプリケーションとデプロイメント対象を選択する)アプリケーションとデプロイメント対象を選択する

1. [Anypoint Platform](https://anypoint.mulesoft.com)​ にサインインします。
2. **\[Runtime Manager\]**​ に移動し、​**\[Applications (アプリケーション)\]**​ を選択します。
3. **\[Deploy application (アプリケーションをデプロイ)\]**​ をクリックします。
4. **\[Application Name (アプリケーション名)\]**​ 項目で、アプリケーションに名前を付けます。
    
    名前に使用できるのは、小文字の英数字、ハイフン、およびアンダースコアのみです。
5. **\[Choose File (ファイルを選択)\]**​ をクリックしてデプロイするアプリケーションを選択し、次のいずれかのオプションを選択します。
    
    - **Import file from Exchange (Exchange からファイルをインポート)**​: Anypoint Exchange に保存されている Mule アプリケーションを選択します。
    - **Upload file (ファイルをアップロード)**​: ファイルシステムから Mule アプリケーションファイルを選択します。
6. **\[Deployment Target (デプロイメント対象)\]**​ ドロップダウンリストから、Runtime Fabric の名前を選択します。
7. **\[Runtime Version (ランタイムバージョン)\]**​ ドロップダウンリストから、Mule Runtime エンジンバージョンを選択します。
    
    **\[Deployment Target (デプロイメント対象)\]**​ タブ、​**\[Ingress (イングレス)\]**​ タブ、​**\[Properties (プロパティ)\]**​ タブ、​**\[Logs (ログ)\]**​ タブ、​**\[JVM\]**​ タブが表示されます。これらのタブを使用して、アプリケーションの追加設定情報を入力します。

### [](#アプリケーションの公開エンドポイントを設定する-自己管理型-kubernetes-の場合)アプリケーションの公開エンドポイントを設定する (自己管理型 Kubernetes の場合)

自己管理型 Kubernetes の Runtime Fabric にデプロイされたアプリケーションの公開エンドポイントを設定する手順は次のとおりです。

アプリケーションに使用可能なドメインおよびパスは、Runtime Fabric システム管理者が設定したイングレスリソーステンプレートから取得されます。詳細は、​[「Use Custom Ingress Resource Templates in Runtime Fabric on Self-Managed Kubernetes (自己管理型 Kubernetes の Runtime Fabric でのカスタムイングレスリソーステンプレートの使用)」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/custom-ingress-configuration)​を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ドメインを選択しない場合、アプリケーションは空のドメインにデプロイされます。</td></tr></tbody></table>

1. **\[Ingress (イングレス)\]**​ を選択します。
2. **\[Host (ホスト)\]**​ ドロップダウンリストからアプリケーションのホストを選択します。
3. ホスト名にワイルドカードが使用されている場合、​**\[Subdomain (サブドメイン)\]**​ 項目でサブドメインを追加します。
    
    **\[Subdomain (サブドメイン)\]**​ 項目はホスト名にワイルドカードが使用されている場合のみ使用できます。
4. **\[Path (パス)\]**​ 項目で、アプリケーションのエンドポイントに URL パスを追加します。
    
    ![アプリケーションのエンドポイントのホストとパスが設定されます。](/mulesoft/current/ja-jp/runtime-fabric/1.13/_images/rtf-ingress-endpoint.png)
5. エンドポイントをプレビューするには、生成されたプレビューリンクをクリックします。
6. 別のエンドポイントを追加するには、​**\[+ Add Endpoint (+ エンドポイントを追加)\]**​ をクリックします。

### [](#アプリケーションの公開エンドポイントを設定する-vmベアメタルの場合)アプリケーションの公開エンドポイントを設定する (VM/ベアメタルの場合)

VM/ベアメタルの Runtime Fabric にデプロイされたアプリケーションの公開エンドポイントとネットワーク設定を定義する手順は次のとおりです。

まず​[インバウンドトラフィックを手動で有効化](https://docs.mulesoft.com/jp/runtime-fabric/1.13/enable-inbound-traffic)​する必要があります。アプリケーションがポート 8081 で接続を受け入れるように設定されていることを確認します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">複数の FQDN を使用して Runtime Fabric インスタンスにアクセスするには、​<code>subjectAltName</code>​ 証明書プロパティに DNS エントリを追加します。証明書の ​<code>subjectAltName</code>​ プロパティに複数の DNS エントリが指定されている場合は、​<strong>[Public endpoint (公開エンドポイント)]</strong>​ セクションに利用できる URL のリストが表示されます。デプロイされた各アプリケーションのアドレスに使用できる FQDN は 1 つのみです。</td></tr></tbody></table>

1. **\[Ingress (イングレス)\]**​ を選択します。
    
    イングレスは新規のアプリケーションデプロイメントで自動的に有効になります。
2. イングレスを有効なままにするには、​**\[Domain (ドメイン)\]**​ ドロップダウンリストから適切なドメインを選択します。
    
    または、既存のアプリケーションのインバウンドトラフィックを有効化するには、適切なドメインを選択します。
3. 新規アプリケーションのインバウンドトラフィックを無効化するには、ドメイン選択をクリアします。
    
    選択をクリアするには、ドメイン名を強調表示し、\[Delete (削除)\] を押します。
4. 必要に応じて次のオプションを有効または無効にします。
    
    - **Last-Mile security (Last-Mile セキュリティ)**​: 転送された HTTPS 接続の TLS の終了と復号化がアプリケーションで行われる。このオプションでは Mule アプリケーションに SSL 証明書が含まれている必要があり、より多くの CPU リソースも必要です。
    - **Forward SSL session (SSL セッションを転送)**​: セッション中に SSL 転送を有効にする。
        
        SSL は、主にクライアント認証で使用されます。​[「クライアント認証の有効化」](https://docs.mulesoft.com/jp/anypoint-security/enable-client-authentication)​を参照してください。SSL 転送は、HTTP リクエストヘッダーでクライアント証明書の詳細を転送して、アプリケーションで使用できるようにします。これらの項目は、認証済みクライアントを識別し、アプリケーションが ID を判別して使用できるようにします。
        
        次のヘッダーを使用できます。
        
        <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ヘッダー名</th>
<th class="tableblock halign-left valign-top">値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x-ssl-client-verify</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SUCCESS/FAIL</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x-ssl-issuer</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアント証明書発行者。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x-ssl-client-serial</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアント証明書シリアル番号。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>x-ssl-client-dn</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>クライアント証明書 DN 項目のコンテンツ。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#複製およびストレージをセットアップする)複製およびストレージをセットアップする

アプリケーションのエンドポイントを設定した後で、複製をセットアップしてデプロイするアプリケーションインスタンス数を設定します。

高可用性には、少なくとも 2 つのレプリカが必要です。

Mule アプリケーションのレプリカと再起動でデータの永続性を有効にするためにストレージに対するオブジェクトをセットアップします。 このオプションは、Mule Runtime Engine バージョン 4.2.1 以降でのみ使用できます。このオプションが使用できない場合は、IT 管理者にお問い合わせください。詳細は、​[「永続性ゲートウェイ」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/persistence-gateway)​を参照してください。

1. **\[Deployment Target (デプロイメント対象)\]**​ タブを選択します。
    
    このタブには、以前に選択したデプロイメント対象の名前と種別が表示されます。
2. デプロイするアプリケーションのレプリカまたはインスタンスの数を選択します。
3. アプリケーションの各レプリカで Mule のクラスター化を有効にするには、​**\[Run in Runtime Clustering Mode (ランタイムのクラスター化モードで実行)\]**​ を有効にします。
4. 異なるノード間でレプリカのデプロイメントを適用するには、​**\[Enforce deploying replicas across nodes (ノード間でレプリカのデプロイメントを適用)\]**​ を選択します。
    
    <table>
<tbody><tr>
<td class="icon">
<i class="fa icon-warning" title="Warning"></i>
</td>
<td class="content">
<div class="paragraph">
<p>ワーカーノードの数、または各レプリカをデプロイするために必要なワーカーノードで使用できるリソースが不十分な場合は、デプロイメントの一部のレプリカが ​<strong>[Pending (保留中)]</strong>​ 状況のままになります。異なるワーカーノードにすべてのレプリカがデプロイされると、デプロイメントの状況は ​<strong>[Running (実行中)]</strong>​ に移行します。</p>
</div>
</td>
</tr>
</tbody></table>
5. データの永続性を有効にするには、​**\[Use Persistent Object Storage (永続オブジェクトストレージを使用)\]**​ を選択します。
6. **\[Cores (コア)\]**​ の数と ​**\[Memory (メモリ)\]**​ の量を指定し、スライダーを適切な値に調整してアプリケーションの各レプリカに割り当てます。
    
    必要に応じて、Runtime Fabric にデプロイするアプリケーションの​[リソース割り当てを決定](https://docs.mulesoft.com/jp/runtime-fabric/1.13/deploy-resource-allocation)​する方法を確認してください。

### [](#省略可能-tlsv1-および-tlsv1-1-を有効にする)(省略可能) TLSv1 および TLSv1.1 を有効にする

[2021 年 8 月 3 日のパッチリリース](https://docs.mulesoft.com/jp/release-notes/runtime-fabric/runtime-fabric-runtimes-release-notes#august-3-2021)​以降、Mule Runtime ではすべてのランタイムバージョンで TLS v1 および TLS v1.1 がデフォルトで無効になります。アプリケーションを Runtime Fabric にデプロイするときに、JVM 引数を使用して TLS v1 または TLS v1.1 を有効にできます。

1. **\[JVM\]**​ タブをクリックします。
2. **\[Java Virtual Machine arguments (Java 仮想マシン引数)\]**​ 項目で、次のいずれかの引数を追加します。
    
    - TLSv1.0 および TLSv1.1 を有効にする: `-Drtf.allow.TLSv1.0+`
    - TLSv1.1 を有効にする: `-Drtf.allow.TLSv1.1`

### [](#アプリケーションプロパティを設定する)アプリケーションプロパティを設定する

Runtime Manager を使用して、環境を指定したりパスワードとユーザー名を設定したりするなど、アプリケーションプロパティ値を設定します。

Runtime Fabric によって機密情報を公開することなくプロパティが実行時に解決されます。

1. **\[Properties (プロパティ)\]**​ タブをクリックします。
2. **\[Table view (テーブルビュー)\]**​ をクリックします。
3. **\[New Key (新しいキー)\]**​ 項目で、保護するプロパティを追加します。
4. **\[New Value (新しい値)\]**​ 項目で、値を追加します。
5. 必要に応じて、プロパティを追加します。

### [](#ログ記録とログレベルを設定する)ログ記録とログレベルを設定する

Anypoint Monitoring では、Runtime Fabric にデプロイされたアプリケーションの​[ログデータ](https://docs.mulesoft.com/jp/monitoring/logs)​へのアクセスが提供されます。Anypoint Monitoring でログにアクセスするには、Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションが必要です。

1. **\[Logging (ログ)\]**​ タブをクリックします。
2. **\[Enable application logs (アプリケーションログを有効化)\]**​ オプションを選択します。
3. 追加のログレベルを設定するには、ドロップダウンリストを使用してログレベルを選択します。
    
    - **INFO (情報)**​: 有益情報のメッセージ
    - **DEBUG (デバッグ)**​: デバッグメッセージ
    - **WARNING (警告)**​: 警告メッセージ
    - **ERROR (エラー)**​: 例外が発生した場合などのエラーメッセージ
    - **FATAL (致命的)**​: アプリケーションが失敗した場合の致命的なメッセージ
4. 必要に応じて、ログレベルを選択し、​`package.name`​ を入力して Enter キーを押すことで、特定の Java パッケージクラスのログレベルを設定します。
5. **\[Apply Changes (変更を適用)\]**​ をクリックします。

### [](#アプリケーションをデプロイする)アプリケーションをデプロイする

アプリケーションをデプロイする準備ができました。

1. アプリケーションをデプロイするには、​**\[Deploy Application (アプリケーションをデプロイ)\]**​ をクリックします。
    
    **\[Deploy Application (アプリケーションをデプロイ)\]**​ ボタンが無効な場合、有効な Mule アプリケーションファイルをアップロードしていることを確認します。また、選択した Mule Runtime エンジンのバージョンがアプリケーションで使用されているバージョンと同じであることも確認します。

_結果_​: Runtime Manager にアプリケーションのデプロイメントを確認する状況メッセージが表示されます。デプロイメントが開始されると、デプロイメントの状況を参照できるアプリケーションリストページが表示されます。

新しくデプロイされたアプリケーションの場合、最初の状況は ​**\[Starting (開始中)\]**​ と表示されます。アプリケーションが成功した場合、状況は ​**\[Started (開始済み)\]**​ に更新されます。アプリケーションの状況を監視し、正常に開始されたことを確認します。

## [](#デプロイされたアプリケーションのインバウンドトラフィックを確認する)デプロイされたアプリケーションのインバウンドトラフィックを確認する

デプロイされたアプリケーションのインバウンドトラフィックをテストするため、ドメインに設定されたホストヘッダーと共にコントローラーの IP アドレスを使用して要求を送信できます。ホストヘッダーは、アプリケーション URL の構造によって異なります。

1. アプリケーションを公開するエンドポイントを特定します。Runtime Manager の ​**\[Manage application (アプリケーションを管理)\]**​ ページの ​**\[Application url (アプリケーション URL)\]**​ 項目にこの情報が含まれます。
2. 次の cURL コマンドを実行して検証します。
    
    ```none
    curl -Lvk -XGET {application-path-from-runtime-manager} --resolve {hostname}:443:{ip-address-of-controller}
    ```
    
    次の例では、​`{application-path-from-runtime-manager}`​ は ​`[https://newapp.example-rtf.dev](https://newapp.example-rtf.dev)`​ に設定され、​`192.168.64.14`​ はクラスターのコントローラーマシンの IP アドレスです。
    
    ```none
    curl -Lvk https://newapp.example-rtf.dev/ --resolve newapp.example-rtf.dev:443:192.168.64.14
    ```

## [](#継続的デプロイメントの設定)継続的デプロイメントの設定

Runtime Fabric でオンプレミスアプリケーションデプロイメントのワークフローをセットアップする方法は、​[「オンプレミス Runtime Fabric のワークフロー」](https://docs.mulesoft.com/jp/runtime-manager/continuous-deployment#workflow-for-on-premises-runtime-fabric.adoc)​を参照してください。

## [](#一般的な問題)一般的な問題

アプリケーションをデプロイするときに、次の問題が発生する場合があります。

- アプリケーションが数分間 ​**\[Starting (開始中)\]**​ 状況のままの場合、指定したリソース量が少なすぎることが原因の可能性があります。0.3 コア以下を選択した場合、アプリケーションの起動に数分かかることは一般的です。
- 起動時にアプリケーションでエラーが発生した場合、デプロイメントが停止し、状況は ​**\[Failed (失敗)\]**​ に更新されます。アプリケーションをクリックして右サイドバーを表示すると、エラーメッセージのプレビューが表示されます。メッセージ全体を表示するには、​**\[Manage Application (アプリケーションを管理)\]**​ ボタンをクリックします。
- VM/ベアメタルの Runtime Fabric を使用している場合、オペレーションセンターまたはサードパーティのログプロバイダーでアプリケーションログを表示して、詳細を確認します。
- Runtime Fabric にデプロイメントで使用可能な CPU コアまたはメモリがない場合、​`insufficient resources`​ を示すエラーメッセージが返されます。複数のレプリカを選択する場合、指定されたコアとメモリが​_各_​レプリカに適用されることを理解することが重要です。
- 既存の実行中のアプリケーションへの再デプロイメントが失敗した場合、以前のアプリケーションは実行中でアクティブなままになります。この動作により、ダウンタイムゼロのアプリケーションの再デプロイメントが可能になります。Runtime Manager では、失敗の解決に役立つ失敗したデプロイメントの詳細と状況が報告されます。

## [](#関連情報)関連情報

- [Runtime Fabric でのアプリケーションリソース割り当ての決定](https://docs.mulesoft.com/jp/runtime-fabric/1.13/deploy-resource-allocation)
- [CloudHub に Mule アプリケーションをデプロイする](https://docs.mulesoft.com/cloudhub/developing-applications-for-cloudhub)
- [ハイブリッド環境への Mule アプリケーションのデプロイ](https://docs.mulesoft.com/jp/runtime-manager/deploying-to-your-own-servers)