---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d0da69e5e056301146a7f62c29c5642222c2451682808e3d3c057a44f91e0934
title: "Mule アプリケーションプロジェクトのエラーのリスト表示とエラー箇所への移動:page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/viewing-problems-fd-canvas.md
canonical_url: https://docs.mulesoft.com/jp/design-center/viewing-problems-fd-canvas
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d1200f68173f589d3d87d7710ecad86d29899e9491a3a47b52387a4ed5dfee10
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# Mule アプリケーションプロジェクトのエラーのリスト表示とエラー箇所への移動:page-support-status: eolScheduled

**\[Problems (問題)\]**​ ペインには、プロジェクトに含まれるエラーのリストと、それぞれの説明が表示されます。

Flow Designer のエラーは 4 種類に大別されます。

カードのエラー

これらのエラーは、カードに値がない場合、不正な値が指定されている場合、またはコネクタカードが表すシステムに Flow Designer が接続して認証する方法が設定されていない場合に発生します。​**\[Problems (問題)\]**​ ペインでこの種類のエラーをクリックすると、Flow Designer はエラーが含まれるカードを開きます。

設定のエラー

これらのエラーは、保存済み設定にエラーが含まれる場合に発生します。保存済み設定とは、Flow Designer が 1 つまたは複数のカードによって表されたシステムに接続するために必要な情報の集まりです。保存済み設定により、1 つのカードでこの情報を設定しておき、プロジェクトのフローに同じ種類のカードを追加するたびに同じ情報を再利用できます。​**\[Problems (問題)\]**​ ペインでこの種類のエラーをクリックすると、Flow Designer はエラーが含まれる保存済み設定を開きます。

カードや設定に制限されないフローのエラー

これらのエラーは、フローにトリガーがない場合や、トリガーの後にカードが 1 つもない場合に発生します。​**\[Problems (問題)\]**​ ペインでこの種類のエラーをクリックすると、Flow Designer はエラーが含まれるフローを開きます。

プロジェクトに関連するエラー

これらのエラーは、たとえば Mule アプリケーションの起動に問題があったり、Flow Designer のサービスである Datasense が起動できなかったりする場合に発生します。この種類のエラーはプロジェクトの特定部分ではなくプロジェクト全体に影響するため、​**\[Problems (問題)\]**​ ペインでエラーをクリックしても何も表示されません。

## [](#手順)手順

1. キャンバスの右下隅にある ​**\[Problems (問題)\]**​ をクリックして ​**\[Problems (問題)\]**​ ペインを開きます。
    
    ![view problems](/mulesoft/current/ja-jp/design-center/_images/view-problems.png)
    
    **結果:**​ キャンバスの一番下に ​**\[Problems (問題)\]**​ ペインが開きます。プロジェクトにエラーがある場合は、このペインにエラーのリストが表示されます。リストの各項目には説明が付いています。
2. 次の画像に示すように、いずれかの項目をクリックします。
    
    ![view problems select](/mulesoft/current/ja-jp/design-center/_images/view-problems-select.png)
    
    **結果:**​ Flow Designer はエラーの場所を表示します。次の画像では、Email Connector の設定がセットアップされていないためにエラーとなっています。この設定とは、Mule アプリケーションがシステムに接続するために必要な設定情報の集まりです。このケースのシステムは SMTP サーバーです。
    
    ![view problems email config](/mulesoft/current/ja-jp/design-center/_images/view-problems-email-config.png)