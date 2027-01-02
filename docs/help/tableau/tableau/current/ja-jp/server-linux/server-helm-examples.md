---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14e5a522402b0289c641295335b91fe7aa9e174024d0f0b5e5226af20c062c26
title: Helm チャートの例
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server-helm-examples.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server-helm-examples.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee6fc3bd11f2178656e7ddfae98f157df110267be7f7f196452012775f0423fb
description: "重要: このドキュメントは、Helm と Helm チャートに関する知識があることを前提としており、詳細で規範的な例を提供するものではありません。これは、Tableau Server、Helm、Helm チャートのすべてに精通しているお客様向けに設計されています。"
---
[メイン コンテンツに進む](#main-content)

# Tableau Server Helm チャート - 例

**重要**: このドキュメントは、Helm と Helm チャートに関する知識があることを前提としており、詳細で規範的な例を提供するものではありません。これは、Tableau Server、Helm、Helm チャートのすべてに精通しているお客様向けに設計されています。

## はじめに

このドキュメントでは、さまざまな構成やシナリオで Helm チャートを使用して Tableau Server を導入するための例を紹介します。

## Helm チャートのダウンロードと配布

Helm チャートは、コンテナ内の Tableau Server のセットアップ ツール (`tableau-server-container-setup-tool-<version>.tar.gz`) の一部として提供され、[Tableau Server のダウンロード](http://tableau.com/ja-jp/support/releases/server/latest) ページからダウンロードできます。

抽出後、必要な Helm チャート ファイルは `helm/tableau` ディレクトリに格納されます。

## 例 1: NodePort を使用したシングル ノード

deploymentMode: "single"  
service:  
primary:  
type: NodePort  
secrets:  
licenseKey: "YOUR-LICENSE-KEY"

## 例 2: LoadBalancer を使用したマルチノード (ワーカー 3 台)

マルチノード展開では、 `worker.replicaCount ≥ 1` を使用します (数値はワーカーの数を表します)。次の例では、3 つのワーカーを使用しています。

deploymentMode: "multinode"  
primary:  
replicaCount: 1  
worker:  
replicaCount: 3  
service:  
primary:  
type: LoadBalancer  
persistence:  
bootstrap:  
enabled: true  
accessMode: ReadWriteMany  
secrets:  
licenseKey: "YOUR-LICENSE-KEY"

### 例 3: Ingress と TLS を使用した本番環境での運用

deploymentMode: "single"  
ingress:  
enabled: true  
className: "nginx"  
hosts:  
\- host: tableau.company.com  
paths:  
\- path: /  
pathType: Prefix  
tls:  
\- secretName: tableau-tls  
hosts:  
\- tableau.company.com  
service:  
primary:  
type: ClusterIP  
persistence:  
storageClass: "fast-ssd"  
size: 500Gi  
primary:  
resources:  
limits:  
cpu: "8"  
memory: "16Gi"  
requests:  
cpu: "4"  
memory: "8Gi"

## その他のリソース

- [Tableau Server Helm チャート - 概要](https://help.tableau.com/current/server-linux/ja-jp/server-in-container_helm-chart.htm)
- [Tableau Server Helm チャート - 前提条件](https://help.tableau.com/current/server-linux/ja-jp/server-helm-prerequisites.htm)
- [Tableau Server Helm チャート - 展開](https://help.tableau.com/current/server-linux/ja-jp/server-helm-deploy.htm)
- [Tableau Server Helm チャート - トラブルシューティング](https://help.tableau.com/current/server-linux/ja-jp/server-helm-troubleshooting.htm)
- [Tableau Server Helm チャート - 例](#)
- [Tableau Server ドキュメント](https://help.tableau.com/current/server-linux/ja-jp/)