---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0625c9d969a890a03cda9da15021c7fe17186c32250731e75480037730f9ff9
title: ビューアーで制御するテーマの使用
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/viewer_controlled_themes.md
canonical_url: https://help.tableau.com/current/online/ja-jp/viewer_controlled_themes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 859a08e0d89169db63c4f8575602a4e4f9e5143bbdb8b45c514bc6809d044f0e
description: Customize your viewing experience with a dark viewer theme in Tableau Cloud.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# ビューアーで制御するテーマの使用

Tableau Cloud バージョン 2026.2 以降では、ビューアーのテーマを変更することで、Tableau Cloud での表示エクスペリエンスをカスタマイズできます。ツールバーとナビゲーションの領域 (「クロム」とも呼ばれます) をダーク テーマに切り替えることができます。

この時点では、ビジュアライゼーション (viz) 領域は、引き続き既定のライト テーマで表示されます。これには、シート タブ、カード、ヘッダー、軸、グラフの背景などの要素が含まれます。

## 利用できるテーマ

ビューアーで制御するテーマは、現在、表示モードでのみ利用できます。ビジュアライゼーションの作成または編集中は、ダーク テーマをまだ利用できません。オーサリング モードに入ると、インターフェイスは自動的に既定のライト テーマに戻ります。オーサリング モードを終了すると、インターフェイスは選択したダーク テーマにすぐに戻ります。  
  
![Tableau Cloud のホームページで設定されたダーク モードのテーマ。](/tableau/current/ja-jp/online/ja-jp/Img/VCT_darkmode.png)

## ビューアーのテーマを変更する

テーマ設定を変更するには、アカウント設定ページを開きます。

1. \[ユーザー設定\] ページに移動します。
2. \[アクセシビリティ\] セクションまで下にスクロールします。
3. \[テーマ\]で \[ダーク\] を選択します。

インターフェイスでは、ツールバーとナビゲーションの領域が更新され、ダーク テーマが使用されるようになります。これらの手順を繰り返して \[既定/ライト\] を選択すると、いつでも元に戻すことができます。  
  
![Tableau Cloud の \[アクセシビリティ\] 設定にあるテーマ設定。](Img/VCT_setting.png)

**注:** ビューアーのテーマを変更しても、影響が及ぶのは個人のアカウント ビューのみです。選択内容によって、同じビジュアライゼーションを表示する他のユーザーのエクスペリエンスが変わることはありません。