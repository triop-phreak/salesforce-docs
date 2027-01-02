---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 731eec35cd2e910cfb91b39058650d85dc68b8ee772a2381b754238ab9e00ab4
title: RPA Manager の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/index.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 50ecdb72bd9f56b8e6a135c1f4a6e64d46cb717a4f47c9c6b1b6a48f1d181532
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# RPA Manager の概要

このトピックは ​[Anypoint Platform インテグレーション](https://docs.mulesoft.com/rpa-home/anypoint-migration-overview)​の影響を受けます。

RPA Manager とは、Anypoint Platform に統合される自動化のクラウドベースのコントロールプレーンです。

RPA Manager では、次の操作を行うことができます。

- ユーザーアクセスや権限を管理します。
- 自動化実装の実行可能性や金銭的なメリットを評価します。
- RPA プロセスを設計して文書化します。
- 自動化をテストしてデプロイします。
- デプロイした自動化を管理して監視します。

RPA Manager にアクセスするには、​`[https://<tenant>.rpa.mulesoft.com](https://\<tenant\>.rpa.mulesoft.com)`​ に移動します。​`<tenant>`​ はお使いの組織のインスタンスです。この値が不明な場合は、組織の管理者にお問い合わせください。

組織からこの URL へのアクセスが可能であることを確認してください。

RPA Builder、RPA Bot、RPA Recorder は、この URL を使用して RPA Manager インスタンスに接続します。

## [](#anypoint-platform-インテグレーション)Anypoint Platform インテグレーション

MuleSoft RPA はログイン環境を統合し、外部 ID プロバイダー (IdP) のサポートを提供するために Anypoint Platform と統合されます。

変更と要件の概要については​[「Anypoint Platform インテグレーションの概要」](https://docs.mulesoft.com/rpa-home/anypoint-migration-overview)​を参照してください。

組織が統合されているかどうかが不明な場合は、RPA Manager で ​**Home**​ モジュールを開きます。

- RPA アカウントを使用してログインしている場合は、Composer へのクイックリンクがあります。
    
    ![RPA Manager の Home モジュールにある Composer へのクイックリンクパネルのスクリーンショット](/mulesoft/current/ja-jp/rpa-manager/_images/rpa-manager-home-premigration.png)
- Anypoint アカウントを使用してログインしている場合は、アクセス管理へのクイックリンクがあります。
    
    ![RPA Manager の Home モジュールにある Composer へのクイックリンクパネルのスクリーンショット](/mulesoft/current/ja-jp/rpa-manager/_images/rpa-manager-home-postmigration.png)

## [](#関連情報)関連情報

- [Anypoint Platform インテグレーションの概要](https://docs.mulesoft.com/rpa-home/anypoint-migration-overview)
- [アクセス管理](https://docs.mulesoft.com/access-management/)
- [パスワードを忘れた場合の対処方法](https://docs.mulesoft.com/jp/rpa-manager/usermanagement-manage#iforgotmypassword)