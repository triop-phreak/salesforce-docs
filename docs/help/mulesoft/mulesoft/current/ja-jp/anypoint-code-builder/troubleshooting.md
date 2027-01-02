---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 25b8e68ccd11fc1b69f6677fbff44716d95adaedb2043f91ff5d9dfeaf8fc2f6
title: トラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 97179835e3c9f592bec41fd0a0c3d60014f65a1d2ad3dd6c8f15291ab31a15ab
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# トラブルシューティング

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Anypoint Code Builder を使用しているときに受け取るエラーおよび警告のトラブルシューティングを行います。

- [機能の非表示または無効化](https://docs.mulesoft.com/jp/anypoint-code-builder/troubleshoot-missing-features)
- [認証エラー](https://docs.mulesoft.com/jp/anypoint-code-builder/troubleshoot-authentication-errors)
- [デプロイメントエラー](https://docs.mulesoft.com/jp/anypoint-code-builder/troubleshoot-deploy-errors)
- [実装エラー](https://docs.mulesoft.com/jp/anypoint-code-builder/troubleshoot-implementation-errors)
- [Mule Runtime の問題とエラー](https://docs.mulesoft.com/jp/anypoint-code-builder/troubleshoot-mule-runtime-errors)
- [プロジェクトの読み込みエラー](https://docs.mulesoft.com/jp/anypoint-code-builder/troubleshoot-loading-errors)
    
    その他の問題と回避策は、Anypoint Code Builder リリースノートの​[「Known Issues (既知の問題)」](https://docs.mulesoft.com/jp/anypoint-code-builder/acb-release-notes#known-issues)​を参照してください。

トラブルシューティングプロセスをサポートするタスクについては、次を参照してください。

- [問題点を確認する](#check-logs)
- [トラブルシューティング情報をエクスポートする](#export-troubleshooting-info)
- [クラウド IDE インスタンスの管理](#manage-cloud)

## [](#check-logs)問題点を確認する

問題の解決方法がわからない場合は、最初のステップとして、問題、コンソール出力、ログを確認します。

**\[Output (出力)\]**​ パネルには、ビルドの詳細とログへのアクセスが表示されます。​**\[Problems (問題)\]**​ タブには、警告とエラーメッセージがリストされます。エラーメッセージとログには、発生した問題と注意点を理解するのに役立つ根本的な問題がリストされます。

- **\[Output (出力)\]**​ パネルからプロジェクトログを表示するには、​[「IDE のプロジェクト UI の比較」](https://docs.mulesoft.com/jp/anypoint-code-builder/start-discover-ui#compare-project-uis-in-the-ide)​を参照してください。
- 問題を表示するには、Cmd+Shift+m (Mac) または Ctrl+Shift+m (Windows) を押して ​**\[Problems (問題)\]**​ タブを開きます。

## [](#export-troubleshooting-info)トラブルシューティング情報をエクスポートする

MuleSoft サポートチームからプロジェクトに関するトラブルシューティング情報を要求された場合、プロジェクトのワークスペースフォルダーおよびログと、環境変数、CPU、オペレーティングシステム、およびシステムプロパティに関する情報が含まれる圧縮ファイルをエクスポートします。

1. コマンドパレットを開きます。
    
    手順を表示
    
    - キーボードショートカットを使用する。
        
        - Mac: Cmd+Shift+p
        - Windows: Ctrl+Shift+p
    - デスクトップ IDE で、​**\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
    - クラウド IDE で、​![](anypoint-code-builder::icon-menu.png)​ (メニュー) アイコンをクリックし、​**\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
2. 次のコマンドを入力します。
    
    ```command
    MuleSoft: Export Troubleshooting Information
    ```
3. コマンドで抽出される情報に関する通知を受け取ったら、​**\[Continue (続行)\]**​ をクリックします。
    
    プロセスが完了したら、IDE に次のメッセージが表示されます。
    
    Collecting information...: Generating compressed file
4. **\[Open folder (フォルダーを開く)\]**​ をクリックして、ファイルを見つけます。
    
    このコマンドによりホームディレクトリにファイルが配置されます。ファイル名にはプレフィックス ​`acb-troubleshooting`​ が付きます (例: `/Users/me/acb-troubleshooting-w9ffppmq.tar.gz`​)。
5. ファイルのコピーをサポートチームに提供します。

## [](#manage-cloud)クラウド IDE インスタンスの管理

クラウド IDE インスタンスを Anypoint Platform の Anypoint Code Builder から直接管理します。

![クラウド IDE 管理ページ](/mulesoft/current/ja-jp/anypoint-code-builder/_images/web-ide-management-central-page.png)

<table>
<tbody><tr>
<td><i class="conum" data-value="1"></i><b>1</b></td>
<td><strong>バージョンおよび IDE の詳細</strong>​:
<div class="paragraph">
<p>Anypoint Code Builder のクラウド IDE インスタンスのバージョンを表示します。​<strong>[View IDE Details (IDE の詳細を表示)]</strong>​ の上にマウスポインターを置くと、クラウド IDE インスタンスに関する一部の内部的な詳細を表示できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>画像</strong>​: クラウド IDE インスタンスの画像の ID。</p>
</li>
<li>
<p><strong>URL</strong>​: クラウド IDE インスタンスに直接アクセスするための URL。<br>
デバッグ時に、ローカルにデプロイされた Mule アプリケーションを ping するには、この URL が必要です。</p>
</li>
<li>
<p><strong>作成日時</strong>​: クラウド IDE インスタンスの作成日時。</p>
</li>
</ul>
</div></td>
</tr>
<tr>
<td><i class="conum" data-value="2"></i><b>2</b></td>
<td><strong>Reboot (再起動)</strong>​: クラウド IDE インスタンスを再起動するためのボタン。</td>
</tr>
<tr>
<td><i class="conum" data-value="3"></i><b>3</b></td>
<td><strong>Delete (削除)</strong>​: クラウド IDE インスタンスを削除するためのボタン。
<div class="admonitionblock warning">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-warning" title="Warning"></i>
</td>
<td class="content">
<div class="paragraph">
<p>削除は永続的であり、元に戻すことはできません。このプロセスにより、IDE インスタンスでホストされているすべてのプロジェクトが削除されます。</p>
</div>
</td>
</tr>
</tbody></table>
</div></td>
</tr>
</tbody></table>

## [](#check-extension-pack)Anypoint Extension Pack のインストールを確認する

Anypoint Code Builder 拡張機能がデスクトップ IDE にインストールされているかどうかを判断するには、IDE の ​**\[Extensions: Marketplace (拡張機能: マーケットプレイス)\]**​ パネルで ​**Anypoint Extension Pack**​ を確認します。

1. アクティビティバーで、\[Extensions (拡張機能)\] アイコンをクリックして ​**\[Extensions: Marketplace (拡張機能: マーケットプレイス)\]**​ パネルを開きます。
    
    このアイコンを見つけるには、[UI の確認](https://docs.mulesoft.com/jp/anypoint-code-builder/start-discover-ui)を参照してください。
2. パネルの検索項目に​_「Anypoint」_​と入力して、インストールされている拡張機能のリストから ​**Anypoint Extension Pack**​ を見つけます。
    
    - 拡張機能パックがインストール​_されていない_​場合、​[「デスクトップ IDE のセットアップ」](https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb#set-up-desktop)​のインストール手順を実行します。
    - 拡張機能パックはインストールされているが、MuleSoft アイコンがアクティビティバーに表示されていない場合は、​[「MuleSoft アイコンがアクティビティバーに表示されていない」](https://docs.mulesoft.com/jp/anypoint-code-builder/troubleshoot-missing-features#missing-mulesoft-icon)​を参照してアイコンを表示します。

## [](#folder-permission)フォルダー権限エラー

クラウド IDE の一部の上位フォルダーは保護されており、プロジェクトでは使用できません。例としては、​`/home`​、​`/`​、​`.config`​ があります。保護されたフォルダーにインテグレーション、実装、または設計プロジェクトを作成しようとすると、次のエラーが発生します。

EACCES: permission denied, mkdir '/home/XXXX/.vscode'

このエラーを回避するには、​`/home/​_your-user-name_​/`​ フォルダー内、またはこのフォルダーの下位に作成したサブディレクトリ内にプロジェクトを作成してインポートします。クラウド IDE は、フォルダーにユーザー名を自動的に提供します。

`/home/AnypointCodeBuilder`​ の下位にはプロジェクトを作成しないでください。これは、Mule および Java バージョンと ​[acb\_settings.xml](https://docs.mulesoft.com/jp/anypoint-code-builder/ref-acb-maven#anypoint-code-builder-settings-file)​ のダウンロードを目的としています。

## [](#コンポーネントを無効にして問題を分離する)コンポーネントを無効にして問題を分離する

フローをデバッグするときに、キャンバス内で個々のコンポーネントを直接無効化 (コメントアウト) できます。これにより、何も削除したり書き換えたりすることなく、ロジックの一部を分離してテストできます。 次に例を示します。

- Transform または Logger を一時的に無効にして、別のパスをテストする。
- フローまたはエラーハンドラー全体をコメントアウトして、実行ロジックを簡略化する。
- MUnit テストプロセッサーを無効にして特定のアサーションのトラブルシューティングを行う。

コンポーネントを無効化する手順は、次のとおりです。

1. キャンバス内で右クリックします。
2. **\[Disable Component (コンポーネントを無効化)\]**​ を選択します。

無効なコンポーネントはキャンバスでは使用できず、実行時に無視されます。XML エディターでは、ブロックは XML コメントでラップされます。

問題が解決したら、コンポーネントを再度有効にするか、\[Delete (削除)\] を使用して無効な項目を削除できます。