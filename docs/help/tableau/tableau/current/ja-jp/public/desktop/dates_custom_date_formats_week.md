---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd2739fdd7cc46822b4f5099a6e4278aaf7f9f017f049d33d6f475c4f2e64446
title: カスタム日付形式での週ベースのプレースホルダーの使用
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/dates_custom_date_formats_week.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/dates_custom_date_formats_week.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79bd1a7c832a23d4d1e71e3067fa28ac6300f7e9461ba172e7715fad464b2af2
description: Use ISO-8601 week and year placeholders in custom date formats for supported locales.
products:
  - Tableau Desktop
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# ISO-8601 の週や年を使用した日付の書式設定

多くの欧州のロケールの場合 (以下に記載)、Tableau では ISO-8601 の週や年を使用して日付を書式設定できます。

Tableau で ISO-8601 をサポートする欧州のロケールを表示するには展開してください。

da-DK、デンマーク語 (デンマーク)

se-SE、北部サーミ語 (スウェーデン)

rm-CH、ロマンシュ語 (スイス)

sms-FI、スコルト サーミ語 (フィンランド)

is-IS、アイスランド語 (アイスランド)

de-DE、ドイツ語 (ドイツ)

km-KH、クメール語 (カンボジア)

nl-NL、オランダ語 (オランダ)

smj-SE、ルレ サーミ語 (スウェーデン)

fi-FI、フィンランド語 (フィンランド)

nn-NO、ノルウェー ニーノシュク語 (ノルウェー)

it-IT、イタリア語 (イタリア)

it-CH、イタリア語 (スイス)

nb-NO、ノルウェー ブークモール語 (ノルウェー)

pl-PL、ポーランド語 (ポーランド)

sv-SE、スウェーデン語 (スウェーデン)

et-EE、エストニア語 (エストニア)

lv-LV、ラトビア語 (ラトビア)

hsb-DE、高地ソルブ語 (ドイツ)

kl-GL、グリーンランド語 (グリーンランド)

mk-MK、マケドニア語 (北マケドニア)

fo-FO、フェロー語 (フェロー諸島)

se-NO、北部サーミ語 (ノルウェー)

as-IN、アッサム語 (インド)

fy-NL、フリジア語 (オランダ)

se-FI、北部サーミ語 (フィンランド)

ps-AF、パシュトゥー語 (アフガニスタン)

prs-AF、ダーリ語 (アフガニスタン)

de-CH、ドイツ語 (スイス)

sv-FI、スウェーデン語 (フィンランド)

dsb-DE、低地ソルブ語 (ドイツ)

de-LU、ドイツ語 (ルクセンブルク)

fr-CH、フランス語 (スイス)

smj-NO、ルレ サーミ語 (ノルウェー)

de-LI、ドイツ語 (リヒテンシュタイン)

sma-NO、南部サーミ語 (ノルウェー)

sma-SE、南部サーミ語 (スウェーデン)

smn-FI、イナリ サーミ語 (フィンランド)

ISO-8601 カレンダーの週や年の番号は標準グレゴリオ暦とは異なります。2011 年 1 月 2 日は、次のように表示されます。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>カレンダー システム</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>週番号</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>年番号</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">標準グレゴリオ暦</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2011</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">52</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2010</td></tr></tbody></table>

日付を書式設定するときは、月、週、年の番号がすべて同じカレンダー システムから来ていることを確認することが重要です。そのようにしないと場合、日付が意味をなさない可能性があります。これは 2 つの方法で実行できます。

- 各カレンダーで使用するカレンダー システムを Tableau に推測させます。たとえば、「`mm yyyy`」(月、年の順) と入力すると、Tableau は標準グレゴリオ暦を使用します。この場合、年と月番号を一緒に使用しても意味がありません。
- 書式設定文字列では、各週 (ww) または年 (yyyy) プレースホルダーの後に注釈を配置し、どのような種類のプレースホルダーにするかを示します。
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>注釈</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>使用するカレンダー</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>文字列の書式設定の例</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">[Y]</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ww[Y] yyyy[Y]</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[y]</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">標準グレゴリオ暦</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ww[y] yyyy[y]</td></tr></tbody></table>

  

重要: ISO-8601 週番号を正しく取得するには、コンピューターの場所を[上記](#Expand)のロケールのいずれかに設定し、データ ソースで週の開始を月曜日に設定する必要があります。(この手順の詳細については[データ ソースの日付のプロパティ](https://help.tableau.com/current/public/desktop/ja-jp/date_properties.htm)) を参照してください。

そうでない場合、Tableau はデータ ソースの週の開始設定を使用して週に番号を付けるため、年の最初と最後に部分的な週が作成される可能性があります。

**注**: 選択したロケールにかかわらず、会計年度 (1 月から開始しない) を使用している場合、ISO 週番号は発生しません。

## 2013 年 12 月 31 日のサンプル書式設定文字列

2013 年 12 月 31 日の書式設定文字列の例は、次のようになります。ここで、「m」は月または日付プレースホルダーを示します。時間、分、秒などの時間プレースホルダーは、年が週ベースであっても年ベースであっても影響を受けません。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>書式設定文字列</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>書式設定された出力</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy[y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy mm ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww mm yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 (書式設定はあいまい)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy[y] mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">yyyy mm ww yyyy</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2013 12 1 2014</td></tr></tbody></table>