---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 10dfe44d141ba0d302163a010d35e05492bf2110e0d912296452154080c69c6c
title: 権限の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/start-configure-permissions.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/start-configure-permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 94be968c44f49bdb4369a237a634be3c624ed7faff173575100a0c25179cd168
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# 権限の設定

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

クラウド IDE とデスクトップ IDE で使用する Anypoint Code Builder および Anypoint Platform 機能へのユーザーアクセスを管理します。アクセス管理を使用して個々のユーザーに権限を直接付与するか、ユーザーが属しているチームに権限を割り当てます。

## [](#permissions)必須権限

次の権限が必要です。

- クラウド IDE ユーザーのみ:
    
    **「Anypoint Code Builder Developer (Anypoint Code Builder 開発者)」**​では、ユーザーは Anypoint Platform から Anypoint Code Builder を起動できます。
- クラウド IDE ユーザーとデスクトップ IDE ユーザー:
    
    - 次の ​[Anypoint Exchange 権限](https://docs.mulesoft.com/jp/access-management/permissions-by-product#exchange)​を設定すると、ユーザーはアセットのダウンロードとパブリッシュができます。
        
        - **Viewer (閲覧者)**
        - **Creator (作成者)**
    - 次の ​[Runtime Manager 権限](https://docs.mulesoft.com/jp/access-management/permissions-by-product#runtime-manager)​を設定すると、アプリケーションのデプロイなど、CloudHub および CloudHub 2.0 に関連するサービスが有効になります。
        
        - **Read applications (アプリケーションの参照)**
        - **Create applications (アプリケーションの作成)**
        - **Delete applications (アプリケーションの削除)**
    - ユーザーが API の作成と表示をできるようにするための​[「Design Center Developer (Design Center 開発者)」](https://docs.mulesoft.com/jp/access-management/permissions-by-product#design-center)​権限を設定します。

権限の完全なリストは、[Anypoint Platform で使用可能な権限](https://docs.mulesoft.com/jp/access-management/permissions-by-product)を参照してください。

## [](#before-you-begin)始める前に

US または EU クラウドホストで Anypoint Platform にログインします。

手順を表示

- US クラウド (非 EU ホスト): [Anypoint Platform (US)](https://anypoint.mulesoft.com/login/)
- EU クラウド (EU ホスト): [Anypoint Platform (EU)](https://eu1.anypoint.mulesoft.com/login/)

Anypoint Platform アカウントがない場合、いずれかのホストからサインアップすることができます。

## [](#ユーザーへの権限の付与)ユーザーへの権限の付与

個々のユーザーに権限を付与する手順は、次のとおりです。

1. Anypoint Platform で、​**\[Access Management (アクセス管理)\]**​ に移動します。
    
    Anypoint Platform URL については、​[始める前に](#before-you-begin)​を参照してください。
2. [「ユーザーへの権限の付与」](https://docs.mulesoft.com/jp/access-management/users#grant-user-permissions)​の手順に従って、​[権限](#permissions)​をユーザーに割り当てます。

ユーザーが Anypoint Code Builder を使用して開発できるようになりました。

## [](#チームへの権限の付与)チームへの権限の付与

チームに権限を付与する手順は、次のとおりです。

1. Anypoint Platform で、​**\[Access Management (アクセス管理)\]**​ に移動します。
    
    Anypoint Platform URL については、​[始める前に](#before-you-begin)​を参照してください。
2. アクセス管理でチームの使用をまだ開始していない場合、​**\[Try New Features (新機能を試す)\]**​ > ​**\[Start Using These Features (これらの機能の使用を開始する)\]**​ をクリックして、​[チームにオプトイン](https://docs.mulesoft.com/jp/access-management/teams#opt-in-to-teams)​します。
3. [チームの設定](https://docs.mulesoft.com/jp/access-management/configure-teams)の手順を実行します:
    
    - 必要に応じて、チームを作成してユーザーを追加します。
    - [権限](#permissions)​をチームに割り当てます。

チームのメンバーが Anypoint Code Builder を使用して開発できるようになりました。

## [](#関連情報)関連情報

- [load-acb-web-ide.adoc](#load-acb-web-ide.adoc)
- [ビジネスグループ](https://docs.mulesoft.com/jp/access-management/business-groups)