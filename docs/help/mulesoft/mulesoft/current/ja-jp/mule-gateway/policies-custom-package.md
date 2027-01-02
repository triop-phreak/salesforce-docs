---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a83f049121b4b7909d9e7835e312f6894087eff57117e205d0b970c2dae6dda1
title: カスタムポリシーのパッケージ化
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-gateway/policies-custom-package.md
canonical_url: https://docs.mulesoft.com/jp/mule-gateway/policies-custom-package
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e32b716fd7911f1614a470077ec4fb4506979bec7c886198a4c1d5076d8dd7d3
description: MuleSoft Documentation Site
products:
  - Mule ゲートウェイ
latest: true
---
# カスタムポリシーのパッケージ化

Mule Maven プラグインを使用して、カスタムポリシーをデプロイ可能な JAR ファイルにパッケージ化でき、このパッケージを後から API に適用できます。

1. Mule Maven プラグインを pom.xml ファイルに追加していることを確認します。この作業は、カスタムポリシーのアーキタイプによって自動的に行われます。
    
    ```console
    <plugin>
        <groupId>org.mule.tools.maven</groupId>
        <artifactId>mule-maven-plugin</artifactId>
        <version>${mule.maven.plugin.version}</version>
        <extensions>true</extensions>
    </plugin>
    ```
2. プロジェクトのフォルダーのコマンドラインから、パッケージフェーズを実行します。
    
    ```console
    > mvn clean package
    ```

このパッケージャーはアプリケーションをプロジェクトのフォルダー内の対象ディレクトリにパッケージ化し、デプロイ可能な JAR ファイルを作成します。

また、パッケージ化に必要なすべてのファイルが提供されていて、mule-artifact やポリシーの yaml で提供されている情報が有効であることを確認します。

## [](#関連情報)関連情報

- [カスタムポリシーの開発の開始](https://docs.mulesoft.com/jp/mule-gateway/policies-custom-getting-started)
- [Exchange へのカスタムポリシーのアップロード](https://docs.mulesoft.com/jp/mule-gateway/policies-custom-upload-to-exchange)
- [カスタムポリシーの概念の確認](https://docs.mulesoft.com/jp/mule-gateway/policies-custom-mule-4-reference)