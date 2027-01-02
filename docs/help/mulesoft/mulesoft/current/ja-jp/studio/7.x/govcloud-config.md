---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 43e7a2faa2061bd9f71a0862ea9b3ee988fd994e87ee906ac6c31d6a72ca2b8d
title: Studio から MuleSoft Government Cloud へのアクセス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/govcloud-config.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/govcloud-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1901e72a602e0097e302d3ab4395d0c7e7a6f785a9dd9f1571ea709033264fb5
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Studio から MuleSoft Government Cloud へのアクセス

Anypoint Studio では、MuleSoft Government Cloud リージョンに接続できます。

## [](#mulesoft-government-cloud-リージョンにアクセスするための-studio-の設定)MuleSoft Government Cloud リージョンにアクセスするための Studio の設定

MuleSoft Government Cloud に接続するために Studio を設定する手順は、次のとおりです。

1. お使いの OS に合った方法でプリファレンスビューを開きます。  
    
    - MacOS では、​**\[Anypoint Studio\]**​ > ​**\[Preferences…​ (プリファレンス…​)\]**​ に移動するか、​`cmd + ,`​ を押します。
    - Windows および Linux では、​**\[Window (ウィンドウ)\]**​ > ​**\[Prefereces…​ (プリファレンス…​)\]**​ に移動します。
2. 左のナビゲーションバーで ​**\[Anypoint Studio\]**​ を展開し、​**\[Anypoint Platform\]**​ を選択します。
    
    ![ナビゲーションバー内で強調表示されている Anypoint Studio。](/mulesoft/current/ja-jp/reuse/_images/studio-anypoint-platform-settings.png)
3. **\[Region Settings (リージョン設定)\]**​ で、ドロップダウンメニューから ​**\[GOV\]**​ を選択します。
    
    ![gov region selection](/mulesoft/current/ja-jp/studio/7.x/_images/gov-region-selection.png)
4. **\[Apply and Close (適用して閉じる)\]**​ を選択します。

## [](#mulesoft-government-cloud-ユーザーログインの設定)MuleSoft Government Cloud ユーザーログインの設定

MuleSoft Government Cloud では 2 要素認証 (2FA) 方法を使用する必要があるため、MuleSoft Government Cloud にアクセスするには IP プロバイダー (IdP) 情報を設定する必要があります。

1. お使いの OS に合った方法でプリファレンスビューを開きます。  
    
    - MacOS では、​**\[Anypoint Studio\]**​ > ​**\[Preferences…​ (プリファレンス…​)\]**​ に移動するか、​`cmd + ,`​ を押します。
    - Windows および Linux では、​**\[Window (ウィンドウ)\]**​ > ​**\[Prefereces…​ (プリファレンス…​)\]**​ に移動します。
2. 左のナビゲーションバーで ​**\[Anypoint Studio\]**​ を展開し、​**\[Authentication (認証)\]**​ > ​**\[Add (追加)\]**​ を選択します。
    
    ![preferences authentication add](/mulesoft/current/ja-jp/studio/7.x/_images/preferences-authentication-add.png)
3. **\[User Login (ユーザーログイン)\]**​ UI で、​**\[Configure (設定)\]**​ を選択します。
    
    ![login configure](/mulesoft/current/ja-jp/studio/7.x/_images/login-configure.png)
4. ポップアップウィンドウで、​**\[External Identity (外部 ID)\]**​ と MuleSoft Government Cloud 組織のドメインを選択します。
    
    ![user login custom domain](/mulesoft/current/ja-jp/studio/7.x/_images/user-login-custom-domain.png)
    
    組織のドメインが不明な場合は、組織のシステム管理者にお問い合わせください。
5. **\[OK\]**​ をクリックします。
6. MuleSoft Government Cloud ログイン情報を追加してサインインします。

## [](#関連情報)関連情報

- [MuleSoft Government Cloud ドキュメント](https://docs.mulesoft.com/jp/gov-cloud/)