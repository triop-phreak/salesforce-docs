---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 27b25f8c90dc636ab07c62c41b43a654a529f931d53ee2f5888b181c6a9d5061
title: Mule のプロファイリング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.8/profiling-mule.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.8/profiling-mule
source_site: docs.mulesoft.com
content_type: documentation
content_hash: eb8670e9905e07ceb21bcff9b346b98449f7ae5d686cdbddd32ff437f75af55f
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.8"
latest: false
---
# Mule のプロファイリング

Mule Runtime Engine (Mule) をプロファイリングすると、カスタム Mule 拡張機能でのメモリリークを識別しやすくなる可能性があります。

Mule をプロファイリングするには、Java プロファイラーを Mule インスタンスに読み込む必要があります。  
複数の Java プロファイラーオプションを使用できますが、MuleSoft では、JVM のパフォーマンスを分析するためによく使用されている Java プロファイルである [YourKit](https://www.yourkit.com/)​ を使用することをお勧めします。 YourKit を使用していない場合、各プロファイルのドキュメントを参照して、Mule-Java プロセスの接続方法をご確認ください。

Mule インスタンスをプロファイリングする方法は 2 つあります。

## [](#yourkit-エージェントを参照するように-mule-を設定する)YourKit エージェントを参照するように Mule を設定する

この方法では、YourKit プロファイラーをダウンロードして ​`wrapper.conf`​ ファイルで設定し、Mule インスタンスを再起動します。プロセスを完了するには、YourKit UI をローカルまたはリモートの Mule インスタンスに接続します。  
YourKit ドキュメントを参照してオペレーティングシステムに基づいてエージェントを適切に起動する方法の詳細を確認し、起動パラメーターの完全なリストを確認してください。

独自の YourKit プロファイラーエージェントを使用するには、次の操作を実行する必要があります。

1. YourKit ビルドを Mule インスタンスに [ダウンロード](https://www.yourkit.com/java/profiler/download/)​します。以前のプロファイラーダウンロードリリースページから古いビルドバージョンをダウンロードすることができます。
2. YourKit パッケージコンテンツを展開し、​`/bin/`​ フォルダー内でエージェントを見つけます。
3. 次の行を ​`$MULE_HOME/conf`​ パスにある ​`wrapper.conf`​ ファイルに追加して、YourKit エージェントが Mule インスタンスとやりとりできるようにします。

wrapper.java.additional.<n>=-agentpath:<absolute-path-to-the-agent>=delay=10000

次の項目の値は次のとおりです。

- `<absolute-path-to-the-agent>`​ 値は、マシンの設定およびオペレーティングシステムに応じて異なります。
- `<n>`​ Java サービスラッパーのこのコンポーネントは ​`wrapper.conf`​ ファイルの残りの ​`wrapper.java.additional`​ コンポーネントと連続している必要があります。
- `<port>`​ は省略可能なポート仕様です。デフォルトでは、YourKit エージェントによってインターネットに接続しているポートがスキャンされます。

たとえば、Linux 用の ​`yjp-2013-build-13062`​ をダウンロードしたとすると、​`wrapper.conf`​ で追加するエントリは次のようになります。

wrapper.java.additional.<n>=-agentpath:/yjp-2013-build-13062/bin/linux-x86-64/libyjpagent.so=delay=10000,port=<port>

1. Mule を再起動します。
2. Mule が再起動したら、ローカルまたはリモートの Mule インスタンスに接続するように YourKit プロファイラー UI を設定します。

### [](#yourkit-ui-をローカル-mule-インスタンスに接続する)YourKit UI をローカル Mule インスタンスに接続する

1. ローカルマシンで YourKit を起動します。
2. \[Monitor Local Applications (ローカルアプリケーションを監視)\] で ​`MuleContainerBootstrap`​ プロセスをダブルクリックします。
    
    ![アプリケーションが PID とプロファイラー状況と共にリストされているテーブル](/mulesoft/current/ja-jp/mule-runtime/4.8/_images/profiling-mule-286a5.png)
3. YourKit が Mule インスタンスに接続されていることを確認します。
    
    ![メソッドのパフォーマンスが表示されている YourKit Java プロファイラーの詳細な CPU プロファイリングインターフェース](/mulesoft/current/ja-jp/mule-runtime/4.8/_images/yourkit-hooked-up.png)

### [](#yourkit-ui-をリモート-mule-インスタンスに接続する)YourKit UI をリモート Mule インスタンスに接続する

1. ローカルマシンで YourKit を起動します。
2. \[Monitor Remote Applications (リモートアプリケーションを監視)\] で ​**\[Connect to remote application (リモートアプリケーションに接続)\]**​ をクリックします。
    
    ![最新の接続の詳細を使用してリモートアプリケーションに接続するオプション](/mulesoft/current/ja-jp/mule-runtime/4.8/_images/monitor-remote-apps.png)
3. サーバーのユーザー名とパスワードをセットアップします。
4. SSH 認証を設定します:
    
    ![YourKit の SSH 認証ダイアログ](/mulesoft/current/ja-jp/mule-runtime/4.8/_images/yourkit-auth.png)
5. **\[OK\]**​ をクリックします。
6. 使用可能なアプリケーションをスキャンした後で、YourKit は Mule インスタンスに接続されます。
    
    ![メソッドのパフォーマンスが表示されている YourKit Java プロファイラーの詳細な CPU プロファイリングインターフェース](/mulesoft/current/ja-jp/mule-runtime/4.8/_images/yourkit-hooked-up.png)

## [](#アタッチモードでのプロファイラーエージェントの実行)アタッチモードでのプロファイラーエージェントの実行

この方法では、YourKit プロファイラーをダウンロードしてアタッチモードで実行されるようにそのエージェントを設定します。プロセスを完了するには、プロファイラーを実行します。アタッチモードで実行すると、実行中の Mule インスタンスを再起動せずにプロファイリングできます。

このタスクのステップは、環境に応じて異なります。ここで紹介している例が当てはまらない場合、YourKit ドキュメントを参照してください。

1. プロファイラーを Mule インスタンスに [ダウンロード](https://www.yourkit.com/java/profiler/download/)​します。
2. プロファイラーのパッケージを展開します。
3. `jps`​ を実行して Mule の PID を判断します。
    
    ```console
    jps
    ```
4. `MuleContainerBootstrap`​ の PID を取得します。
    
    2838 MuleContainerBootstrap
    21311 Jps
5. YourKit パッケージ内で、​`bin`​ ディレクトリを開きます。
    
    ```console
    cd yjp-2015-build-15086/bin
    ```
6. `MuleContainerBootstrap`​ の PID を含む ​`-attach`​ フラグを含めて、​`yph.sh`​ を実行します。
    
    ```console
    ./yph.sh -attach 2838
    ```
7. エージェントがアタッチされていることを確認します。
    
    ```console
    Attaching to process 2838 using default options
    The profiler agent has attached. Waiting while it initializes...
    The agent is loaded and is listening on port 10001.
    You can connect to it from the profiler UI.
    ```

## [](#関連情報)関連情報

[YourKit](https://www.yourkit.com/)