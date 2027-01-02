---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 30f1f71d60f9dbb34402bbc32142bced308d865eeb591a22279a634b7fbff525
title: Anypoint Studio
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/index.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1714a9cf04d81a6b6d179278b8df15a8018e419a2d2c7162d50c218b58a729e1
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Anypoint Studio

Anypoint Studio は、Mule アプリケーションをデザインおよびテストするための、MuleSoft の Eclipse ベースのインテグレーション開発環境です。

Anypoint Studio の機能は、Mule アプリケーションを作成するときの生産性を高めます。

- ローカルランタイム内部で Mule アプリケーションをすばやく実行する
- ビジュアルエディターを使用して API 仕様ファイルと Mule ドメインを設定する
- ローカルで実行されているアプリケーションに変更をプッシュして変更をテストする
- Exchange と統合し、テンプレートや例からプロジェクトを作成し、Anypoint Platform 組織から定義や他のリソースをインポートする
- 埋め込みの単体テストフレームワーク
- CloudHub へのデプロイの組み込みサポート

プロジェクト、エクスポート形式、XML、およびスクリプト言語の構造が異なるため、Anypoint Studio 7.x では Mule 4.x プロジェクトのみがサポートされます。Mule 3.x 以前のバージョンのランタイムを Anypoint Studio 7.x に埋め込むことはできません。

## [](#エディター)エディター

Studio のエディターは、アプリケーション、API、プロパティ、および設定ファイルの定義をデザインおよび編集するのに役立ちます。

- Mule 設定ファイル
- API 仕様
- プロパティファイル
- 連動関係を処理するための ​`pom.xml`​ ファイル

`/src/main/mule`​ でアプリケーションの XML ファイルをダブルクリックすると、Mule 設定ファイルエディターが開きます。エディターには 3 つのタブが含まれ、アプリケーションを操作するための異なる方法が提供されます。

- \[Message Flow (メッセージフロー)\] タブ
    
    ![index 039ff](/mulesoft/current/ja-jp/studio/7.x/_images/index-039ff.png)
    
    フローの視覚表現を表示するキャンバスが含まれます。イベントプロセッサーを \[Mule Palette (Mule パレット)\] からキャンバスにドラッグアンドドロップしてフローに追加できます。

キャンバスでイベントプロセッサーをクリックすると、\[Mule Properties (Mule プロパティ)\] ビューが開き、選択したプロセッサーの属性が表示され、その属性を編集できます。

- \[Global Elements (グローバル要素)\] タブ
    
    ![index a2191](/mulesoft/current/ja-jp/studio/7.x/_images/index-a2191.png)
    
    モジュールのグローバル Mule 設定要素が含まれます。このタブでは、設定ファイルの作成、編集、削除ができます。
- \[Configuration XML (設定 XML)\] タブ
    
    ![index ebe7d](/mulesoft/current/ja-jp/studio/7.x/_images/index-ebe7d.png)
    
    Mule アプリケーションを定義する XML が含まれます。ここで適用したすべての変更は、キャンバスと、\[Message Flow (メッセージフロー)\] タブ内のイベントプロセッサーの \[Properties (プロパティ)\] ビューに反映されます。

## [](#ビュー)ビュー

Studio のビューは、プロジェクトメタデータのグラフィック表現、または有効なエディターのプロパティです。Mule プロジェクトを開発するときにビューを移動、終了、追加します。

Anypoint Studio では次のデフォルトビューが表示されます。

### [](#package-explorer)Package Explorer

\[Package Explorer\] ビューには、Mule プロジェクトを構成するプロジェクトフォルダーとファイルが表示されます。

![index ee160](/mulesoft/current/ja-jp/studio/7.x/_images/index-ee160.png)

Mule プロジェクトフォルダーの横にある矢印をクリックすると、フォルダーが展開または折りたたまれます。フォルダーまたはファイルをダブルクリックすると、それらが開きます。

### [](#mule-palette-mule-パレット)Mule Palette (Mule パレット)

\[Mule Palette (Mule パレット)\] ビューは、プロジェクト内のモジュールとコネクタの管理に役立ちます。このビューに Exchange から新しい要素を追加することもできます。

![mule palette concept 0bf01](/mulesoft/current/ja-jp/studio/7.x/_images/mule-palette-concept-0bf01.png)

モジュールおよび関連する操作と共に使用可能なイベントプロセッサー (スコープ、検索条件、フローコントロールルーターなど) が表示されます。  
任意のイベントプロセッサーを \[Favorites (お気に入り)\]、または Mule 設定ファイルエディターのキャンバスにドラッグアンドドロップできます。

### [](#mule-properties-mule-プロパティ)Mule Properties (Mule プロパティ)

\[Mule Properties (Mule プロパティ)\] ビューでは、キャンバスで現在選択しているモジュールのプロパティを編集できます。

![index 4cdd4](/mulesoft/current/ja-jp/studio/7.x/_images/index-4cdd4.png)

このビューには DataSense エクスプローラーが含まれ、ペイロードのデータ構造に関するリアルタイム情報と、使用可能なすべてのインバウンドおよびアウトバウンドのプロパティまたは変数が提供されます。

### [](#コンソール)コンソール

\[Console (コンソール)\] ビューには、埋め込み Mule サーバーのコンソールが含まれ、Mule アプリケーションの作成または実行時に Studio により報告されたイベントおよび問題 (ある場合) のリストが表示されます。

![index 0b4a5](/mulesoft/current/ja-jp/studio/7.x/_images/index-0b4a5.png)

### [](#problems-問題)Problems (問題)

\[Problems (問題)\] ビューには、プロジェクトで発生したすべての問題のリストが表示されます。

![index 7bcca](/mulesoft/current/ja-jp/studio/7.x/_images/index-7bcca.png)

## [](#パースペクティブ)パースペクティブ

Studio のパースペクティブは、特定の配置のビューとエディターのコレクションです。デフォルトのパースペクティブは Mule デザインパースペクティブです。Studio には、Mule デバッグパースペクティブと API デザインパースペクティブも用意されています。

独自のパースペクティブを作成し、任意のデフォルトビューを追加または削除できます。

Anypoint Studio で現在のパースペクティブに新しいビューを追加するには、​**\[Window (ウィンドウ)\]**​ > ​**\[Show view (ビューを表示)\]**​ に移動して、追加するビューを選択します。

目的のビューがリストに表示されない場合は、\[Other…​ (その他…​)\] をクリックして、使用可能なビューのリスト全体を読み込みます。

特定の Mule ビュー (\[Mule Palette (Mule パレット)\] など) や \[Mule Debugger (Mule デバッガー)\] ビューは MuleSoft フォルダーにあります。

## [](#関連情報)関連情報

- [Anypoint Studio のインストール](https://docs.mulesoft.com/jp/studio/7.x/to-download-and-install-studio)
- [Anypoint Platform ログイン情報の設定](https://docs.mulesoft.com/jp/studio/7.x/set-credentials-in-studio-to)