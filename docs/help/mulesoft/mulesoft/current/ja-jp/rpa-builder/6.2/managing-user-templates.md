---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0453429d3be46377ea0ae4c1809d8e20082b4d2d99b65c99b57179f0dc1a85dd
title: ユーザーテンプレートの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/managing-user-templates.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/managing-user-templates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 66e2a8fb2827b1df8bcddd1c9d7ec0732376ed2d7811d6fd500acf0026a28e33
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# ユーザーテンプレートの管理

RPA Builder を使用すると、アクションステップとその設定を、プロジェクトで再利用できるテンプレートとして保存できます。必要に応じて、このテンプレートをインポートおよびエクスポートできます。

ワークフローを作成する前に一連のテンプレートを作成することで、作成速度を大幅に向上します。ワークフローオブジェクトを設定する前にテンプレートを保存しておくと、テンプレートを柔軟に使用できます。 RPA Builder では起動中にテンプレートを自動的に読み込んで、ツールボックスで使用できるようにします。テンプレートはワークフローにドラッグアンドドロップして使用することができます。

## [](#始める前に)始める前に

テンプレートを作成するときは次の点を考慮します。

- Search Pattern アクションステップと Pattern Select アクションステップ、およびそれらを含むすべてのアクションステップの組み合わせは、テンプレートとして保存できません。
- RPA Builder では、テンプレートの作成前にテンプレートからすべてのパスワードが削除されます。

## [](#テンプレートを作成する)テンプレートを作成する

_コンテキストメニュー_​または​_ワークフローツール_​を使用してテンプレートを作成できます。

1. 次のいずれかの方法を使用して、テンプレートの作成を開始します。
    
    コンテキストメニューから
    
    1. アクションステップを右クリックすると、そのコンテキストメニューが開きます。
    2. **\[Save As Template (テンプレートとして保存)\]**​ をクリックします。
    
    ワークフローツールの使用
    
    1. テンプレートとして保存するアクションステップを選択します。
    2. ワークベンチツールバーで ​**\[Tools (ツール)\]**​ (​![「Tools (ツール)」 アイコン](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/wrench-icon.png)​) ボタンをクリックします。
    3. **\[Save Selected Items as Template (選択した項目をテンプレートとして保存)\]**​ をクリックします。
    
    このいずれかのオプションを選択したら、​**\[Save as (別名で保存)\]**​ ダイアログが開きます。そこでテンプレートの設定を続行します。
2. テンプレートを保存するフォルダーへのパスを選択します。
    
    デフォルトでは、RPA Builder テンプレートフォルダーは ​`\MuleSoft\RPA\UserTemplates`​ になります。
3. テンプレートの名前を入力して ​**\[Save (保存)\]**​ をクリックします。
    
    その後、\[Template details (テンプレートの詳細)\] ウィンドウが開き、そこでこのテンプレートにその他の情報を追加することができます。
    
    ![「Template details (テンプレートの詳細)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/save-as-template.png)
    
    **\[Clear user data (ユーザーデータをクリア)\]**​ をオフにした場合、テンプレートの設定がそのまま維持されるため、空白ページを使用した MS Edge の開始など、特定の測定ワークフロー要素全体をテンプレートとして保存し、ツールボックスの \[User Templates (ユーザーテンプレート)\] カテゴリから直接再利用できます。

## [](#テンプレートを削除インポートエクスポートする)テンプレートを削除、インポート、エクスポートする

\[Templates Manager (テンプレートマネージャー)\] では、テンプレートの削除、インポート、エクスポートができます。

![「Templates manager (テンプレートマネージャー)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/templates-manager.png)

\[Templates Manager (テンプレートマネージャー)\] を開くには、上部のメニューバーで ​**\[Tools (ツール)\]**​ > ​**\[Templates Manager (テンプレートマネージャー)\]**​ に移動します。

\[Templates Manager (テンプレートマネージャー)\] のメニューバー内の対応するボタンを使用して、テンプレートを ​**\[Delete (削除)\]**​、​**\[Import (インポート)\]**​、または ​**\[Export (エクスポート)\]**​ します。

- (​![「Delete template (テンプレートを削除)」 ボタン](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/delete-icon-alt.png)​) ​**Delete (削除)**
    
    選択したテンプレートを削除します。
- (​![「Import template (テンプレートをインポート)」 ボタン](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/import-icon.png)​) ​**Import (インポート)**
    
    **\[Import (インポート)\]**​ をクリックすると、Windows Explorer が開き、テンプレートへのパスを入力することができます。テンプレートを選択すると、次のウィンドウが開きます。
    
    ![「Import template (テンプレートをインポート)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/import-user-template.png)
    
    必要に応じて、テンプレートを再度検証し、名前を変更できます。​**\[OK\]**​ をクリックすると、テンプレートが \[Template Manager (テンプレートマネージャー)\] にインポートされ、今後使用できるようになります。
- (​![「Export template (テンプレートをエクスポート)」 ボタン](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/export-icon.png)​) ​**Export (エクスポート)**
    
    テンプレートを選択した後で ​**\[Export (エクスポート)\]**​ をクリックすると、次のウィンドウが開きます。
    
    ![「Export template (テンプレートをエクスポート)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/export-user-template.png)
    
    このウィンドウでは、名前を変更できるほか、エクスポートしたテンプレートを保存するための対象フォルダーに移動できます。

## [](#テンプレートの例)テンプレートの例

次のテンプレートは、マウスアクティビティを含む通常のトランザクション用の標準的なテンプレートです。

![マウスアクティビティを含むトランザクションが表示されているテンプレート](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/template-transaction-mouse.png)

このテンプレートの便利なバリエーションとしてキーストロークを使用できます。

![マウスアクティビティとキーストロークを含むトランザクションが表示されているテンプレート](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/template-transaction-keystrokes.png)

## [](#関連情報)関連情報

- [ワークベンチ要素の詳細](https://docs.mulesoft.com/jp/rpa-builder/6.2/workbench-elements-in-detail)
- [ワークベンチツールバーの概要](https://docs.mulesoft.com/jp/rpa-builder/6.2/workbench-toolbar-overview)