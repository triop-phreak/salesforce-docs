---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8ed9e8e12623213a009f6eefd16a9beed4321a3b1803db96b71ae64d9560f89e
title: Check Process
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/toolbox-checks-check-process.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-checks-check-process
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 812c3644e38db58a4313f6727ba609f943c0638bd310f87374086b5630fe9734
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# Check Process

この​_アクションステップ_​では、プロセスが実行されているのかどうかをチェックしたり、プロセスを停止したり、別のプログラムを起動したりできます。

## [](#プロパティ)プロパティ

- **Config Action (設定アクション)**
    
    - **Action (アクション)**
        
        チェックの結果が陽性である場合に実行するアクション。
    - **Program to start (開始するプログラム)**
        
        _\[Start Program (プログラムを開始)\]_​ アクションが選択されたときに起動される実行可能ファイル。
- **Process Settings (プロセス設定)**
    
    - **Check for (チェック対象)**
        
        プロセスの有無をチェックするかどうかを確立します。
    - **Process name/PID (プロセス名/PID)**
        
        タスクマネージャーにリストされる、チェック対象のプロセスの名前またはプロセス ID。

## [](#変数)変数

- **Start Process ID (開始プロセス ID)**
    
    開始された​_プロセス_​のプロセス ID (​_\[Action (アクション)\]_​ が ​_\[Start program (プログラムを開始)\]_​ に設定されている場合にのみ使用可能) \*\* 構文: `PID:[PID]`
- **Check State (チェック状態)**
    
    チェックが成功したかどうかを返す \*\* 構文: `[Start program OK:/Start Program Error:/] Process '[Process Name]' [exists/does not exist/existed] [and program '[Path To Program/PID:[PID of Process to start]' [successfully started/was not started]]/[[and was killed]/]`

## [](#ウィザード)ウィザード

まず、​_\[Process Name (プロセス名)\]_​ 項目にチェックするプロセスを入力します。 この項目にプロセス名または ID を手動で入力し、そこでドロップダウンメニューからプロセスを選択するか、実行可能ファイルに移動して選択します。

次に、​_\[Check for (チェック)\]_​ ドロップダウンメニューからプロセスの有無をチェックするかどうかを選択します。

_\[Action (アクション)\]_​ ドロップダウンメニューからチェックが成功した場合に実行するアクションを選択します。

- **Do nothing (何もしない)**​  
    チェックを実行する以外は何も実行しません。
- **Start program (プログラムを開始)**​  
    _\[Program to start (開始するプログラム)\]_​ プロパティで定義されたプログラムを開始します。
- **Kill process (プロセスを停止)**​  
    チェックしたプロセスを停止します。チェックでプロセスが存在しなかった場合は使用できません。

RPA Bot によって開始されたアプリケーションがワークフローの終了時にまだ実行されているかどうかをチェックします。まだ実行されている場合は、次の実行のために ​_\[Kill process (プロセスを停止)\]_​ アクションを実行して、PC をクリーンな状態にリセットします。