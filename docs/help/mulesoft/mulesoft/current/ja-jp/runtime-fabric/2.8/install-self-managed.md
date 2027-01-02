---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3a9540ee0c7834e47aaf239c61bf720afd065a0c2f96e7197a126781665da502
title: RTFCTL を使用した Runtime Fabric のインストール
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.8/install-self-managed.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.8/install-self-managed
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a93a4f50198997902b14de1f674796016315225d2b918b3b4e0a1dac71b106ab
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.8"
latest: false
---
# RTFCTL を使用した Runtime Fabric のインストール

Runtime Fabric のコマンドラインツールである ​`rtfctl`​ を使用して、管理している Amazon Elastic Kubernetes Service (Amazon EKS)、Amazon Elastic Kubernetes Service Anywhere (Amazon EKS-A)、Azure Kubernetes Service (AKS)、Alibaba Cloud Container Service for Kubernetes (ACK)、Google Kubernetes Engine (GKE)、Rancher Kubernetes Engine (RKE) 環境に Anypoint Runtime Fabric をインストールできます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">複数のインスタンスをサポートする Runtime Fabric バージョン 2.2.5 以降には ​<code>rtfctl</code>​ バージョン 0.4.1 以降が必要です。</td></tr></tbody></table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><code>rtfctl</code>​ は常に最新バージョンの Runtime Fabric エージェントをインストールします。</td></tr></tbody></table>

