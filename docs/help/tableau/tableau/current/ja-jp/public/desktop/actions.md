---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f71c6d7728cd42f9189fc8d25c8756691868e687097ec3ea0fee2ae593d3c023
title: アクション
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/actions.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/actions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8440a61e1404495bd27d7c2a218dd033660f2f0e10d4eaf0c7aa9f6b54acca71
description: Add interactivity with filter, highlight, URL, parameter, and set actions that respond to user selections.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# アクション

アクションを使用して、コンテキストとインタラクティビティをデータに追加します。ユーザーは、マークを選択したり、マークにカーソルを合わせたり、ツールヒント メニューからリンクをクリックしたりして Viz を操作します。設定したアクションは、ビュー内の移動や変更を行うことができます。

たとえば、地区別の住宅販売件数を示すダッシュボードでは、アクションにより、選択した地区の関連情報を表示できます。1 つのビューで、ある地区を選択すると、地図をハイライトしたり、住宅の一覧をフィルタリングしたり、関連する国勢調査データの Web ページを開いたりすることができます。関連情報と例については、Tableau Public ブログの[「ダッシュボード アクションに関する大まかなガイド (英語)」](https://public.tableau.com/ja-jp/s/blog/2015/06/rough-guide-dashboard-actions)を参照してください。

## アクションのタイプ

アクションにはいくつかのタイプがあり、それぞれ用途が異なります。

- **フィルター**。あるビューのデータを使用して別のビューのデータをフィルターします。
- **ハイライト**。他のすべてのマークを薄く表示して関心の高いマークを目立たせます。
- **URL に移動**。Web ページまたはファイルなどの外部リソースへのハイパーリンクを作成します。
- **シートに移動**。同じワークブック内の他のワークシート、ダッシュボード、またはストーリーへの移動を簡素化します。
- **パラメーターの変更**。ユーザーは Viz 上でマークを直接操作することで、パラメーター値を変更することができます。
- **設定値の変更**。ユーザーは Viz 上でマークを直接操作することで、セットに含まれる値を変更することができます。

## 操作の順序

アクションは、Tableau によって特定の順序で実行されます。

1. パラメーター
2. セット
3. フィルター
4. シートに移動
5. ハイライト
6. URL に移動

各タイプでは、アクションはアルファベット順に実行されます。つまり、フィルター アクションが 2 つある場合、_「A Filter Action」_は_「This is a Filter」_の前に実行されます。

## このセクションの他の記事