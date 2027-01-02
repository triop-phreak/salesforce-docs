---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 77470db142c604a90ddacba39ef1973666f26628939436b297673afa081cea1a
title: 外部 ID のテスト方法
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/access-management/test-external-identity-task.md
canonical_url: https://docs.mulesoft.com/jp/access-management/test-external-identity-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 77578bb1ce2b7a35dab05d122c7a94017030a7b34cd14fd897c31974f265a2a5
description: MuleSoft Documentation Site
products:
  - アクセス管理
latest: true
---
# 外部 ID のテスト方法

組織の外部 ID プロバイダーを設定したら、インテグレーションをテストできます。以降の手順に従って、組織のログイン URL (例: `https:/anypoint.mulesoft.com/accounts/login/{organization-domain-name}`​) を取得します。

1. 組織のシステム管理者権限を持つアカウントを使用して Anypoint Platform にログインします。
2. ナビゲーションバーまたは Anypoint Platform のメインページで、​**\[Access Management (アクセス管理)\]**​ をクリックします。
3. \[Access Management (アクセス管理)\] ナビゲーションメニューで、​**\[Business Groups (ビジネスグループ)\]**​ をクリックします。
4. ルート組織の名前をクリックします。
5. **\[Settings (設定)\]**​ タブをクリックします。
6. 組織名を \[Domain Name (ドメイン名)\] 項目からコピーします。
7. Anypoint Platform で組織のシステム管理者アカウントからログアウトします。
8. 組織のログイン URL に移動します。
    
    ID プロバイダーにリダイレクトされます。
9. ID プロバイダーによって管理されるテストユーザーを使用して ID プロバイダーにログインします。
    
    認証後、認証済みユーザーとして再び Anypoint Platform にリダイレクトされます。