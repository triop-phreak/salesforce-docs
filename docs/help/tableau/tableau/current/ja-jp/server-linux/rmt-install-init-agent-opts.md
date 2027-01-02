---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8ce1bdad4053c9438e9e28268d18a356857f37980880e65f058c64069d11124
title: RMT エージェントの初期化スクリプトのオプション
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-install-init-agent-opts.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-install-init-agent-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33a66b25e901ea9d434752c504724e11cb686f8104e3bff3e5cefeecd0afa4af
description: Reference for RMT Agent initialization script options.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# RMT エージェントの初期化スクリプトのオプション

RMT エージェントをインストールしたら、エージェントを初期化する必要があります。既定では、初期化スクリプトを実行する際に含める必要があるフラグは `--accepteula` だけです。その他のオプションを使用すると、環境や企業のセキュリティ要件に基づいてインストールを柔軟にカスタマイズできます。

## RMT エージェントの初期化オプション

\--accepteula

必須。

エンド ユーザー ライセンス契約 (EULA) の条件を読み、同意したことを示します。

\-a <username>

任意の項目です。

初期化スクリプトを実行するユーザーではなく、指定されたユーザー名を適切なグループに追加します。これにより、ユーザーはグループが所有するリソースにアクセスできるようになります。これは、実行ユーザー アカウントと同じではありません。

既定: 初期化スクリプトを実行しているユーザー

\-f

任意の項目です。

警告メッセージやディストリビューションのバージョン チェックを回避します。

\-h | -?

任意の項目です。

スクリプトのヘルプ テキストを表示します。

\-q

任意の項目です。

エラーと警告以外の出力を制止します。

\--debug

任意の項目です。

デバッグを目的として実行される各コマンドを印刷します。広範な出力を生成します。

\--default-group=<value>

**バージョン:**  2023.1.0 で追加されました。

任意の項目です。

Tableau RMT エージェントへのアクセスを許可するグループの名前。指定する場合は、`--unprivileged-user` も指定する必要があります。

\---disable-account-creation

**バージョン:**  2023.1.0 で追加されました。

任意の項目です。

存在しないアカウントやグループは作成されません。指定する場合、`--unprivileged-user` パラメーターに加え、`--default-group` パラメーターと `--rmt-<...>-group` パラメータ―のいずれかまたは両方も指定する必要があります。これらのパラメーターが参照するユーザー ID とグループは、既に存在している必要があります。

\--rmt-authorized-group=<value>

**バージョン:**  2023.1.0 で追加されました。

任意の項目です。

インストール ベースのインストール ディレクトリと `install_dir/prerequisites` フォルダーを所有するグループの名前。指定する場合は、`--unprivileged-user` も指定する必要があります。

既定: "`rmtagentapp`" または `--default-group` の値

\--rmt-config-group=<value>

**バージョン:**  2023.1.0 で追加されました。

任意の項目です。

`install_dir/agent/config` ディレクトリを所有するグループの名前。指定する場合は、`--unprivileged-user` も指定する必要があります。

既定: "`rmtagentconfig`" または `--default-group` の値

\--rmt-logs-group=<value>

**バージョン:**  2023.1.0 で追加されました。

任意の項目です。

`install_dir/agent/logs` ディレクトリを所有するグループの名前。指定する場合は、`--unprivileged-user` も指定する必要があります。

既定: "`rmtagentlogs`" または `--default-group` の値

\--unprivileged-user=<value>

**バージョン:**  2023.1.0 で追加されました。

任意の項目です。

Tableau RMT エージェントの実行に使用される権限のないユーザー アカウントの名前。RMT を初期化した後にアカウントを変更することはできません。

既定: "`tabrmt-agent`"