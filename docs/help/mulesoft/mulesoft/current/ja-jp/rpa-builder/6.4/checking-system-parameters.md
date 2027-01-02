---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6000f87b69d7f1bc2ade3bcd3656b13ca8f2274676d707dbf2a417a2a066bb7b
title: システムパラメーターの確認
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.4/checking-system-parameters.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.4/checking-system-parameters
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ed0a59cdaa2ffb62359e09a283fef33322ce42f818e98729a9749a06384650fb
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.4"
latest: false
---
# システムパラメーターの確認

_Windows_​ の一部のシステムパラメーターは、画面の画像の表示方法に大きく影響します。たとえば、​_ClearType_​ (​_Windows_​ に組み込まれたフォントスムージングアルゴリズム) をオンまたはオフにすると、ほぼすべての表示テキストの表示に影響します。これには、ブラウザー、アプリケーション、システムのダイアログやメニューバーなどが含まれます。

![ClearType のオンまたはオフの例](/mulesoft/current/ja-jp/rpa-builder/6.4/_images/getting-started-checking-system-parameters-why-are-system-parameters-so-important-image1.png)

ご覧のとおり、​_ClearType_​ がオンになっている場合とオフになっている場合では、テキストの表示に大きな違いがあります。画像検索アルゴリズムでは、必ず実行時に画面に表示されている内容に対して​_「パターン画像」_​を比較します。​_ClearType_​ が有効になっているシステムのテキストが含まれる​_パターン画像_​ (上記の左側の画像) を取得するが、​_ClearType_​ が無効になっているシステムで​_ワークフロー_​を実行するとします。​_MuleSoft_​ の画像検索アルゴリズムでは、左側の画像と見外側の画像を比較します。画像を検索することはできますが、一致精度は非常に低くなります。

_ClearType_​ 以外にも、画像検索は「メニューの影付き」の設定や DPI 設定の影響もうけます。

_ワークフロー_​を作成するために使用されるシステムの表示パラメーターと、ワークフローが実行されるシステムのパラメーターは常に同じである必要があります。!

予期しない動作 (突然のポップアップウィンドウの表示など) のために実行時に​_ワークフロー_​を中断する可能性がある設定またはプログラムをオフにする必要もあります。​_ワークフロー_​の突然の失敗の一般的な原因は、​_Windows_​ や他のインストール済みプログラムの自動更新です。

予期しない動作 (突然のポップアップやスクリーンセーバーなど) が発生しないように常にエージェントシステムを設定する必要があります。

## [](#システムの推奨設定)システムの推奨設定

- スクリーンセーバーを無効化
- すべての電源プロパティをオフ
- _Windows_​ の自動更新を無効化
- _ClearType_​ を無効化
- メニューの影付き効果を無効化
- デスクトップのスケーリングを ​_100%_​ に設定

## [](#システムパラメーターの確認)システムパラメーターの確認

メニュー項目で ​_\[View (表示)\]_​ → ​_\[Show System Parameters (システムパラメーターを表示)\]_​ を選択すると、システムの最も重要な設定の概要が開きます。

緑の円でマークされた設定はこのままにすることができます。

赤の円でマークされた設定は変更する必要があります。

**\[Refresh (更新)\]**​ ボタンを使用すると、設定の変更で状況が最適化されたかどうかを確認できます。