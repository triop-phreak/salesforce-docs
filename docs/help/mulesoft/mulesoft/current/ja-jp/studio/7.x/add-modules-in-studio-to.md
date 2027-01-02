---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 61e13ce6c01bc2740a845c3694a833959dc5a0ac4e01ca2413913379328804a0
title: プロジェクトへのモジュールの追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/add-modules-in-studio-to.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/add-modules-in-studio-to
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c9f367ce8fa57d00696217bb8636a88d7dbc977175f9a67a1c301284e786b247
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# プロジェクトへのモジュールの追加

\[Mule Palette (Mule パレット)\] を使用して、モジュールとコネクタを Mule プロジェクトに追加できます。

Mule アプリケーションプロジェクトを編集する場合、次の手順を実行します。

1. \[Mule Palette (Mule パレット)\] に移動して、\[Search in Exchange…​ (Exchange 内を検索…​)\] オプションをクリックします。
    
    デフォルトでは、このリストには、使用可能な公開モジュールが表示されます。Studio で Anypoint Platform ログイン情報を設定している場合、組織の非公開モジュールも表示されます。  
    Studio でログイン情報を設定していない場合、\[Add Account (アカウントを追加)\] をクリックして、組織のモジュールにアクセスできます。
2. 左の \[Available Modules (使用可能なモジュール)\] リストから、\[Add > (追加 >)\] をクリックして、目的のモジュールを選択します。
3. \[Finish (完了)\] をクリックします。

選択したモジュールが \[Mule Palette (Mule パレット)\] に含まれます。

また、\[Add Modules (モジュールを追加)\] オプションを選択し、注目のリストから目的のモジュールをドラッグアンドドロップすることもできます。

モジュールは Mule プロジェクトの連動関係です。Studio でモジュールを Mule プロジェクトに追加しても、Studio ワークスペースの他のプロジェクトはそのモジュールを使用できません。  

Mule ドメインプロジェクトを編集する場合、次の手順を実行します。

1. Mule ドメイン設定エディターから \[Global Elements (グローバル要素)\] タブに移動し、\[Manage Modules (モジュールを管理)\] をクリックします。
2. \[Add Module (モジュールを追加)\] をクリックします。
    
    デフォルトでは、このリストには、使用可能な公開モジュールが表示されます。Studio で Anypoint Platform ログイン情報を設定している場合、組織の非公開モジュールも表示されます。  
    Studio でログイン情報を設定していない場合、\[Add Account (アカウントを追加)\] をクリックして、組織のモジュールにアクセスできます。
3. 左の \[Available Modules (使用可能なモジュール)\] リストから、\[Add > (追加 >)\] をクリックして、目的のモジュールを選択します。
4. \[Finish (完了)\] をクリックします。

選択したモジュールが Mule ドメインに含まれ、Mule アプリケーションの \[Mule Palette (Mule パレット)\] に表示されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Mule ドメインにより継承されたモジュールは、そのようなものとして [Mule Palette (Mule パレット)] ビューに表示されます。<br>ドメインモジュールを Mule アプリケーションのパレットから編集または削除することはできません。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [プロジェクトへのカスタムモジュールの追加](https://docs.mulesoft.com/jp/studio/7.x/add-custom-modules-in-studio-to)
- [Anypoint Platform ログイン情報の設定](https://docs.mulesoft.com/jp/studio/7.x/set-credentials-in-studio-to)