---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3d872b8e018c26ce6f8d9d86450f992555cf91c82ef9fe2b8ecba85f34be06b2
title: Mule のダウンロード、インストール、アップグレード
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.3/runtime-installation-task.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.3/runtime-installation-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fde4ddc217be38380d0cadc9446dc4aa7427b3b44c0e4fe54c8ef6cf16931404
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
# Mule のダウンロード、インストール、アップグレード

Mule をダウンロードしてインストールする前に、サポートされている JDK がインストールされていることを確認してください。 この例では、Mule 4.3 に推奨の AdoptOpenJDK 8 を使用しています。

```console
$ java -version
openjdk version "1.8.0_212"
OpenJDK Runtime Environment (AdoptOpenJDK)(build 1.8.0_212-b03)
OpenJDK 64-Bit Server VM (AdoptOpenJDK)(build 25.212-b03, mixed mode)
```

## [](#mule-のダウンロード)Mule のダウンロード

1. Mule 4 のバイナリファイルを次のリンクからダウンロードして展開します。
    
    [https://www.mulesoft.com/lp/dl/mule-esb-enterprise](https://www.mulesoft.com/lp/dl/mule-esb-enterprise)
2. 環境変数の ​`MULE_HOME`​ を、ファイルを展開したフォルダー内の ​`mule`​ ディレクトリに設定します。
    
    バージョン 4.3.0 を ​`Downloads`​ ディレクトリに展開した場合の例を示します。
    
    - Windows 環境:
        
        ```console
        $ env:MULE_HOME="C:\Downloads\mule-enterprise-standalone-4.3.0"
        ```
    - Linux/Unix 環境:
        
        ```console
        $ export MULE_HOME=~/Downloads/mule-enterprise-standalone-4.3.0
        ```

`MULE_HOME`​ 設定を永続化するための手順はオペレーティングシステムによって異なります。

## [](#mule-の実行)Mule の実行

次のコマンドを実行することで、お使いの環境で Mule がエラーなく動作するかどうかを確認できます。

- Windows 環境:
    
    ```powershell
    %MULE_HOME%\bin\mule.bat
    ```
- Linux/Unix 環境:
    
    ```console
    $ $MULE_HOME/bin/mule
    ```

これらのコマンドは、Mule をフォアグラウンドで実行し、起動スクリプトによってターミナルの標準出力に情報が表示されます。Mule の動作中は、他のコマンドを実行することはできません。

Mule を停止するには、スクリプトが動作しているターミナルで ​`CTRL-C`​ を押します。

## [](#mule-バージョンの更新アップグレード移行)Mule バージョンの更新、アップグレード、移行

MuleSoft では Mule の新しいメジャーリリース、マイナーリリース、パッチリリースバージョンだけでなく、Mule のパッチリリースへの月 1 回の更新がリリースされます。この更新には、最新のバグ修正とセキュリティの機能強化が含まれています。

- Mule のパッチバージョンを更新するには、​[「Update Patches to Mule Runtime Engine (Mule Runtime Engine のパッチの更新)」](https://docs.mulesoft.com/jp/release-notes/mule-runtime/patching-mule-versions)​を参照してください。
- Mule 4 の新しいバージョンにアップグレードするには、​[「Upgrading Mule Runtime Engine (Versions 4.x to 4.n) (Mule Runtime Engine のアップグレード (バージョン 4.x から 4.n))」](https://docs.mulesoft.com/jp/release-notes/mule-runtime/updating-mule-4-versions)​を参照してください。
- Mule 3 の新しいバージョンにアップグレードするには、​[「Upgrading Mule Runtime Engine (Versions 3.x to 3.n) (Mule Runtime Engine のアップグレード (バージョン 3.x から 3.n))」](https://docs.mulesoft.com/jp/release-notes/mule-runtime/updating-mule-versions)​を参照してください。
- Mule 3 から Mule 4 に移行するには、​[「Mule 4 への移行」](https://docs.mulesoft.com/jp/mule-runtime/4.3/migration-intro)​を参照してください。

## [](#関連情報)関連情報

- [Mule の開始と停止](https://docs.mulesoft.com/jp/mule-runtime/4.3/starting-and-stopping-mule-esb)
- [Anypoint Studio 7.0 のインストール](https://docs.mulesoft.com/studio/to-download-and-install-studio)
- [Mule 4 の新機能](https://docs.mulesoft.com/jp/mule-runtime/4.3/mule-runtime-updates)