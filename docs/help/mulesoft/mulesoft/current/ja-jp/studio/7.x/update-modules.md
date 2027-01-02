---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ca9cbd39622c29e503e5988aec57d0042f1b862c1c82c198d33dc59b91e61729
title: モジュールの更新
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/update-modules.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/update-modules
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8587924c49c35f917dd9b01f169f5555ba46372467e07cf05054d6e92417dce7
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# モジュールの更新

Studio が起動するたびに、開いているプロジェクトに更新されたモジュールがないかどうかが確認されます。モジュールの最新のマイナーバージョンに更新するか、使用可能な最新バージョンに直接アップグレードするように選択できます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">モジュールのメジャーバージョンにアップグレードすると、プロジェクトで互換性の問題が発生する可能性があります。メジャーバージョンにアップグレードする前にモジュールのリリースノートを確認してください。</td></tr></tbody></table>

モジュールの更新があるかどうかを手動で確認する手順は、次のとおりです。

1. Anypoint Platform にログインしていることを確認します。
2. 上部のメニューバーで ​**\[Manage Mule Modules (Mule モジュールを管理)\]**​ (​![2%](/mulesoft/current/ja-jp/studio/7.x/_images/manage-mule-modules-icon.png)​) ボタンを選択します。
    
    ![manage mule modules location](/mulesoft/current/ja-jp/studio/7.x/_images/manage-mule-modules-location.png)

<table><tbody><tr><td class="icon"><i class="fa icon-caution" title="Caution"></i></td><td class="content">この機能では、親の pom ファイルから継承されたモジュールはサポートされません。</td></tr></tbody></table>

プロジェクト内のすべての連動関係を管理することもできます。

1. 一番上のメニューバーで ​**\[Manage dependencies (連動関係の管理)\]**​ アイコン ​![20](/mulesoft/current/ja-jp/studio/7.x/_images/manage-dependencies.png)​ を選択します。
2. **\[Mule Project (Mule プロジェクト)\]**​ で ​**\[Modules (モジュール)\]**​ を選択します。
    
    ![manage modules](/mulesoft/current/ja-jp/studio/7.x/_images/manage-modules.png)
    
    Studio がこのウィザードを初めて読み込んだときには、モジュールの新しいバージョンがないか自動的に確認します。
3. 更新するプロジェクトを選択し、​**\[Update version (バージョンを更新)\]**​ をクリックします。
    
    ![update module version](/mulesoft/current/ja-jp/studio/7.x/_images/update-module-version.png)
    
    また、​**\[Update all dependencies to latest (すべての連動関係を最新に更新する)\]**​ を選択すると、すべての連動関係をそれぞれの最新バージョンに更新できます。
    
    ![update all modules](/mulesoft/current/ja-jp/studio/7.x/_images/update-all-modules.png)
4. **\[Apply and close (適用して閉じる)\]**​ を選択します。

Studio は、選択された連動関係を更新します。

このプロセスは、Studio を使用して連動関係を管理する場合のみ、機能します。Maven プロパティを使用してモジュールのバージョンを指定する場合は、次のようになります。

```XML
<properties>
  <http_connector_version>1.5.23</http_connector_version>
</properties>

<dependency>
    <groupId>org.mule.connectors</groupId>
    <artifactId>mule-http-connector</artifactId>
    <version>${http_connector_version}</version>
    <classifier>mule-plugin</classifier>
</dependency>
```

カスタム Maven コードを使用可能な最新バージョンに更新するには、開発チームに連絡してください。