---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 57d65b8cd6eb1e0f88913299a4506a56137c846ca8f3433a9b33e1829c31c8ca
title: アップグレードの前提条件
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.7/upgrade-pre-requisites.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.7/upgrade-pre-requisites
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 48498c106d3c649953b01de1378517ba053c429afdc5f9fa4e1e8cc6784a9407
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.7"
latest: false
---
# アップグレードの前提条件

OpenShift をバージョン 2.6.52 以前からバージョン 2.7.0 以降にアップグレードする場合、手動で ​`rtfd`​ コンテナリソースを目的の値に増やす必要があります。​`rtfd`​ コンテナリソース値の案内については、​[「拡張性ベンチマーク」](https://docs.mulesoft.com/runtime-fabric/latest/rtf-scale)​を参照してください。

`rtfd`​ コンテナリソースを更新する手順は、次のとおりです。

1. Red Hat OpenShift コンソールで、​**\[Operators (Operator)\]**​ > ​**\[Installed Operators (インストール済み Operator)\]**​ に移動します。
2. **Runtime Fabric**​ Operator を選択し、Runtime Fabric インスタンスの ​`.yaml`​ ファイルを開きます。
    
    ![Runtime Fabric インスタンスの .yaml ファイル。](/mulesoft/current/ja-jp/runtime-fabric/2.7/_images/runtime-fabric-yaml.png)
3. `.yaml`​ ファイルで、​`spec:`​ > ​`agent:`​ > ​`rtfd:`​ に移動し、リソース割り当てを推奨値に更新します。
    
    ![rtfd リソース割り当てを推奨値に更新します。](/mulesoft/current/ja-jp/runtime-fabric/2.7/_images/rtfd-change-values.png)
4. **\[Save (保存)\]**​ をクリックします。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Helm ベースのアップグレードではプレリリースの手動上書きが考慮されるため、Helm ベースのインストールで ​<code>values.yaml</code>​ ファイルの ​<code>rtfd</code>​ コンテナリソースが以前に上書きされている場合、拡張性ガイドラインに従って手動で割り当てを増やす必要があります。</td></tr></tbody></table>