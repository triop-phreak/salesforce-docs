---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d2ad7487c3b93b1acdc3af781a3df63f1125b2e1a6a4d4c9727ce11033242981
title: Exchange からのコネクタのインポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/int-configure-components-import-connector-exchange.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/int-configure-components-import-connector-exchange
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 501703981f305f3d02bc41c4f546a7df1b1c54a46023156680f71e52ae16f70d
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# Exchange からのコネクタのインポート

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Anypoint Connector では、システムからのデータの取得、データの変更、システムへのデータの送信を行うための操作が提供されます。 Anypoint Code Builder で提供される​[組み込みコネクタ](https://docs.mulesoft.com/jp/anypoint-code-builder/acb-reference#builtin-connectors)​に加えて、ユーザーは Anypoint Exchange から他の多くのコネクタをダウンロードできます。

- [キャンバスからコネクタをインポートする](#import-canvas)
- [コマンドを使用してコネクタをインポートする](#import-command)

## [](#import-canvas)キャンバスからコネクタをインポートする

Exchange からコネクタをインポートして設定に追加する手順は、次のとおりです。

1. {open-config-xml} (​`my-project-name.xml`​ など)。
2. アクティビティバーの ​![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-tree-view.png)​ (​**\[Show Mule graphical mode (Mule グラフィックモードを表示)\]**​) をクリックして UI キャンバスを開きます (自動的に開いていない場合)。
3. キャンバスから他のコンポーネントを追加した方法と同じ方法でコネクタを追加します。
    
    1. キャンバスで ​![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-plus.png)​ (​**\[Add component (コンポーネントを追加)\]**​) アイコンをクリックします。
    2. **\[Add Component (コンポーネントを追加)\]**​ パネルで ​**\[Connectors (コネクタ)\]**​ をクリックします。
    3. コネクタ名をクリックし、追加する操作 (​**Publish**​ など) をクリックします。
        
        ![Anypoint MQ Connector での \[Add Publish\] 操作](_images/int-add-connector-operation.png)
    4. コネクタをローカルで使用できない場合、​![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-search-exchange.png)​ (​**\[Search in Exchange (Exchange 内を検索)\]**​) 切り替えをクリックします。
        
        ![\[Search in Exchange (Exchange 内を検索)\] 切り替え](_images/int-connector-search-exchange.png)
        
        <table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>Search locally (ローカルで検索)</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>Search in Exchange (Exchange 内を検索)</td></tr></tbody></table>
    5. プロジェクトに追加するコネクタを選択します。\[Project Properties (プロジェクトプロパティ)\] で設定された Mule Runtime および Java バージョンと互換性のあるコネクタバージョンから選択できます。
        
        ![プロジェクトに有効なバージョンの Exchange コネクタ](/mulesoft/current/ja-jp/anypoint-code-builder/_images/int-add-component-connector-version.png)
    6. **\[Add Component (コンポーネントを追加)\]**​ パネルから操作を選択します。

## [](#import-command)コマンドを使用してコネクタをインポートする

後でプロジェクトで使用するコネクタを Exchange からインポートする手順は、次のとおりです。

1. {open-config-xml} (​`my-project-name.xml`​ など)。
2. キャンバスが自動的に開かない場合は、アクティビティバーの​![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-tree-view.png)​ (​**Show Mule graphical mode (Mule グラフィカルモードを表示)**​) をクリックしてキャンバスを開きます。
3. コマンドパレットを開きます。
    
    手順を表示
    
    - キーボードショートカットを使用する。
        
        - Mac: Cmd+Shift+p
        - Windows: Ctrl+Shift+p
    - デスクトップ IDE で、​**\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
    - クラウド IDE で、​![](anypoint-code-builder::icon-menu.png)​ (メニュー) アイコンをクリックし、​**\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
4. 次のコマンドを選択します。
    
    ```command
    MuleSoft: Import Asset from Exchange
    ```
5. **\[Connector\]**​ を選択します。
6. インポートするコネクタ名 (「MQ」など) を検索します。次に例を示します。
    
    !["Exchange から Anypoint MQ Connector をインポート](/mulesoft/current/ja-jp/anypoint-code-builder/_images/int-import-connect-exchange.png)
7. コネクタを選択します。
8. プロンプトで、インポートするコネクタのバージョン (​`v4.0.3`​ など) を選択します。
    
    Anypoint Code Builder によりコネクタがインポートされ、コンポーネントリストで使用可能になります。

Exchange で利用できるコネクタについての詳細は、[Connectors](https://docs.mulesoft.com/connectors/)を参照してください。 Exchange についての詳細は、 [Exchange (US)](https://anypoint.mulesoft.com/exchange/)​ または [Exchange (EU)](https://eu1.anypoint.mulesoft.com/exchange/)​ と[Anypoint Exchange の概要](https://docs.mulesoft.com/jp/exchange/)を参照してください。