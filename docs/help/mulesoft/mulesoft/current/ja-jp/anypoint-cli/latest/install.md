---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ab147bb3cc9e9d228c6f47ff704ede142324e998cb453c0cf1a052a124148ad3
title: Anypoint CLI 4.x のインストール
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-cli/latest/install.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-cli/latest/install
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c955fd495daaf5817915c18a7a0fb033c01c78c35c379bb93042db2a653ed22f
description: MuleSoft Documentation Site
products:
  - Anypoint CLI
release: 4.x
latest: true
---
# Anypoint CLI 4.x のインストール

コマンドを実行する前に、npm から Anypoint CLI をインストールする必要があります。次のガイドラインに従ってインストールします。

1. [前提条件のソフトウェアをインストールします。](#prereqs)​これは Anypoint CLI のインストールに進む前に行います。
2. [Anypoint CLI 4.x パッケージをインストールします。](#installation)​このパッケージには、すべてのデフォルトのプラグインが含まれます。
3. [デフォルト以外のプラグインまたはデフォルトのプラグインの新しいバージョンをインストールします。](#install-plugins)​これは、Anypoint CLI 4.x のインストール後に必要に応じて行います。
4. [インストールを確認します](#verify-installation)​。
5. 必要に応じて、使用しない​[プラグインをアンインストール](#uninstall-plugin)​するか、使用されなくなったシステムから ​[Anypoint CLI をアンインストールします](#uninstall-anypoint-cli)​。

## [](#prereqs)始める前に

Anypoint CLI は Node.js で構築され、Node JavaScript プラットフォームのパッケージマネージャーである npm を使用してインストールされます。

必要なバージョンは次のとおりです。

- Node.js バージョン 16.0.0 ～ 18.14.0
- npm バージョン 7 以降

前提となるソフトウェアをインストールするには、次の操作を実行します。

- Node.js and npm をダウンロードしてインストールする。
    
    [NodeJS のダウンロードページ](https://nodejs.org/en/download/)​を参照してください。

システムの設定によっては、npm コマンドを正常に実行するには、管理者ログイン情報を使用したログインが必要な場合があります。

## [](#installation)コアパッケージとデフォルトのプラグインをインストールする

次のコマンドを実行して、Anypoint CLI コアパッケージとすべてのデフォルトのプラグインをインストールします。​[「プラグインのリスト」](#Plugin-list)​を参照してください。

```text
npm install -g anypoint-cli-v4
```

## [](#install-plugins)プラグインを個別にインストールする

Anypoint CLI 4.x コアパッケージをインストールしたら、デフォルト以外のプラグインまたはデフォルトのプラグインの新しいバージョンを次のようにインストールできます。

```text
anypoint-cli-v4 plugins:install <plugin-name>
```

たとえば、アカウントプラグインをインストールするには、次のコマンドを使用します。

```text
anypoint-cli-v4 plugins:install anypoint-cli-account-plugin
```

### [](#plugin-list)プラグインのリスト

Anypoint CLI を使用して次のプラグインをインストールできます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 35%;">
<col style="width: 65%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プラグイン</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>anypoint-cli-account-plugin</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アカウントコマンドのトピック</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>anypoint-cli-api-mgr-plugin</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Manager コマンドのトピック</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>anypoint-cli-cloudhub-plugin</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub コマンドのトピック</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>anypoint-cli-designcenter-plugin</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Design Center コマンドのトピック</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>anypoint-cli-exchange-plugin</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Exchange コマンドのトピック</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>anypoint-cli-governance-plugin</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API Governance コマンドのトピック</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>anypoint-cli-runtime-mgr-plugin</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Manager コマンドのトピック</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>anypoint-cli-datagraph-plugin</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint DataGraph コマンドのトピック</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#verify-installation)インストールの確認

Anypoint CLI をインストールしたら、コマンドを使用して次のようにインストールを確認できます。

- [コアパッケージバージョンを表示する](#view-core-version)
- [インストールされたプラグインのリストを表示する](#view-plugin-list)
- [すべてのバージョン情報を表示する](#view-all-version-info)

### [](#view-core-version)コアパッケージバージョンを表示する

コアパッケージのバージョンを表示するには、次のコマンドを実行します。

```text
anypoint-cli-v4 --version
```

出力には、インストールされているコアパッケージのバージョンが次のように表示されます。

anypoint-cli-v4/1.x.x <OS-version> node-v16.x.x

### [](#view-plugin-list)インストールされたプラグインのリストを表示する

プラグインのインストールを確認し、インストールされたすべてのプラグインのリストを表示するには、次のコマンドを使用します。

```text
anypoint-cli-v4
```

出力の ​`TOPICS`​ セクションに、インストールされたプラグインが表示されます。次の例は、アカウントプラグインのみがインストールされていることを示しています。

VERSION
  anypoint-cli-v4/x.x.x linux-x64 node-v14.17.6

USAGE
  $ anypoint-cli-v4 \[COMMAND\]

TOPICS
  account  Show details of a business group. If "name" is omitted, defaults to the current session's business group
  plugins  list installed plugins

COMMANDS
  conf     manage configuration
  help     display help for anypoint-cli
  plugins  list installed plugins

### [](#view-all-version-info)すべてのバージョン情報を表示する

インストールされたプラグインのリストと完全なバージョン情報を表示するには、次のコマンドを使用します。

```text
anypoint-cli-v4 plugins --core
```

出力には、バージョン情報が表示されます。

$ anypoint-cli-v4 plugins --core
@oclif/plugin-help 5.1.15 (core)
@oclif/plugin-not-found 2.3.4 (core)
@oclif/plugin-plugins 2.1.2 (core)
@oclif/plugin-version 1.1.3 (core)
anypoint-cli-account-plugin 1.0.0 (core)
anypoint-cli-api-mgr-plugin 1.0.0 (core)
anypoint-cli-cloudhub-plugin 1.0.0 (core)
anypoint-cli-command 1.0.1 (core)
anypoint-cli-designcenter-plugin 1.0.2 (core)
anypoint-cli-exchange-plugin 1.0.0 (core)
└─conf-cli 0.1.9 (core)
anypoint-cli-runtime-mgr-plugin 1.0.0 (core)
anypoint-cli-v4 1.0.2 (core)

## [](#uninstall-plugin)プラグインをアンインストールする

たとえば、定期的に使用するものだけに数を減らしたい場合は、プラグインをアンインストールします。

プラグインをアンインストールするには、次のコマンドを実行します。

```text
anypoint-cli-v4 plugins:uninstall anypoint-cli-<plugin-name>-plugin
```

たとえば、次のコマンドはアカウントプラグインをアンインストールします。

```text
anypoint-cli-v4 plugins:uninstall anypoint-cli-account-plugin
```

[「プラグインのリスト」](#Plugin-list)​を参照してください。

## [](#uninstall-anypoint-cli)Anypoint CLI をアンインストールする

Anypoint CLI が使用されなくなったシステムから、Anypoint CLI をアンインストールすることをお勧めします。

Anypoint CLI をアンインストールするには、次のコマンドを実行します。

```text
npm uninstall -g anypoint-cli-v4
```