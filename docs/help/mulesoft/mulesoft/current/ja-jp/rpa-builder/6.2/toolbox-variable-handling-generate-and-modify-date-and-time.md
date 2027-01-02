---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cdaaf54dc55d5a8173c8df6591fff24bda77dcfdfa38b64e747080ce1a7cd94c
title: Generate and Modify Date and Time
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/toolbox-variable-handling-generate-and-modify-date-and-time.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-variable-handling-generate-and-modify-date-and-time
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 74a1bd5e62fac49e1471781a22925a8b2ab9033d2c932cf7701b8431d7c32412
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# Generate and Modify Date and Time

_Generate date and time_​ を使用して、設定可能なタイムスタンプを作成します。国固有のタイムスタンプのスタイルを形式テンプレートの選択肢から選択したり、使用可能な時間コンポーネント (日、月、時など) を必須として配置したりします。タイムスタンプを将来または過去の特定の時間として指定するか、現在のシステム時間を使用できます。また、日、時、分、秒単位で時間オフセットを組み込むこともできます。​_Generate date and time_​ で生成されたタイムスタンプはいくつかの変数で使用できるようになり、それらを他の​_アクションステップ_​でさらに処理できます。

## [](#プロパティ)プロパティ

**Generate Date and Time Settings (Generate Date and Time 設定)**

次の項目 (\[Day (日)\]、\[Hour (時)\]、\[Minute (分)\]、\[Second (秒)\]) で指定した値は、選択したタイムスタンプの計算に組み込まれます (時間オフセット)。正数と負数を使用できます。それぞれのデフォルト値は 0 です。

- **Day (日)**​ 日数
- **\[Generate day and time mode (Generate day and time モード)\]**​ リストボックスを使用して、​_\[Current date and time (現在の日時)\]_​ を使用するか ​_\[Custom date and time (カスタム日時)\]_​ を使用するかを選択します。 いずれの場合も、\[Day (日)\]、\[Hour (時)\]、\[Minute (分)\]、および \[Second (秒)\] 項目からの時間オフセットが適用されます。
- **Hour (時)**​ 時間数
- **Minute (分)**​ 分数
- **Second (秒)**​ 秒数

すべてのアクションステップで同じである他のプロパティについては、​**「共通プロパティ」**​のセクションで説明します。これらのプロパティは、わかりやすくするためにここには表示していません。

## [](#変数)変数

時間オフセットが適用された後、次の変数が設定可能なタイムスタンプに関連付けられます。​_\[Formatted (書式設定済み)\]_​ 変数は、指定された ​_\[DateTime format (日時形式)\]_​ で出力されます。他の変数は、オペレーティングシステムで指定された日付形式の設定に従って出力されます。

- **Formatted (書式設定済み)**​ ​_Generate date and time.Formatted_​ 変数では、選択された日時形式を使用してタイムスタンプが提供されます。
- **Date (日付)**​ ​_Generate date and time.Date_​ 変数では、日付が提供されます。
- **Time (時間)**​ ​_Generate date and time.Time_​ 変数では、時間が提供されます。
- **Year (年)**​ ​_Generate date and time.Year_​ 変数では、年が提供されます。
- **Month (月)**​ ​_Generate date and time.Month_​ 変数では、月が 10 進数として提供されます。
- **Day (日)**​ ​_Generate date and time.Day_​ では、日が 10 進数として提供されます。
- **Hour (時)**​ ​_Generate date and time.Hour_​ 変数では、時間数が提供されます。
- **Minute (分)**​ ​_Generate date and time.Minute_​ 変数では、分数が提供されます。
- **Second (秒)**​ ​_Generate date and time.Second_​ 変数では、秒数が提供されます。

## [](#ウィザード)ウィザード

- **Generation mode (生成モード)**​ このラジオボタンを使用して、使用するタイムスタンプを選択します。
    
    - **Current date and time (現在の日時)**​ 現在のシステム時間を使用します。
    - **Custom date and time (カスタム日時)**​ ​**\[DateTime (日時)\]**​ 項目で選択された時間を使用します。
- **DateTime (日時)**​ ​**\[Custom date and time (カスタム日時)\]**​ として使用する時間を指定するために使用します。
- **DateTime format (日時形式)**​ 定義済みの形式を使用するか、使用可能な時間コンポーネントを使用してカスタム形式を作成します。​_Generate date and time.Formatted_​ 変数を使用して、指定した形式を出力します。次の時間コンポーネントを使用できます。
    
    - **dd**​: 日 (日は dddd として書き出されます)。
    - **MM**​: 月 (月は MMMM として書き出されます)。
    - **yy**​: 年 (年は yyyy として書き出されます)。
    - **HH**​: 時
    - **mm**​: 分
    - **ss**​: 秒
- **Add to date (日付に追加)**​ 次の項目を使用して、タイムスタンプに適用する必要がある時間オフセットを指定します。セレクターボタンを使用するか、値を直接入力して、必要な値を指定できます。 正数と負数を使用できます。それぞれのデフォルト値は 0 です。
    
    - **Days (日)**​ 日数
    - **Hours (時)**​ 時間数
    - **Minutes (分)**​ 分数
    - **Seconds (秒)**​ 秒数