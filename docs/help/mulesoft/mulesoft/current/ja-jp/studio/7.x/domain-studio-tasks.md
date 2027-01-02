---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0260068b79ee7a6b1b89a900ed60092d5d57f6628dea05d1493620c0dbe16088
title: Mule ドメインの設計
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/domain-studio-tasks.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/domain-studio-tasks
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 199b9fdc36bc2008b96075873c79530f64407c5700c036e79e040e5838db9c6d
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Mule ドメインの設計

## [](#mule-ドメインの作成)Mule ドメインの作成

1. \[File (ファイル)\] > \[New (新規)\] > \[Mule Domain Project (Mule ドメインプロジェクト)\] に移動します。  
    \[Package Explorer\] ビュー内を右クリックし、\[New (新規)\] > \[Mule Domain Project (Mule ドメインプロジェクト)\] を選択することもできます。
2. プロジェクトの名前を設定します。  
    これは、ドメインの POM ファイルのアーティファクト ID にもなります。

Mule ドメインを編集すると、それに応じてクラスパス内のすべての関連アプリケーションが更新されます。

## [](#mule-ドメインへの-mule-アプリケーションの関連付け)Mule ドメインへの Mule アプリケーションの関連付け

1. \[Package Explorer\] ビューで Mule アプリケーションプロジェクトを右クリックします。
2. \[Mule\] および \[Open Mule Project Properties (Mule プロジェクトプロパティを開く)\] を選択します。
3. \[Domain (ドメイン)\] ドロップダウンメニューからドメインプロジェクトを選択します。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">ドロップダウンニューには、ワークスペース内の Mule ドメインプロジェクトのみが表示されます。<br>リモートの M2 リポジトリ内の外部ドメインを参照するには、[Custom…​ (カスタム…​)] をクリックし、ドメイン座標を設定します。</td></tr></tbody></table>

Mule ドメインは、Studio ワークスペースで使用できるか、アプリケーションプロジェクトで宣言されたリポジトリにインストールされている必要があります。

## [](#m2-リポジトリへの-mule-ドメインのインストール)M2 リポジトリへの Mule ドメインのインストール

1. ターミナルで、ドメインプロジェクトのフォルダーに移動します。
2. 「​`mvn clean install`​」と入力します。

## [](#関連情報)関連情報

- [プロジェクトへのモジュールの追加](https://docs.mulesoft.com/jp/studio/7.x/add-modules-in-studio-to)