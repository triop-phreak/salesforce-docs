---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e1c383dd1a549cc6ed2ebaec49a5d37adbaae7a92d0f1c076c806cec66ec9861
title: DevKit 移行ツール
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-sdk/1.1/dmt.md
canonical_url: https://docs.mulesoft.com/jp/mule-sdk/1.1/dmt
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7fd5cb2c3098d503ac6dbb5d45a5a5e705bde38c4dee3be78252d732e2817508
description: MuleSoft Documentation Site
products:
  - Mule SDK
release: "1.1"
latest: false
---
# DevKit 移行ツール

DevKit 移行ツール (DMT) は、Mule 3.x で動作する DevKit で作成されたコネクタから、Mule 4 SDK と互換性のあるプロジェクトへの移行を支援します。

Anypoint Connector DevKit は、Mule 4 とは互換性がありません。Mule 3 用の独自の DevKit プロジェクトを開発した場合、それを Mule 4 アプリケーションで使用するには、新しい SDK に移行する必要があります。

## [](#互換性ルール)互換性ルール

コネクタを移行するときは、互換性ルールに注意してください。

- 移行は最新の DevKit バージョン (3.8.0 以降) でのみ保証される。
- 最新の検証が適用されないコネクタ、または非推奨コンポーネントやアノテーションを使用するコネクタは、移行中に問題が発生した場合に考慮されない。
- 一部の概念は Mule 4 には存在しない。このツールは、サポートされていないコンポーネントの影響を受ける部分は移行しません。また、MuleSoft が SDK に適用するベストプラクティスに従っていないコードを移行する可能性があります。
- DataSense モデルなど、Mule 4 では一部の機能が大きく異なります。

次の機能は移行されません。

- インバウンド/アウトバウンドメッセージプロパティ
- Mule メッセージ/イベントを直接操作する機能
- 変数を変更または照会する機能

移行後、サポートされなくなった機能に対するモジュールのコードまたは動作の変更が必要な可能性があります。

## [](#devkit-connector-の移行)DevKit Connector の移行

DMT はプロジェクトを移行し、自動的に面倒な作業を 実行します。ただし、移行結果を確認して調整する必要があります。

**プロジェクトを適切に機能させるためには、手動の作業が必要です**​。

DMT は次の作業を自動的に実行します。

- 現在のコネクタコードを他の Java ライブラリと同様にラップする、新しい SDK 拡張モデルと互換性のある新しいソースコードを生成する
- コードの責務をテスト済みのコネクタコードに委任する
- 生成されたコード内のインラインコメントでエラーをマークし、エラーを解決するための次の手順が説明されたドキュメントを示す

## [](#dmt-の実行)DMT の実行

DMT を実行するには、コネクタ ​`pom.xml`​ を調整し、コマンドラインからコネクタを作成します。

1. コネクタの ​`pom.xml`​ ファイルを開き、​`parent`​ アーティファクトを検索します。
    
    ```xml
    <parent>
      <groupId>org.mule.tools.devkit</groupId>
      <artifactId>mule-devkit-parent</artifactId>
      <version>3.9.4</version>
    </parent>
    ```
2. `groupId`​、​`artifactId`​、​`version`​ の値を変更します。
    
    ```xml
    <parent>
      <groupId>org.mule.tools.dmt</groupId>
      <artifactId>mule-dmt</artifactId>
      <version>1.0.0</version>
    </parent>
    ```
3. `parent`​ が変更されたため、IDE またはコマンドラインからコネクタを作成します。
    
    mvn clean package
    
    テストクラスは SDK を使用してコンパイルされないため、実行、移行、コピーは行われません。移行した プロジェクトでテストクラスを保持する場合は、プロパティ ​`-DexcludeTests=false`​ を使用してコネクタを作成します。
    
    mvn clean package -DexcludeTests=false

プロセスが完了したら、​`Build Success`​ メッセージが表示されます。 生成された拡張プロジェクトは、​`_{rootdir}/target/generated-sources/extension_`​ フォルダー内に置かれます。

![フォルダー構造](/mulesoft/current/ja-jp/mule-sdk/1.1/_images/dmt.png)

## [](#サポートされているコンポーネント)サポートされているコンポーネント

DevKit Connector の次の要素は、新しい拡張表現に移植されています。

- プロセッサー
    
    すべてのプロセッサーは、すべて同じクラス内の操作に移行されます。 プロセッサーのパラメーターは、操作パラメーターに反映される必要があり、 セットアップする必要がある古いコネクタに存在する設定または挿入された 項目としての要素もパラメーターとして渡される必要があります。
    
    拡張操作についての詳細は、​[「SDK 操作ドキュメントリファレンス」](https://docs.mulesoft.com/jp/mule-sdk/1.1/operations)​を参照してください。
- ソース
    
    ポーリングソースとトリガーによるソースの両方が新しいソースクラスに移行されます。
    
    デフォルトでは、ソースのコードはコンパイルおよび実行されますが、生成されたソースクラスにコメントが追加されるため、最近移行したコネクタの操作性を改善できます。
    
    拡張ソースについての詳細は、​[「SDK ソースドキュメントリファレンス」](https://docs.mulesoft.com/jp/mule-sdk/1.1/sources)​を参照してください。
- 接続戦略
    
    @Configuration と @ConnectionManagement の両方の戦略が移行されます。
    
    接続についての詳細は、​[「SDK での接続」](https://docs.mulesoft.com/jp/mule-sdk/1.1/connections)​を参照してください。
- 設定
    
    @Configuration 戦略は CachedConnectionProvider に移行されます。これは、その接続が停止されるまで、すべての操作に対して 1 つの接続インスタンスを提供します。
- 接続管理
    
    @ConnectionManagement 戦略は PoolingConnectionProvider に移行されるため、生成された 接続はプールされます。接続のキャッシュは維持されるため、将来の要求で必要になったときに再利用できます。
    
    @ConnectionManagement 接続メソッドが「Single Instance」としてマークされている場合、@Configuration 戦略が移行されるときに、それが CachedConnectionProvider に移行されます。

次の要素もサポートされています。

- [ページ設定された操作](https://docs.mulesoft.com/jp/mule-sdk/1.1/object-streaming)
- [メタデータ](https://docs.mulesoft.com/jp/mule-sdk/1.1/metadata)​ (メタデータオブジェクトは移行されません。MetadataTypes への手動移行が必要です)
- [OAuth 接続戦略](https://docs.mulesoft.com/jp/mule-sdk/1.1/connections)
- [表示アノテーション](https://docs.mulesoft.com/jp/mule-sdk/1.1/parameter-layout)
- [OnException ハンドラー](https://docs.mulesoft.com/jp/mule-sdk/1.1/errors)