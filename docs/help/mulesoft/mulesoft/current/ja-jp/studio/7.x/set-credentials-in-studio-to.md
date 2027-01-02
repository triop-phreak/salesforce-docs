---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 41f96ffad10dffe80bec79757d628755f2ae8ca8959ed0a1551a4fea96b816c1
title: Anypoint Platform ユーザーアカウントの追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/set-credentials-in-studio-to.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/set-credentials-in-studio-to
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 96779b9e8d13c37950c3180a64ba3a8be6c49bb30d4b3b9aa6931f0b675f0e84
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Anypoint Platform ユーザーアカウントの追加

Anypoint Platform ユーザーアカウントを追加して Anypoint Studio が組織のリソースにアクセスできるようにします。Anypoint Platform ユーザーアカウントはいくつでも追加できます。

アカウントを追加するには、Anypoint Platform ユーザーアカウントのログイン情報を設定する必要があります。

1. 上部のメニューバーで ​**\[Anypoint Studio\]**​、​**\[Preferences(プリファレンス)\]**​ に移動します。
2. 左のナビゲーションバーで ​**\[Anypoint Studio\]**​ を選択し、​**\[Authentication (認証)\]**​ > ​**\[Add (追加)\]**​ を選択します。
    
    ![preferences authentication add](/mulesoft/current/ja-jp/studio/7.x/_images/preferences-authentication-add.png)
3. Anypoint Platform ユーザーのユーザー名とパスワードを入力し、​**\[Sign in (サインイン)\]**​ を選択します。
4. **\[Apply and close (適用して閉じる)\]**​ を選択します。

新しいログイン情報を初めて追加すると、新しいメインパスワードが作成されたことが Studio により通知されます。また、ユーザーは、メインパスワードを忘れた場合に使用する 2 つの回復質問を作成するように要求されます。  
詳細は、[セキュアストレージの概要](https://docs.mulesoft.com/jp/studio/7.x/secure-storage)を参照してください。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-tip" title="Tip"></i>
</td>
<td class="content">
<div class="paragraph">
<p>プラットフォームに関連するすべての操作に、アカウントやビジネスグループを変更できるツールバーが表示されます (該当する場合)。このツールバーからさらにアカウントを追加することもできます。</p>
</div>
<div class="paragraph">
<p>たとえば、[Mule Palette (Mule パレット)] ビューから ​<strong>[Search in Exchange (Exchange 内を検索)]</strong>​ を選択したときにユーザーアカウントを追加または変更できます。</p>
</div>
<div class="imageblock">
<div class="content">
<img src="https://docs.mulesoft.com/jp/studio/7.x/_images/studio-credentials-exchange.png" alt="Mule パレットの Studio ログイン情報">
</div>
</div>
</td>
</tr>
</tbody></table>

## [](#外部-id-プロバイダーのアクセスの設定)外部 ID プロバイダーのアクセスの設定

1. 上部のメニューバーで ​**\[Anypoint Studio\]**​、​**\[Preferences(プリファレンス)\]**​ に移動します。
2. 左のナビゲーションバーで ​**\[Anypoint Studio\]**​ を選択し、​**\[Authentication (認証)\]**​ > ​**\[Add (追加)\]**​ を選択します。
    
    ![preferences authentication add](/mulesoft/current/ja-jp/studio/7.x/_images/preferences-authentication-add.png)
3. **\[Configure (設定)\]**​ を選択します。
    
    ![configure authentication idp](/mulesoft/current/ja-jp/studio/7.x/_images/configure-authentication-idp.png)
4. **\[External Identity (外部 ID)\]**​ を選択します。
5. 組織のドメイン名を入力し、​**\[OK\]**​ を選択します。  
    組織のドメインが不明な場合は、組織のシステム管理者にお問い合わせください。
    
    ![authentication external identity](/mulesoft/current/ja-jp/studio/7.x/_images/authentication-external-identity.png)
6. 使用する外部 ID プロバイダーを選択します。
7. **\[OK\]**​ を選択します。
8. 外部 ID プロバイダーのユーザー名とパスワードを入力します。
9. **\[Sign In (サインイン)\]**​ を選択します。
10. **\[Apply and close (適用して閉じる)\]**​ を選択します。

## [](#関連情報)関連情報

- [Exchange へのプロジェクトのパブリッシュ](https://docs.mulesoft.com/jp/studio/7.x/export-to-exchange-task)
- [Exchange からの API 仕様のインポート](https://docs.mulesoft.com/jp/studio/7.x/import-api-specification-exchange)