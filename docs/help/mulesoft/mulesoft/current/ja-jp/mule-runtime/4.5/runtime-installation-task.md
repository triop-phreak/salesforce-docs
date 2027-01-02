---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fb965d875579b4db9139e9ec7d87b6cb66dbfcd53231c0e0288768b355aa515e
title: Mule のダウンロード、インストール、設定、アップグレード
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.5/runtime-installation-task.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.5/runtime-installation-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 76644199c135837b2cdc383b5bd0197fa4f29d1b56982762e23b12229f692246
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.5"
latest: false
---
# Mule のダウンロード、インストール、設定、アップグレード

Mule をダウンロードしてインストールする前に、サポートされている JDK がインストールされていることを確認してください。 この例では、Mule 4.4 に推奨の [Eclipse Temurin 8](https://adoptium.net/temurin/releases/?version=8)​ を使用しています。

```console
$ java -version
openjdk version "1.8.0_352"
OpenJDK Runtime Environment (Temurin)(build 1.8.0_352-b08)
OpenJDK 64-Bit Server VM (Temurin)(build 25.352-b08, mixed mode)
```

AdoptOpenJDK は Eclipse Foundation に移行され、その名前が Eclipse Adoptium プロジェクトに変更されました。JDK の名前は Temurin に変更されました。

## [](#mule-のダウンロード)Mule のダウンロード

1. Mule 4 のバイナリファイルを次のリンクからダウンロードして展開します。
    
    [https://www.mulesoft.com/lp/dl/mule-esb-enterprise](https://www.mulesoft.com/lp/dl/mule-esb-enterprise)
2. 環境変数の ​`MULE_HOME`​ を、ファイルを展開したフォルダー内の ​`mule`​ ディレクトリに設定します。
    
    バージョン 4.4.0 を ​`Downloads`​ ディレクトリに展開した場合の例を示します。
    
    - Windows 環境:
        
        ```console
        $ env:MULE_HOME="C:\Downloads\mule-enterprise-standalone-4.4.0"
        ```
    - Linux または Unix 環境:
        
        ```console
        $ export MULE_HOME=~/Downloads/mule-enterprise-standalone-4.4.0
        ```

`MULE_HOME`​ 設定を永続化するための手順はオペレーティングシステムによって異なります。

### [](#mule-アプリケーションのテスト)Mule アプリケーションのテスト

Mule をダウンロードしたら、次のコマンドを実行してシステムでエラーなく動作することをテストして確認します。

- Windows 環境:
    
    ```powershell
    %MULE_HOME%\bin\mule.bat
    ```
- Linux または Unix 環境:
    
    ```console
    $ $MULE_HOME/bin/mule
    ```

これらのコマンドは、Mule をフォアグラウンドで実行し、起動スクリプトによってターミナルの標準出力に情報が表示されます。Mule の動作中は、他のコマンドを実行することはできません。

Mule を停止するには、スクリプトが動作しているターミナルで ​`CTRL-C`​ を押します。

## [](#mule-のインストール)Mule のインストール

対応するコマンドを実行して、Mule を Windows サービスか、Linux または Unix デーモンとしてインストールできます。

- Windows 環境:
    
    ```powershell
    $ $MULE_HOME\bin\mule.bat install
    ```
- Linux または Unix 環境:
    
    ```console
    $ $MULE_HOME/bin/mule install
    ```

## [](#wrapper-conf-ファイルのプロパティの設定)wrapper.conf ファイルのプロパティの設定

Mule を Windows サービスとしてインストールしたら、​`wrapper.additional.conf`​ ファイルで新しいプロパティを宣言することで ​`wrapper.conf`​ ファイルに定義されているプロパティを上書きできます。

使用している Mule エディションによって設定手順が異なります。

- Mule Community Edition
    
    1. 新しいプロパティを追加したら、Windows サービスを再インストールまたは再起動します。
    2. プロパティを追加し、そのプロパティを上書きできないようにそのインデックスが ​`wrapper-additional.conf`​ ファイルの最大のインデックスよりも大きいことを確認します。
        
        たとえば、​`wrapper-additional.conf`​ に次のプロパティがあるとします。
        
        `wrapper.java.additional.n=-Dproperty=value`
        
        `n`​ が最大のインデックスである場合、プロパティを ​`wrapper.conf`​ ファイルに追加し、インデックスを次のように増やします。
        
        `wrapper.java.additional.n+1=-DyourProperty=valueOfYourProperty`
- Mule Enterprise Edition
    
    Mule をサービスとしてインストールしたら、次のコマンドライン引数を使用して最大 20 個の追加プロパティを設定します。
    
    `-additionalJavaProperties=numberOfExtraProperties`

## [](#cpu-アフィニティの設定)CPU アフィニティの設定

多くのオペレーティングシステムで、プロセスを 1 つ以上の中央処理装置 (CPU) にバインドしてプロセスが割り当てられた CPU でのみ実行されるようにするメカニズムが提供されています。使用する環境に CPU アフィニティを設定して Mule を非仮想マルチコアサーバーで実行し、サブスクリプションに含まれるコア数に準拠することができます。

### [](#cpu-アフィニティ使用時の考慮事項)CPU アフィニティ使用時の考慮事項

- CPU にはコアのグループがあり、キャッシュを共有してスレッド通信と移行のパフォーマンスを改善しています。こうしたパフォーマンスの問題を回避するには、この機能をセットアップする前にどのコアがこのキャッシュを共有しているかインフラストラクチャチームに確認します。
- CPU アフィニティ設定を妨げる可能性がある既存のリソース割り当てポリシーがないことをインフラストラクチャチームに確認します。
- CPU アフィニティで設定する予定のコア数が MuleSoft サブスクリプションプランに含まれるコア数を超えていないことを確認します。

## [](#mule-サービスまたはデーモンの削除)Mule サービスまたはデーモンの削除

対応するコマンドを実行して、Mule を Windows サービスまたは Unix デーモンとして削除できます。

- Windows 環境:
    
    ```powershell
    $ $MULE_HOME\bin\mule.bat remove
    ```
- Linux または Unix 環境:
    
    ```console
    $ $MULE_HOME/bin/mule remove
    MULE_HOME is set to /Applications/mule-enterprise-standalone-4.3.0
    MULE_BASE is set to /Applications/mule-enterprise-standalone-4.3.0
    Detected Mac OSX:
    Mule Enterprise Edition is not running.
    Removing Mule Enterprise Edition daemon...
    ```

## [](#anypoint-monitoring-のインストール)Anypoint Monitoring のインストール

オンプレミスランタイムインスタンスのクラウド管理対応バージョン用の ​[Anypoint Monitoring をインストール](https://docs.mulesoft.com/jp/monitoring/am-installing)​して、そのサーバー上で動作するアプリケーションを監視できます。

## [](#mule-バージョンの更新アップグレード移行)Mule バージョンの更新、アップグレード、移行

MuleSoft では Mule の新しいメジャーリリース、マイナーリリース、パッチリリースバージョンだけでなく、Mule のパッチリリースへの月 1 回の更新がリリースされます。この更新には、最新のバグ修正とセキュリティの機能強化が含まれています。

- Mule のパッチバージョンを更新するには、​[「Update Patches to Mule Runtime Engine (Mule Runtime Engine のパッチの更新)」](https://docs.mulesoft.com/jp/release-notes/mule-runtime/patching-mule-versions)​を参照してください。
- Mule 4 の新しいバージョンにアップグレードするには、​[「Upgrading Mule Runtime Engine (Versions 4.x to 4.n) (Mule Runtime Engine のアップグレード (バージョン 4.x から 4.n))」](https://docs.mulesoft.com/jp/release-notes/mule-runtime/updating-mule-4-versions)​を参照してください。
- Mule 3 の新しいバージョンにアップグレードするには、​[「Upgrading Mule Runtime Engine (Versions 3.x to 3.n) (Mule Runtime Engine のアップグレード (バージョン 3.x から 3.n))」](https://docs.mulesoft.com/jp/release-notes/mule-runtime/updating-mule-versions)​を参照してください。
- Mule 3 から Mule 4 に移行するには、​[「Mule 4 への移行」](https://docs.mulesoft.com/jp/mule-runtime/4.5/migration-intro)​を参照してください。

## [](#関連情報)関連情報

- [Mule の開始と停止](https://docs.mulesoft.com/jp/mule-runtime/4.5/starting-and-stopping-mule-esb)
- [Mule アプリケーションのデプロイ](https://docs.mulesoft.com/mule-runtime/latest/deploying)
- [Anypoint Studio 7.0 のインストール](https://docs.mulesoft.com/studio/to-download-and-install-studio)
- [Mule 4 の新機能](https://docs.mulesoft.com/jp/mule-runtime/4.5/mule-runtime-updates)