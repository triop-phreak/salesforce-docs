---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 28ce1329bcbcbbf2bf4ef873728caee95919ea856aece003578b10d69723fc86
title: Click App Element
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/toolbox-app-automation-click-app-element.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/toolbox-app-automation-click-app-element
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 683d65ea68457617945d68053b319506b9d887d703cbb4fad4729d685d36b732
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# Click App Element

_Click App Element_​ アクションステップでは、アプリケーション要素に対して多数のクリック/呼び出しアクションを実行できます。 _呼び出し_​は、Microsoft API に直接対処して、要素の機能を実行することを意味します。つまり、マウスアクションは必要ありません。

## [](#プロパティ)プロパティ

- **Click App Element の設定**
    
    - **Initial Delay (ms) (初期遅延 (ミリ秒))**
        
        設定されたアクションを最初に実行するまでの待機時間を定義します。
    - **(Additional) Modifier ((追加の) 修飾子)**
        
        設定されたマウスアクションが実行されたときにアクティブになる追加のキーまたはキーの組み合わせ。
        
        `[None (なし)]`​、​`[Ctrl]`​、​`[Alt]`​、​`[Ctrl + Alt]`​、​`[Shift]`​、​`[Ctrl + Shift]`​、​`[Alt + Shift]`​、​`[Ctrl + Alt + Shift]`​ を選択できます。
    - **Mouse Action (マウスアクション):**
        
        _\[Mouse Action (マウスアクション)\]_​ 操作モードでのみ使用できます。実行するマウスアクションを定義します。
        
        以下を選択できます。
        
        - **None (なし)**
            
            選択した要素にマウスを移動し、アクションは実行しません。これは、​_フロート表示_​と同じです。
        - **Left Click (左クリック)**
            
            シングル左クリックを実行します。
        - **Middle Click (中央クリック)**
            
            マウスの中央ボタン (通常はマウスホイール) のシングルクリックを実行します。
        - **Right Click (右クリック)**
            
            シングル右クリックを実行します。
        - **Double Left Click (左ダブルクリック)**
            
            左ダブルクリックを実行します。
        - **Double Right Click (右ダブルクリック)**
            
            右ダブルクリックを実行します。
        - **Wheel up (ホイールの上スクロール)**
            
            1 行のスクロールアップに対応する​_マウスホイールの上スクロール_​アクションを実行します。
        - **Wheel down (ホイールの下スクロール)**
            
            1 行のスクロールダウンに対応する​_マウスホイールの下スクロール_​アクションを実行します。
- **Operation mode (操作モード)**
    
    ここでは、​_\[Invoke Element (要素を呼び出し)\]_​ と ​_\[Mouse Action (マウスアクション)\]_​ を選択できます。
    
    - **Invoke element (要素を呼び出し)**
        
        Microsoft API と直接やりとりして要素の機能を実行します。このプロセスではマウスは移動しません。
    - **Mouse Action (マウスアクション)**
        
        設定されたマウスアクションをシミュレーションしたり、対象要素にマウスを移動したりします。
- **Trigger count (トリガー数)**
    
    設定されたアクションの実行回数を定義します。

## [](#インバウンド変数)インバウンド変数

- **Trigger Count (トリガー数)**
- **Initial Delay (初期遅延)**
- **XPath to Element (要素の XPath)**
- **Window Title (ウィンドウタイトル)**

## [](#アウトバウンド変数)アウトバウンド変数

Click App Element アクションステップには、アウトバウンド変数はありません。

## [](#ウィザード)ウィザード

**\[Mouse action (マウスアクション)\]**​ の \[Operation Mode (操作モード)\] ではアクションの種別 (\[Double Left Click (左ダブルクリック) など\]) を決定しますが、​**\[Trigger Count (トリガー数)\]**​ ではこのアクションを実行する回数を定義します。 アクションステップにより、クリックが適切にグループ化されます。つまり、2 回繰り返す通常の左クリックの実行には時間遅延がありますが、設定されたダブルクリックは、Windows でダブルクリックが登録されないように直接実行されます。