`rtfctl`​ ベースのデプロイメントの制限事項を確認するには、​[「拡張性ベンチマーク」](https://docs.mulesoft.com/jp/runtime-fabric/2.8/rtf-scale)​を参照してください。大規模なデプロイメントの場合は、最適なパフォーマンスを得るために追加リソースをエージェントに割り当てられるように、Helm ベースの Runtime Fabric デプロイメントを使用します。

## [](#始める前に)始める前に

Kubernetes 環境に Anypoint Runtime Fabric をインストールする前に、次のことを確認してください。

- [「Runtime Fabric」](https://docs.mulesoft.com/jp/runtime-fabric/2.8/)​で説明されているアーキテクチャと要件を確認した
- [Runtime Fabric をサポートするようにネットワークを設定した](https://docs.mulesoft.com/jp/runtime-fabric/2.8/install-self-managed-network-configuration)
- Kubernetes 環境を次のようにインストールして設定している:
    
    - ACK、AKS、EKS、EKS-A、GKE、または RKE Kubernetes 環境。その他の Kubernetes 環境はサポートされていません。
    - サポートされている Kubernetes バージョン。
    - 外部要求をアプリケーションに送信するためのイングレスコントローラー。
- 利用可能な最新の Runtime Fabric エージェントバージョンを使用してクラスターを作成します。最新バージョンを使用できない場合は、 [「How to Specify the RTF Agent Version in Upgrades^ (アップグレード時に RTF エージェントバージョンを指定する方法)」](https://help.mulesoft.com/s/article/RTF-Agent-upgrade-path)​を参照してください。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-important" title="Important"></i>
</td>
<td class="content">
<div class="ulist">
<ul>
<li>
<p>Runtime Fabric でローカルレジストリを使用する場合は、​<a href="https://docs.mulesoft.com/jp/runtime-fabric/2.8/configure-local-registry" class="xref page">「Runtime Fabric でのローカルレジストリの使用」</a>​のインストール手順に従ってください。インストール中にローカルレジストリをセットアップする必要があります。</p>
</li>
</ul>
</div>
</td>
</tr>
</tbody></table>

## [](#rtfctl-バージョンの互換性)RTFCTL バージョンの互換性

Runtime Fabric アプライアンス 1.x.x エージェントバージョンおよび Runtime Fabric 自己管理型 2.x.x エージェントバージョンとの ​`rtfctl`​ バージョンの互換性を次の表に示します。

### [](#runtime-fabric-アプライアンス-1-x-x)Runtime Fabric アプライアンス 1.x.x

次の ​`rtfctl`​ バージョンは、アプライアンスクラスター上でサポートされているすべての Runtime Fabric エージェントと互換性があります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">RTF アプライアンス 1.x.x エージェントバージョン</th>
<th class="tableblock halign-left valign-top"><code>rtfctl</code>​ バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべてのバージョン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.6.0-2.release-gravity</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべてのバージョン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.5.2-4.release-gravity</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべてのバージョン</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.3.87 から 0.4.22</p></td>
</tr>
</tbody>
</table>

### [](#runtime-fabric-自己管理型-byok-2-x-x)Runtime Fabric 自己管理型 (BYOK) 2.x.x

次の ​`rtfctl`​ バージョンは、自己管理型 Kubernetes クラスターの Runtime Fabric エージェントと互換性があります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">RTF 自己管理型 2.x.x エージェントバージョン</th>
<th class="tableblock halign-left valign-top"><code>rtfctl</code>​ バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.7.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.79 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.6.52</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.4.1 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.6.42</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.4.1 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.6.23</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.4.1 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.6.22</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.4.1 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.6.2</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.4.1 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.5.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.4.1 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.4.45</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.4.1 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.4.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.4.1 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.34</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.4.1 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.3.1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.4.1 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.2.5</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.4.1 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.1.30</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.3.87 から 1.0.12</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.1.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.3.87 から 1.0.12</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2.0.0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0.3.87 から 1.0.12</p></td>
</tr>
</tbody>
</table>

## [](#runtime-manager-を使用して-runtime-fabric-を作成する)Runtime Manager を使用して Runtime Fabric を作成する

Runtime Fabric をインストールする前に、Runtime Manager を使用して Runtime Fabric を作成します。これは、インストール中に必要なアクティベーションデータを取得するために必要です。

1. Anypoint Platform から \[Runtime Manager\] を選択します。
2. **\[Runtime Fabric\]**​ をクリックします。
3. **\[Create Runtime Fabric (Runtime Fabric を作成)\]**​ をクリックします。
4. 新しい Runtime Fabric の名前を入力し、次のいずれかのオプションを選択します。
    
    - Amazon Elastic Kubernetes Service
    - Azure Kubernetes Service
    - Google Kubernetes Engine
5. **\[Next (次へ)\]**​ をクリックします。
6. **\[rtfctl\]**​ をクリックします。
7. **サポート責任**​の免責事項を確認し、同意する場合は ​**\[Accept (同意)\]**​ をクリックします。
    
    Runtime Manager で Runtime Fabric を作成し、\[Activation State (アクティベーション状態)\] ページを表示します。このページには、Kubernetes サービスの Runtime Fabric をインストールするために使用されるアクティベーションデータが表示されます。次のセクションで使用するために、このデータをクリップボードにコピーします。

Runtime Fabric を作成すると、選択したビジネスユニットはオーナーのビジネスユニットとして設定されます。このビジネスユニットは、割り当てられたクラスター容量を報告する使用状況レポートで参照されます。インストール時に正しいビジネスユニットを選択していることを確認してください。

## [](#rtfctl-ユーティリティをダウンロードする)rtfctl ユーティリティをダウンロードする

Runtime Fabric は、インストールおよび管理タスクに ​`rtfctl`​ コマンドラインユーティリティを使用します。​[「Runtime Fabric コマンドラインツールのインストール」](https://docs.mulesoft.com/jp/runtime-fabric/2.8/install-rtfctl)​を参照してください。

1. `rtfctl`​ コマンドラインユーティリティをダウンロードします。
    
    `rtfctl`​ は、Windows、MacOS (Darwin)、および Linux でサポートされています。適切な方法を選択してください。
    
    - Windows
        
        ```copy
        curl -L https://anypoint.mulesoft.com/runtimefabric/api/download/rtfctl-windows/latest -o rtfctl.exe
        ```
    - MacOS (Darwin)
        
        ```copy
        curl -L https://anypoint.mulesoft.com/runtimefabric/api/download/rtfctl-darwin/latest -o rtfctl
        ```
    - Linux
        
        ```copy
        curl -L https://anypoint.mulesoft.com/runtimefabric/api/download/rtfctl/latest -o rtfctl
        ```
2. `rtfctl`​ コマンドラインユーティリティのファイル権限を変更します。
    
    ```copy
    sudo chmod +x rtfctl
    ```

## [](#runtime-fabric-のインストール)Runtime Fabric のインストール

Runtime Manager で Runtime Fabric を作成し、アクティベーションデータを取得したら、​`rtfctl`​ コマンドラインユーティリティを使用して Runtime Fabric を Kubernetes サービスにインストールします。

Kubernetes 設定が ​`\~/.kube/config`​ ディレクトリにない場合は、​`rtfctl`​ を実行する前に ​`KUBECONFIG`​ 環境変数を設定します。

```copy
export KUBECONFIG=<path-to-kubeconfig>
```

1. Kubernetes 環境のインストールの準備が整っていることを確認します。
    
    ```copy
    rtfctl validate <activation_data>
    ```
    
    `validate`​ オプションで次のことを確認します。
    
    - Kubernetes 環境が実行中。
    - すべての必須コンポーネントが存在する。
    - すべての必須サービスが使用可能。
        
        `rtfctl`​ コマンドラインユーティリティは、Kubernetes 環境との非互換性を出力します。
2. Runtime Fabric をインストールします。
    
    ```copy
    rtfctl install <activation_data>
    ```
    
    `<activation_data>`​ は、Runtime Manager を使用して Runtime Fabric を作成した後に取得されたアクティベーションデータです。インストール中、​`rtfctl`​ ユーティリティには発生したエラーが表示されます。

プライベートレジストリのインストールでは、​`--cluster-ops-image`​ フラグを追加して、インストールするエージェントバージョンのリリースノートの説明に従ってイメージバージョンを選択します。

```copy
rtfctl install <ACTIVATION_DATA> --cluster-ops-image <local-reg-host>/mulesoft/rtf-cluster-ops:<version-here>
```

## [](#mule-ライセンスキーの挿入)Mule ライセンスキーの挿入

インストール中に Mule ライセンスキーを追加しなかった場合は、​`rtfctl`​ コマンドラインユーティリティまたは Helm を使用して追加できます。

ライセンスキーをインストールする前に Base64 形式にエンコードしてください。

### [](#ライセンスキーのエンコード)ライセンスキーのエンコード

- MacOS では、次のコマンドを実行します。
    
    ```copy
    base64 -b 0 -i <license-file>
    ```
- Unix では、次のコマンドを実行します。
    
    ```copy
    base64 -w0 <license-file>
    ```
- Windows では、次のいずれかを選択します。
    
    - base64 ツールが含まれる WSL または Cygwin シェルを使用し、上記の Unix コマンドを使用します。
    - Windows git (C:\\Program Files\\Git\\usr\\bin) と一緒に含まれている base64.exe プログラムを使用します。
    - 次の Powershell コマンドを使用します。
        
        ```copy
        $BASE64_ENCODED_LICENSE=[convert]::ToBase64String((Get-Content -path "license.lic" -Encoding byte))
        ```

### [](#rtfctl-を使用してライセンスキーを適用する)rtfctl を使用してライセンスキーを適用する

1. インストール中にリーダーとして機能するコントローラーノード (インストーラーノード) で、次のコマンドを実行します。
    
    ```copy
    rtfctl apply mule-license $BASE64_ENCODED_LICENSE
    ```
    
    ファイルパスを直接指定する Mule ライセンスを適用することもできます。
    
    ```copy
    rtfctl apply mule-license --file /path/to/license.lic
    ```
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><code>rtfcl apply</code>​ と一緒に値を使用しても、OpenShift では機能しません。OpenShift コンソールで値を更新する必要があります。</td></tr></tbody></table>
2. Mule ライセンスキーが適切に適用されていることを確認するには、次のコマンドを実行します。
    
    ```copy
    rtfctl get mule-license
    ```

### [](#helm-を使用したライセンスキーの適用)Helm を使用したライセンスキーの適用

Helm を使用してライセンスを適用するには、次のコマンドを実行します。

```copy
helm upgrade runtime-fabric rtf/rtf-agent --set muleLicense=$BASE64_ENCODED_LICENSE -n rtf --reuse-values --version <current-version>
```

## [](#イングレスリソーステンプレートの設定)イングレスリソーステンプレートの設定

イングレスコントローラーにカスタムアノテーションとイングレスクラス定義が必要な場合は、​[「カスタムイングレス設定の定義」](https://docs.mulesoft.com/jp/runtime-fabric/2.8/custom-ingress-configuration)​の手順に従います。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>GKE のお客様の場合、デフォルトで GKE と一緒に含まれているイングレスコントローラーによってアプリケーションごとに個別の HTTP ロードバランサーがプロビジョニングされます。詳細は、こちらの <a href="https://help.mulesoft.com/s/article/Default-Ingress-Controller-Behavior-with-Runtime-Fabric-on-GKE">KB 記事</a>​を参照してください。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#runtime-fabric-を検証する)Runtime Fabric を検証する

インストールが完了したら、Anypoint 組織内で Runtime Fabric をアクティブ化する必要があります。インストールを検証するには、Anypoint Runtime Manager に移動し、Runtime Fabric の状況が ​`[Active (アクティブ)]`​ であることを確認します。

アプリケーションを Runtime Fabric にデプロイする前に、次の手順を実行します。

1. Runtime Fabric を少なくとも 1 つの Anypoint 環境に関連付けます。
2. Kubernetes 環境に基づいてインバウンドトラフィック設定を確認および更新します。
3. アプリケーションをデプロイして、Runtime Fabric が正しくインストールおよび設定されていることを確認します。

## [](#ロールバックの実行)ロールバックの実行

アップグレードが失敗した場合に、自動的にトリガーされた以前のバージョンの Runtime Fabric にロールバックするには、ナレッジベース記事の [「How to Specify the RTF Agent Version in Upgrades (アップグレード時に RTF エージェントバージョンを指定する方法)」](https://help.mulesoft.com/s/article/RTF-Agent-upgrade-path)​ナレッジベース記事を参照してください。

## [](#関連情報)関連情報

- [Runtime Fabric の概要](https://docs.mulesoft.com/jp/runtime-fabric/2.8/)
- [Runtime Fabric のイングレスの設定](https://docs.mulesoft.com/jp/runtime-fabric/2.8/custom-ingress-configuration)
- [Runtime Fabric に Mule アプリケーションをデプロイする](https://docs.mulesoft.com/jp/runtime-fabric/2.8/deploy-to-runtime-fabric)