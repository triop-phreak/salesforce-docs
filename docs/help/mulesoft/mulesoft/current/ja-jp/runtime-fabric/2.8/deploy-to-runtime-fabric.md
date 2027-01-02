---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ad5df595f2a949fc2607b3cf67bb215ba0adac80089009f7dfe7a4147cbaa2f8
title: Runtime Manager を使用した Runtime Fabric への Mule アプリケーションのデプロイ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.8/deploy-to-runtime-fabric.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.8/deploy-to-runtime-fabric
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 02ff8ee61fd6dd505044dae5d815633922f5975a5b8d0770ee05d7e7ed7e2bb0
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.8"
latest: false
---
# Runtime Manager を使用した Runtime Fabric への Mule アプリケーションのデプロイ

Mule アプリケーションを Anypoint Runtime Fabric の Mule Runtime サーバーにデプロイします。

本番環境にデプロイされるアプリケーションは、本番以外のアプリケーションから分離された Runtime Fabric のインスタンスにデプロイされる必要があります。

アプリケーションをデプロイしたら、デプロイされたアプリケーションのインバウンドトラフィックをテストできます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Unresolved include directive in modules/ROOT/pages/deploy-to-runtime-fabric.adoc - include::cloudhub-2::partial$caveats.adoc[]</td></tr></tbody></table>

## [](#runtime-fabric-に-mule-アプリケーションをデプロイする)Runtime Fabric に Mule アプリケーションをデプロイする

デプロイメントプロセス全体には次の手順が含まれます。

1. アプリケーションとデプロイメント対象を選択する
2. デプロイメント対象を設定する
3. アプリケーションの公開エンドポイントを設定する
4. 複製をセットアップする
5. (省略可能) TLSv1 および TLSv1.1 を有効にする
6. アプリケーションプロパティを設定する
7. アプリケーションをデプロイする

### [](#前提条件)前提条件

アプリケーションを Anypoint Runtime Fabric にデプロイする前に、次のことを実行します。

