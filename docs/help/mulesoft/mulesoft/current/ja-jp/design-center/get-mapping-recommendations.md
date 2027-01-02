---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a5f2e57bbd45ba93af8625d46f388377035928b91804899edc296a5c7c094042
title: "変換用のデータ型のマッピングに関する推奨事項の入手:page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/get-mapping-recommendations.md
canonical_url: https://docs.mulesoft.com/jp/design-center/get-mapping-recommendations
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c0042f14d152b14c620a1e9484e073670067dd588a314d9cc6aba29e7edbdacd
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# 変換用のデータ型のマッピングに関する推奨事項の入手:page-support-status: eolScheduled

Transform カードでは、入力データ型のデータ要素から出力データ型のデータ要素への推奨されるマッピングが表示されます。推奨されるマッピングがニーズに合う場合は、マッピングを保存してカードで使用できます。

## [](#このタスクについて)このタスクについて

Transform カードは、1 つ前のカードからのメッセージを、次のカードがコンシュームできる出力メッセージに変換します。メッセージは、ペイロード、属性、および変数で構成されます。次の画像では、HTTP Listener カードと HTTP Request カードの間に Transform カードが配置されています。Transform カードは、HTTP Listener カードから (JSON または他の形式のデータを含む) メッセージを受け取り、HTTP Request カードが受け取るように設定されているメッセージに変換します。

![simple flow](/mulesoft/current/ja-jp/design-center/_images/simple-flow.png)

カードには \[Script (スクリプト)\] ビューと \[Mappings (マッピング)\] ビューの 2 つの異なるビューがあり、入力メッセージを出力メッセージに変換する方法を指定できます。

\[Script (スクリプト)\] ビューでは、DataWeave スクリプトを作成できます。DataWeave に詳しくない場合は \[Mappings (マッピング)\] ビューを使用してください。

このビューは、入力メッセージと出力メッセージの予想される構造を表示します。これら 2 つのツリーの間のマッピングは、入力項目と出力項目をつなぐ線で表されます。入力項目から出力項目へのマッピングは、入力から出力まで項目をドラッグアンドドロップすることによって行います。

![simple transform card example](/mulesoft/current/ja-jp/design-center/_images/simple-transform-card-example.png)

入力データ型を出力データ型にマップする方法が分からない場合は、Transform カードに推奨マッピングを提案させることができます。

## [](#制限事項)制限事項

- カードは、入力属性から出力属性、または入力変数から出力変数への推奨マッピングは提案しません。
- それ自身が配列の要素である配列の要素は、推奨では無視されます。たとえば、次のデータ型では ​`d`​ と ​`e`​ は両方とも無視されます。
    
    {
    	"a": \[
    		"b": 1,
    		"c": \[
    			"d": 2,
    			"e": 3
    			\],
    		\]
    }
    
    次のデータ型では ​`e`​ と ​`f`​ は両方とも無視されます。
    
    {
    	"a": \[
    		"b": 1,
    		"c": {
    			"d": \[
    				"e": 2,
    				"f": 3
    				\],
    			},
    		"g": 4
    		\],
    }
- また、異なるデータ型の間ではカードはマッピングを作成しません。たとえば、入力データ型の要素が整数である場合、カードは別の整数にのみマップし、文字列や他のデータ型にはマップしません。

## [](#始める前に)始める前に

Anypoint Platform で、組織の自動マッピング機能が有効であることを確認します。

1. Anypoint Platform で、\[Access Management (アクセス管理)\] を開きます。
2. 画面の左側にある ​**\[Settings (設定)\]**​ で ​**\[Flow Designer\]**​ をクリックします。
3. **\[Flow Designer General Settings (Flow Designer の一般設定)\]**​ ページで、​**\[Enable (有効化)\]**​ 列の円をクリックします。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">推奨システムは、CloudHub を使用している Flow Designer のすべてのユーザーからの匿名データを収集して分析します。この機能を有効にすると、推奨の精度を高めるために、匿名データが収集されます。匿名データであっても共有することに懸念がある場合は、この機能を有効にしないでください。</td></tr></tbody></table>

## [](#手順)手順

1. Transform カードの 1 つ前にあるカードで出力データ型を設定します。
2. Transform カードの 1 つ後ろにあるカードで入力データ型を設定します。
3. \[Configuration (設定)\] セクションの \[Mappings (マッピング)\] ペインで Transform カードを開きます。
4. ペインの一番上にある ​**\[Preview (プレビュー)\]**​ ボタンをクリックします。

## [](#結果)結果

入力データ型から出力データ型への推奨マッピングがオレンジ色で表示されます。

## [](#次のステップ)次のステップ

推奨マッピングがニーズに合っている場合は、\[Mappings (マッピング)\] ペインの一番上にある ​**\[Apply (適用)\]**​ ボタンをクリックします。

推奨マッピングがニーズに合っていない場合は、​**\[Discard (破棄)\]**​ をクリックします。推奨マッピングがペインから削除されます。推奨マッピングを再び表示したい場合は、Transform カードを閉じてから再び開いて ​**\[Preview (プレビュー)\]**​ をクリックします。

## [](#関連情報)関連情報

- [カードの出力を次のカードの必須入力にマップ](https://docs.mulesoft.com/jp/design-center/fd-transform)
- [Transform カードを使用したマッピングの例](https://docs.mulesoft.com/jp/design-center/fd-mapping-examples)
- [Transform カードツアー](https://docs.mulesoft.com/jp/design-center/fd-tour-transform-card)