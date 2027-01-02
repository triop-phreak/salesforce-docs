---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c31433afffb6cd3ebdd9be3529255003f2f139320c1b4d168acf3f4e2f01e761
title: BAT のインストール
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-functional-monitoring/bat-install-task.md
canonical_url: https://docs.mulesoft.com/jp/api-functional-monitoring/bat-install-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 410cc4c6ac6b1331068e4427ecc98805ad3d56628ae5255aec820f7fabbaacb6
description: MuleSoft Documentation Site
products:
  - API 機能監視
latest: true
---
# BAT のインストール

ブラックボックス自動テスト (BAT) CLI ラッパーは、API テストを実行するためにインストールするコマンドラインラッパーです。

## [](#linux-および-macos-システムの前提条件)Linux および MacOS システムの前提条件

BAT CLI をインストールする前に、AdoptOpenJDK の OpenJDK 8 がシステムにインストールされていることを確認してください。

## [](#windows-10-システムの前提条件)Windows 10 システムの前提条件

1. Windows Subsystem for Linux (WSL) をインストールします。
    
    手順については、​ [https://docs.microsoft.com/en-us/windows/wsl/install-win10](https://docs.microsoft.com/en-us/windows/wsl/install-win10) を参照してください。
2. WSL にインストールした Linux ディストリビューションに Java 8、curl、アプリケーション「unzip」をインストールします。
3. 環境の ​`JAVA_HOME`​ 変数が Java インストールの場所に設定されていることを確認します。
4. `bat`​ 実行可能ファイルを ​`PATH`​ 環境変数に追加します。
    
    1. `~/.bashrc`​ ファイル (​`bash`​ を使用している場合) または ​`~/.zshrc`​ ファイル (​`zsh`​ を使用している場合) を開いて編集します。たとえば、​`vi`​ エディターを使用するには、次のいずれかのコマンドを入力します。
        
        `vi ~/.bashrc`
        
        `vi ~/.zshrc`
    2. 次の行をファイルの末尾に追加して、ファイルを保存します。
        
        `export PATH=$PATH:~/.bat/bat/bin`

## [](#to-install-bat)BAT のインストール

BAT CLI は Linux、MacOS、Windows にインストールできます。

### [](#linux-および-macos-システム)Linux および MacOS システム

1. インストールに使用しているユーザーに、BAT CLI をインストールする予定のディレクトリと ​`/usr/local/bin`​ に対する書き込み権限と実行権限があることを確認してください。
2. BAT CLI をインストールするには、次のコマンドを実行します。
    
    `curl -o- 'https://s3.amazonaws.com/bat-wrapper/install.sh' | bash`
    
    これにより、BAT CLI が ​`$HOME/.bat/bat/bin`​ ディレクトリにインストールされます。インストールスクリプトにより、​`bat`​ ファイルが実際の BAT CLI インストールディレクトリを参照する ​`/usr/local/bin`​ ディレクトリに自動的に追加されます。自動的に追加されない場合、​`$HOME/.bat/bat/bin`​ をシェル環境のパスに手動で追加して BAT CLI を実行するか、​`/usr/local/bin`​ に対する書き込み権限を持つユーザーを使用してインストールを再実行できます。
3. `bat -version`​ コマンドを実行して、BAT CLI がインストールされていることを確認します。

### [](#windows)Windows

1. [ここ](https://repository-master.mulesoft.org/nexus/content/repositories/releases/com/mulesoft/bat/bat-wrapper/1.1.14/bat-wrapper-1.1.14.zip)​をクリックすると、Windows 用の BAT ラッパーの ZIP ファイルが自動的にダウンロードされます。
2. ZIP ファイルを展開して BAT CLI を Windows 環境にインストールします。
3. `bat -version`​ コマンドを実行して、BAT CLI がインストールされていることを確認します。

## [](#次のステップ)次のステップ

これで、テストスイートの作成を開始できます。

## [](#関連情報)関連情報

- [新しいテストスイートの開始](https://docs.mulesoft.com/jp/api-functional-monitoring/bat-start-new-project)
- [BAT コマンドリファレンス](https://docs.mulesoft.com/jp/api-functional-monitoring/bat-command-reference)