- Runtime Fabric にアプリケーションをデプロイするのに必要な ​[Anypoint Platform のロールと権限](https://docs.mulesoft.com/jp/runtime-fabric/2.8/#anypoint-platform-roles-and-permissions)​を確認する。
- Runtime Fabric が環境に関連付けられていることを確認する。​[「ビジネスグループと環境の Anypoint Runtime Fabric への関連付け」](https://docs.mulesoft.com/jp/runtime-fabric/2.8/associate-environments)​を参照してください。
- アプリケーションのリソース割り当て要件を決定する。詳細は、​[「Runtime Fabric でのアプリケーションリソース割り当ての決定」](https://docs.mulesoft.com/jp/runtime-fabric/2.8/deploy-resource-allocation-self-managed)​を参照してください。
- アプリケーションを特定のドメイン (エンドポイント) にデプロイするには、環境にドメイン (エンドポイント) がセットアップされていることを確認する。​[「Runtime Fabric のイングレスの設定」](https://docs.mulesoft.com/jp/runtime-fabric/2.8/custom-ingress-configuration)​を参照してください。
- Red Hat OpenShift で Runtime Fabric を使用している場合は、​[「Prepare for Deploying Mule Apps to Red Hat OpenShift (Red Hat OpenShift に Mule アプリケーションをデプロイする準備をする)」](https://docs.mulesoft.com/jp/runtime-fabric/2.8/install-openshift#prepare-for-deploying-mule-apps-to-red-hat-openshift)​の手順に従ってアプリケーションのデプロイメントを有効にしてください。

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
    
    ![Mule Edge リリースドロップダウンウィンドウが表示された Runtime Manager UI](/mulesoft/current/ja-jp/runtime-fabric/2.8/_images/rtf-rtm-mule-cadence.png)

**\[Deployment Target (デプロイメント対象)\]**​ タブ、​**\[Ingress (イングレス)\]**​ タブ、​**\[Properties (プロパティ)\]**​ タブ、​**\[Logs (ログ)\]**​ タブ、​**\[JVM\]**​ タブが表示されます。これらのタブを使用して、アプリケーションの追加設定情報を入力します。

Runtime Fabric でサポートされる Mule Runtime バージョンについての詳細は、​[「Anypoint Runtime Fabric Patch Update Release Notes (Anypoint Runtime Fabric パッチ更新リリースノート)」](https://docs.mulesoft.com/jp/release-notes/runtime-fabric/runtime-fabric-runtimes-release-notes)​を参照してください。

Mule アプリケーションは、標準サポートまたは延長サポート期間中の Mule Runtime Engine バージョンでデプロイできます。API または Runtime Manager UI でバージョンを指定します。EOL (サポート終了) 状態の Mule Runtime Engine バージョンでは、Mule アプリケーションを再デプロイして再起動することはできますが、新しい Mule アプリケーションをデプロイすることはできません。

### [](#アプリケーションの公開エンドポイントを設定する)アプリケーションの公開エンドポイントを設定する

Runtime Fabric にデプロイされたアプリケーションの公開エンドポイントを設定する手順は次のとおりです。

アプリケーションに使用可能なドメインおよびパスは、Runtime Fabric システム管理者が設定したイングレスリソーステンプレートから取得されます。詳細は、​[「Use Custom Ingress Resource Templates in Runtime Fabric (Runtime Fabric でのカスタムイングレスリソーステンプレートの使用)」](https://docs.mulesoft.com/jp/runtime-fabric/2.8/custom-ingress-configuration)​を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ドメインを選択しない場合、アプリケーションは空のドメインにデプロイされます。</td></tr></tbody></table>

1. **\[Ingress (イングレス)\]**​ を選択します。
2. **\[Host (ホスト)\]**​ ドロップダウンリストからアプリケーションのホストを選択します。
3. ホスト名にワイルドカードが使用されている場合、​**\[Subdomain (サブドメイン)\]**​ 項目でサブドメインを追加します。
    
    **\[Subdomain (サブドメイン)\]**​ 項目はホスト名にワイルドカードが使用されている場合のみ使用できます。
4. **\[Path (パス)\]**​ 項目で、アプリケーションのエンドポイントに URL パスを追加します。
    
    ![アプリケーションのエンドポイントのホストとパスが設定されます。](/mulesoft/current/ja-jp/runtime-fabric/2.8/_images/rtf-ingress-endpoint.png)
5. エンドポイントをプレビューするには、生成されたプレビューリンクをクリックします。
6. 別のエンドポイントを追加するには、​**\[+ Add Endpoint (+ エンドポイントを追加)\]**​ をクリックします。

### [](#複製およびストレージをセットアップする)複製およびストレージをセットアップする

アプリケーションのエンドポイントを設定した後で、複製をセットアップしてデプロイするアプリケーションインスタンス数を設定します。

高可用性には、少なくとも 2 つのレプリカが必要です。

Mule アプリケーションのレプリカと再起動でデータの永続性を有効にするためにストレージに対するオブジェクトをセットアップします。 このオプションは、Mule Runtime Engine バージョン 4.2.1 以降でのみ使用できます。このオプションが使用できない場合は、IT 管理者にお問い合わせください。詳細は、​[「永続性ゲートウェイ」](https://docs.mulesoft.com/jp/runtime-fabric/2.8/persistence-gateway)​を参照してください。

1. **\[Deployment Target (デプロイメント対象)\]**​ タブを選択します。
    
    このタブには、以前に選択したデプロイメント対象の名前と種別が表示されます。
2. デプロイするアプリケーションのレプリカまたはインスタンスの数を選択します。
3. アプリケーションの各レプリカで Mule のクラスタリングを有効にするには、​**\[Run in Runtime Clustering Mode (ランタイムのクラスタリングモードで実行)\]**​ を有効にします。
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
    
    必要に応じて、Runtime Fabric にデプロイするアプリケーションの​[リソース割り当てを決定](https://docs.mulesoft.com/jp/runtime-fabric/2.8/deploy-resource-allocation-self-managed)​する方法を確認してください。

### [](#省略可能-tlsv1-および-tlsv1-1-を有効にする)(省略可能) TLSv1 および TLSv1.1 を有効にする

[2021 年 8 月 3 日のパッチリリース](https://docs.mulesoft.com/jp/release-notes/runtime-fabric/runtime-fabric-runtimes-release-notes#august-3-2021)​以降、Mule Runtime ではすべてのランタイムバージョンで TLS v1 および TLS v1.1 がデフォルトで無効になります。アプリケーションを Runtime Fabric にデプロイするときに、JVM 引数を使用して TLS v1 または TLS v1.1 を有効にできます。

1. **\[JVM\]**​ タブをクリックします。
2. **\[Java Virtual Machine arguments (Java 仮想マシン引数)\]**​ 項目で、次のいずれかの引数を追加します。
    
    - TLSv1.0 および TLSv1.1 を有効にする: `-Drtf.allow.TLSv1.0+`
    - TLSv1.1 を有効にする: `-Drtf.allow.TLSv1.1`

### [](#アプリケーションプロパティを設定する)アプリケーションプロパティを設定する

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>アプリケーションのプロパティ値を保護する手順については、​<a href="https://docs.mulesoft.com/jp/runtime-fabric/2.8/protect-app-properties" class="xref page">「Runtime Fabric でのアプリケーションのプロパティ値の保護」</a>​を参照してください。</p>
</div>
</td>
</tr>
</tbody></table>

Runtime Manager を使用して、環境を指定したりパスワードとユーザー名を設定したりするなど、アプリケーションプロパティ値を設定します。

Runtime Fabric によって機密情報を公開することなくプロパティが実行時に解決されます。

1. **\[Properties (プロパティ)\]**​ タブをクリックします。
2. **\[Table view (テーブルビュー)\]**​ をクリックします。
3. **\[New Key (新しいキー)\]**​ 項目で、保護するプロパティを追加します。
4. **\[New Value (新しい値)\]**​ 項目で、値を追加します。
5. 必要に応じて、プロパティを追加します。

### [](#ログ記録とログレベルを設定する)ログ記録とログレベルを設定する

Anypoint Monitoring では、Runtime Fabric にデプロイされたアプリケーションのログデータへのアクセスが提供されます。Anypoint Monitoring を使用してログにアクセスするには、 [Titanium サブスクリプション](https://www.mulesoft.com/anypoint-pricing)​が必要です。

Anypoint Monitoring では、Runtime Fabric にデプロイされたアプリケーションの​[ログデータ](https://docs.mulesoft.com/jp/monitoring/logs)​へのアクセスが提供されます。Anypoint Monitoring でログにアクセスするには、Anypoint Integration Advanced パッケージまたは Anypoint Platform の Titanium サブスクリプションが必要です。

1. **\[Logging (ログ)\]**​ タブをクリックします。
2. **\[Enable application logs (アプリケーションログを有効化)\]**​ オプションを選択します。
3. ドロップダウンリストからログレベルを選択します。
    
    - **INFO (情報)**​: 有益情報のメッセージ
    - **DEBUG (デバッグ)**​: デバッグメッセージ
    - **WARNING**​: 警告メッセージ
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
    
    ```copy
    curl -Lvk -XGET {application-path-from-runtime-manager} --resolve {hostname}:443:{ip-address-of-controller}
    ```
    
    次の例では、​`{application-path-from-runtime-manager}`​ は ​`[https://newapp.example-rtf.dev](https://newapp.example-rtf.dev)`​ に設定され、​`192.168.64.14`​ はクラスターのコントローラーマシンの IP アドレスです。
    
    ```copy
    curl -Lvk https://newapp.example-rtf.dev/ --resolve newapp.example-rtf.dev:443:192.168.64.14
    ```

## [](#継続的デプロイメントの設定)継続的デプロイメントの設定

Runtime Fabric でオンプレミスアプリケーションデプロイメントのワークフローをセットアップする方法は、​[「オンプレミス Runtime Fabric のワークフロー」](https://docs.mulesoft.com/jp/runtime-manager/continuous-deployment#workflow-for-on-premises-runtime-fabric.adoc)​を参照してください。

## [](#一般的な問題)一般的な問題

アプリケーションをデプロイするときに、次の問題が発生する場合があります。

- アプリケーションが数分間 ​**\[Starting (開始中)\]**​ 状況のままの場合、指定したリソース量が少なすぎることが原因の可能性があります。0.3 コア以下を選択した場合、アプリケーションの起動に数分かかることは一般的です。
- 起動時にアプリケーションでエラーが発生した場合、デプロイメントが停止し、状況は ​**\[Failed (失敗)\]**​ に更新されます。アプリケーションをクリックして右サイドバーを表示すると、エラーメッセージのプレビューが表示されます。メッセージ全体を表示するには、​**\[Manage Application (アプリケーションを管理)\]**​ ボタンをクリックします。
- Runtime Fabric にデプロイメントで使用可能な CPU コアまたはメモリがない場合、​`insufficient resources`​ を示すエラーメッセージが返されます。複数のレプリカを選択する場合、指定されたコアとメモリが​_各_​レプリカに適用されることを理解することが重要です。
- 既存の実行中のアプリケーションへの再デプロイメントが失敗した場合、以前のアプリケーションは実行中でアクティブなままになります。この動作により、ダウンタイムゼロのアプリケーションの再デプロイメントが可能になります。Runtime Manager では、失敗の解決に役立つ失敗したデプロイメントの詳細と状況が報告されます。

## [](#関連情報)関連情報

- [Runtime Fabric でのアプリケーションリソース割り当ての決定](https://docs.mulesoft.com/jp/runtime-fabric/2.8/deploy-resource-allocation-self-managed)
- [CloudHub に Mule アプリケーションをデプロイする](https://docs.mulesoft.com/cloudhub/developing-applications-for-cloudhub)
- [ハイブリッド環境への Mule アプリケーションのデプロイ](https://docs.mulesoft.com/jp/runtime-manager/deploying-to-your-own-servers)