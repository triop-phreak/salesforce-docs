---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3e61aac6a2a43e9abf9cc68902f46353311c0a4a967ac4b2ec66f4308c744cd8
title: 環境情報の収集
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/3.2/prereq-other.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-other
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 005933df863c9e73cd3ce37e37f1fd7c2b89b8a05315f0d5260c7521bcd4c84b
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
# 環境情報の収集

インストール中は、次の情報を入力するように要求されます。

- Anypoint Platform Private Cloud Edition ライセンスファイル。例: `license.pem`​。MuleSoft の担当者に連絡してサポートを要求してください。
- インストールパッケージの名前と場所。例: `/home/ec2-user/anypoint-2.0.3-installer.tar.gz`​。MuleSoft の担当者に連絡してサポートを要求してください。
- AWS ログイン情報
    
    - システム管理者の ID
    - システム管理者のメールアドレス
    - システム管理者のパスワード
- クラスター内の各サーバーの IP アドレス
- デバイス名
    
    - システム状態ディレクトリ
    - アプリケーションデータ
    - etcd
    - Docker
- NFS サーバー情報
    
    - NFS サーバーの DNS
    - NFS サーバーのパス
    - PLATFORM\_DNS​ (DNS は NFS サーバーに対して設定されている必要があります。)
- Anypoint Platform 組織とシステム管理者:
    
    - 管理者のユーザー名
    - 管理者のメールアドレス
    - 管理者のパスワード
- SMTP サーバーのログイン情報
    
    - ホスト名
    - SMTP サーバーと通信するために使用されるポート
    - SMTP サーバーを認証するためのユーザー名
    - SMTP パスワード

## [](#関連情報)関連情報

- [ハードウェア前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-hardware)
- [ソフトウェアの前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software)
- [ネットワークの前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-network)
- [NFS サーバーの前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/verify-nfs)