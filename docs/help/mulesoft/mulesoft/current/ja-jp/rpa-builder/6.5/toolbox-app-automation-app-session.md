---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9bebbec1b7ea1a4a9713716c37eedf674f4668b80bd3be9f4447be7159d84323
title: App Session
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-app-automation-app-session.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-app-automation-app-session
source_site: docs.mulesoft.com
content_type: documentation
content_hash: db9a9b3374457977ebd58ab06292e50e40a6154b7fa10976bb00d6831616b3ac
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# App Session

_App Session_​ アクションステップは、Excel Session と同様に、すべての App Automation アクションステップの包括的な要素です。これらのステップは、App Session 内にのみ配置できます。他のすべてのアクションステップを App Session に挿入することもできます。

App Session は別の App Session に追加​**できません**​。

## [](#プロパティ)プロパティ

- **Keep out mouse (マウスを中に入れない)**
    
    フロート表示が誤ってトリガーされないように、マウスが ​_\[Move mouse to (マウスの移動先)\]_​ プロパティで指定された位置で固定されます。
- **Move mouse to (マウスの移動先)**
    
    _\[Keep out Mouse (マウスを中に入れない)\]_​ がアクティブな場合にマウスを保持する位置を指定します。四隅をすべて使用できます。
- **Repeat keep mouse out (マウスを中に入れない (反復))**
    
    App Session の各ステップの前で ​_\[Keep out mouse (マウスを中に入れない)\]_​ プロパティを繰り返します。一部のアクションステップでは、実行 (​_左クリック_​を使用した要素のクリックなど) のためにマウスを移動します。

## [](#インバウンド変数)インバウンド変数

_App Session_​ には、インバウンド変数はありません。

## [](#アウトバウンド変数)アウトバウンド変数

_App Session_​ には、アウトバウンド変数はありません。

## [](#ウィザード)ウィザード

- **Start Capturing (キャプチャを開始)**
    
    RPA Builder 内のさまざまなインタラクションを記録できます。記録は、RPA Recorder の出力に対応します。 このボタンは、App Session にまだ要素が含まれていない場合にのみアクティブになります。記録には、すべてのアクション (マウスの移動やキーストロークなど) がキャプチャされます。 記録を停止するには、​`F10`​ キーを押します。記録に成功すると、ウィザードの右下にある ​**\[OK\]**​ ボタンが ​**\[OK & generate (OK & 生成)\]**​ に変わります。
    
    このボタンをクリックすると、記録から該当のアクションステップが生成されます。記録を破棄してウィザードを閉じるには、​**\[Cancel (キャンセル)\]**​ をクリックします。 **\[Start Capturing (キャプチャを開始)\]**​ をクリックして新しい記録を開始すると、前の記録も破棄されます。