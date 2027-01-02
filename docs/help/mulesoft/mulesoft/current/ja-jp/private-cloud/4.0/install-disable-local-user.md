---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 20efb8956de794770462bf09ffefbf5564d161dfed4815638702541b6feb2e6e
title: Anypoint Platform PCE のインストール後のローカルユーザーの削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/4.0/install-disable-local-user.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/4.0/install-disable-local-user
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dbcc1482441a2e3c5ad593b5e9851c00322ade35e3b8646d4ebcae8178b78c30
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.0"
latest: false
---
# Anypoint Platform PCE のインストール後のローカルユーザーの削除

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) のインストール中でもプラットフォームのコンポーネントを設定できるようにするため、ローカル Anypoint Platform ユーザーがインストール中に作成されます。このユーザーのログイン情報は Anypoint Platform にローカルで保存されます。ただし、LDAP などの外部認証プロバイダーを設定した後で、セキュリティを高めるためにこのユーザーを削除する必要があります。

1. ローカルユーザーを削除する前に、以下の手順を実行します。
    
    - 外部 ID プロバイダーをインストールして設定する。
    - `SystemAdmin`​ ユーザーが他の組織のオーナーでないことを確認する。
2. 管理者権限を割り当てる新規ユーザーを選択します。このユーザーは外部 ID プロバイダー内で定義する必要があります。
3. このユーザーの内部ユーザー ID を決定します。
    
    1. Anypoint Platform から ​**\[Access Management (アクセス管理)\]**​ を選択します。
    2. **\[Users (ユーザー)\]**​ を選択します。
    3. ユーザーの名前を選択します。
    4. 内部ユーザー ID を記録します。この ID は次のように URL に表示されます。
        
        ![「URL に含まれるユーザー ID の例」](/mulesoft/current/ja-jp/private-cloud/4.0/_images/access-management-user-id.png)
4. kubeconfig.yaml を使用して Anypoint Platform PCE K8s クラスターにアクセスしてインストーラーマシンを設定します。
    
    1. 環境変数 ​`KUBECONFIG=/path/to/kubeconfig.yaml`​ を設定します。
    2. `kubectl get nodes`​ で Kubernetes クラスターへのアクセスを確認します。
5. いずれかの ​`authentication-server`​ コンテナを識別します。
    
    kubectl get pods -n access-management -l component=authentication-server
6. オーナーを変更し、先ほど取得した内部 ​`authentication-server`​ コンテナおよびユーザー ID を指定します。
    
    kubectl exec -it -n access-management <authentication-server-pod> -c application – node bin/change\_owner.js --new-owner-id <user\_id>
    
    このコマンドにより、オーナーがデフォルトのシステムユーザーから外部認証プロバイダーによって管理される新規ユーザーに変更されます。使用するコマンドは次の例のようになります。
    
    kubectl exec -it -n access-management <authentication-server-pod> -c application – node bin/change\_owner.js --new-owner-id a363279f-982f-493c-b08f-9feb91be90d4
7. `System Admin`​ ユーザーを無効にして削除します。
    
    1. 組織のオーナーとして追加したユーザーとしてログインします。
    2. Anypoint Platform から ​**\[Access Management (アクセス管理)\]**​ を選択します。
    3. **\[Users (ユーザー)\]**​ を選択します。
    4. `SystemAdmin`​ と同じ行にある ​`username`​ を選択します。
    5. **\[Disable (無効化)\]**​ を選択します。
    6. **\[Delete (削除)\]**​ を選択します。

これにより、デフォルトユーザーがプラットフォームから削除されます。

## [](#関連情報)関連情報

- [Anypoint Platform PCE の設定](https://docs.mulesoft.com/jp/private-cloud/4.0/config-workflow)