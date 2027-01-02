---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5f2ccdbb26a342773d171ef6afbf93d94b45e1980df832bb667ed20df5cfc9fa
title: Anypoint Studio のダウンロードおよびインストール (Windows)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/to-download-and-install-studio-wx.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/to-download-and-install-studio-wx
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 69473d1001c1917c96ce8b87f579f426cfe7053b4d105dd76673fc06dc3b2b96
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Anypoint Studio のダウンロードおよびインストール (Windows)

1. [\[Download Site (ダウンロードサイト)](https://www.mulesoft.com/lp/dl/studio)\]​ から Anypoint Studio インストールファイルをダウンロードします。
2. Windows インストールファイルを ​`C:\`​ ルートフォルダーに抽出します。
    
    <table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="title">インストールエラーを回避する方法</div>
<div class="ulist">
<ul>
<li>
<p>インストール後に ​<code>AnypointStudio.exe​</code> ファイルが <code>​C:\AnypointStudio\​</code> フォルダーに配置されるように、インストールファイルは <code>​C:\</code>​ フォルダーに抽出してください。</p>
</li>
<li>
<p>ユーザーに ​<code>C:\</code>​ ディレクトリに対する読み取りおよび書き込み権限があることを確認します。</p>
</li>
<li>
<p>Windows ウイルス対策アプリケーションを使用している場合、​<code>plugins/</code>​ および ​<code>features/</code>​ ディレクトリが​<strong>「信頼済み」</strong>​カテゴリに分類されていることを確認してください。</p>
</li>
</ul>
</div>
</td>
</tr>
</tbody></table>
3. 抽出した Anypoint Studio を開きます。
    
    Studio が最初に実行されたときには、埋め込み OpenJDK プラットフォームライブラリによって Windows セキュリティアラートが発生する場合があります。  
    Temurin パブリッシャーからの OpenJDK プラットフォームライブラリを許可するように Windows ファイアウォールを設定してください。
4. **\[OK\]**​ をクリックして、デフォルトのワークスペースを受け入れます。  
    
    - 既存のワークスペースを使用する場合、Anypoint Studio 7.0 以降を使用してそのワークスペースが作成されている必要があります。  
        プロジェクト、エクスポート形式、XML、およびスクリプト言語の構造が Mule 3.x で使用されるものとは異なるため、Studio 7.x では Mule 4.x プロジェクトのみがサポートされます。

## [](#windows-defender-のスキャンから-studio-を除外する)Windows Defender のスキャンから Studio を除外する

Windows Defender はコンピューターを安全に保つためのツールであるため、ファイルへのアクセス時にリアルタイムでスキャンし、遅延が発生するため、Studio のパフォーマンスが低下する場合があります。パフォーマンスの問題を防止するには、Studio を Windows Defender のリアルタイム保護から完全に除外できます。

1. Studio を実行します。
    
    Windows Defender のリアルタイム保護通知により、Studio のフォルダーやプロセスを除外するかどうか尋ねられます。
    
    ![“Windows Defender のリアルタイム保護ポップアップにより、Studio のフォルダーやプロセスを除外するかどうか尋ねられます。”](/mulesoft/current/ja-jp/studio/7.x/_images/windows-defender-exclusions.png)
    
    - `/.p2`​ フォルダーに Studio プラグインが保存されます。
    - 2 番目のフォルダーに、Studio の起動時に選択するワークスペースのパスが表示されます。
    - 3 番目のフォルダーで、Anypoint Studio アプリケーションの場所が参照されます。
2. 必要に応じて、​**\[Remember my decision (私の決定を記憶する)\]**​ チェックボックスをオンにします。
3. **\[Yes (はい)\]**​ をクリックします。
4. Windows PowerShell から変更を行う権限を要求されたら、もう一度 ​**\[Yes (はい)\]**​ をクリックします。
    
    ![“Windows Powershell ポップアップによって変更を確定するよう要求されます。”](/mulesoft/current/ja-jp/studio/7.x/_images/windows-powershell-access-request.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><strong>[Remember my decision (私の決定を記憶する)]</strong>​ チェックボックスをオンにして ​<strong>[No (いいえ)]</strong>​ をクリックすると、Windows Defender のリアルタイム保護で Studio のフォルダーやプロセスが作業時にスキャンされます。</td></tr></tbody></table>