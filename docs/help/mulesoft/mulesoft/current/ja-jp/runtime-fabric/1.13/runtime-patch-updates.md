---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c9ff0a3afcfa8d9a6caa95ea26d2444e1044bb0d3f7d6ef6ad58c4c853bbcdb9
title: Runtime Fabric の Mule Runtime パッチ更新の管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/runtime-patch-updates.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/runtime-patch-updates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f854ecab3e10094c5a0ba409ddc422550ece4febb1f5a83959c784b0e7a88230
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# Runtime Fabric の Mule Runtime パッチ更新の管理

以下で、Anypoint Runtime Fabric の Mule Runtime Engine パッチ更新に関する重要な情報を提供します。

## [](#月-1-回の日付パッチ更新)月 1 回の日付パッチ更新

月 1 回、MuleSoft では​_日付パッチ更新_​をリリースします。これには、Mule Runtime Engine で発見された問題を解決するための後方互換性があるバグ修正が含まれています。 スケジュールされた日付がセキュリティ SLA 内であれば、月 1 回の日付パッチ更新にセキュリティパッチが含まれる場合もあります。

これらの更新のバージョン番号の形式は次のようになります。

_メジャー_​._マイナー_._パッチ_​ - ​_日付_​

パッチ日付が含まれるバージョン番号の例を示します。

`4.3.0:20210101`

月 1 回のパッチでは、アプリケーションが最新の日付のパッチのみに更新されます。ランタイムバージョンは変更されません。

## [](#runtime-fabric-のランタイムパッチ更新スケジュール)Runtime Fabric のランタイムパッチ更新スケジュール

Runtime Fabric では、各アプリケーションおよびゲートウェイのデプロイメントが個別の Mule Runtime インスタンスで実行されます。これらのデプロイメントに使用されるコンテナ化された Mule イメージを管理することで、Runtime Fabric では次のスケジュールで各デプロイメントの Mule Runtime バージョンをアップグレードできます。

1. 月の第 1 週には、更新された Mule Runtime インスタンスの新しい日付のパッチにアクセスできます。
2. 次の 2 週間は、より新しい日付のパッチを使用してアプリケーションを再デプロイしてその動作を検証できます。これは​_猶予期間_​と呼ばれます。
3. 月の第 3 週の開始時に、新しいアプリケーションをデプロイするとき、または既存のアプリケーションに変更を加えるときに、選択した Mule Runtime バージョンの最新の日付のパッチを選択する必要があります。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">猶予期間中は、前の日付のパッチバージョンが使用できなくなるまで、これを選択できます。前の日付のパッチを選択し、それ以降にそのアプリケーションに変更を加えた場合、その日付のパッチバージョンを以降のリリースに更新する必要がある場合もあります。</td></tr></tbody></table>

## [](#1-つのアプリケーションの最新のランタイムパッチリリースへの更新)1 つのアプリケーションの最新のランタイムパッチリリースへの更新

本番環境でアプリケーションを更新する前に、Sandbox 環境で更新して、必要なテストを実施してください。

アプリケーションを最新の日付パッチに更新する手順は、次のとおりです。

1. Runtime Manager のナビゲーションメニューで ​**\[Applications (アプリケーション)\]**​ をクリックします。
2. **\[Deployment Target (デプロイメント対象)\]**​ の ​**\[Runtime version (ランタイムバージョン)\]**​ リストから、​`new`​ とタグ付けされたバージョンを選択します。
    
    ![新しいランタイムバージョンが選択されています。](/mulesoft/current/ja-jp/runtime-fabric/1.13/_images/rtf-runtime-select-version.png)
    
    更新のバージョン番号がインストール済みバージョンと同じ場合があったとしても、日付が後であれば更新であることがわかります。
    
    ![日付で示されている最新のランタイムバージョン。](/mulesoft/current/ja-jp/runtime-fabric/1.13/_images/rtf-runtime-select-latest-version.png)
3. バージョンの詳細を確認するには、​**\[Read release notes (リリースノートを読む)\]**​ リンクをクリックします。
4. **\[Apply Changes (変更を適用)\]**​ をクリックしてアプリケーションを更新します。
    
    Runtime Fabric により、選択したバージョンでアプリケーションが更新され、成功または失敗を示すメッセージが表示されます。
5. アプリケーションを再デプロイします。
    
    Runtime Fabric の Mule デプロイメントには、自動的にパッチが適用されません。最新の日付のパッチ更新を適用するにはアプリケーションを再デプロイする必要があります。

## [](#関連情報)関連情報

- [Runtime Fabric ランタイムリリースノート](https://docs.mulesoft.com/jp/release-notes/runtime-fabric/runtime-fabric-runtimes-release-notes)