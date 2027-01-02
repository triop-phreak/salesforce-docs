---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d4751967175071b3daa0a0e30fc68e126922a3cf8461d27d02c36dd321da1700
title: AS2 ホストキーストアの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/manage-as2-host-keystores.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/manage-as2-host-keystores
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ca67a3575eed4100cf04de24210815e9b8797b554fe7161836b63f7d9915a366
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# AS2 ホストキーストアの管理

AS2 ホストキーストアは、公開証明書と非公開キーで構成されます。AS2 エンドポイントを使用する場合は、AS2 ホストキーストアを少なくとも 1 つ設定します。

## [](#host-keystore-create)AS2 ホストキーストアを作成する

AS2 ホストキーストアを作成する手順は、次のとおりです。

1. サイドバーで、​**\[<ホスト>\]**​ ページにアクセスします。
2. **\[Certificates (証明書)\]**​ セクションで ​**\[New (新規)\]**​ を選択します。
3. **\[Certificate Type (証明書種別)\]**​ 項目で、​**\[Private Keypair (非公開キーペア)\]**​ を選択します。
4. **\[Keystore Name (キーストア名)\]**​ 項目で、組織の非公開キーを保存するキーストアファイルの名前を入力します。
5. **\[<host> Public Certificate (<ホスト> 公開証明書)\]**​ 項目で、​**\[Choose file (ファイルを選択)\]**​ をクリックして公開証明書を選択します。
6. **\[<host> Private Key File (<ホスト> 非公開キーファイル)\]**​ 項目で、​**\[Choose file (ファイルを選択)\]**​ をクリックしてキーファイルを選択します。
7. **\[Key Passphrase (キーパスフレーズ)\]**​ 項目で、非公開キーを保護するパスフレーズを入力します。

## [](#as2-ホストキーストアを更新する)AS2 ホストキーストアを更新する

AS2 キーストアの証明書の期限切れが近づいたら、次の手順を実行して新しい証明書を入手してください。非本番環境でキーストアを更新し、本番を変更するタイミングをパートナーと調整することができます。

1. 組織のポリシーに応じて、自己署名証明書と鍵のペアを作成するか、または証明書機関から新しい AS2 証明書を入手します。
2. 新しい証明書に切り替える日付を定義します。
3. 証明書を切り替えるまでに十分な時間の余裕を考慮して、新しい公開証明書を AS2 パートナーと共有します。

新しい証明書でキーストアを更新する準備ができたら、次の手順を実行します。

1. サイドバーで、​**\[<ホスト>\]**​ ページにアクセスします。
2. **\[Certificates (証明書)\]**​ セクションで、更新するキーストアをクリックしてから ​**\[Edit (編集)\]**​ をクリックします。
3. **\[<host> public certificate (<ホスト> 公開証明書)\]**​ 項目で、​**\[Choose file (ファイルを選択)\]**​ をクリックし、更新済みの公開証明書に移動して、​**\[Open (開く)\]**​ をクリックします。
4. **\[<host> private key file (<ホスト> 非公開キーファイル)\]**​ 項目で、​**\[Choose file (ファイルを選択)\]**​ をクリックし、使用する非公開キーファイルに移動して、​**\[Open (開く)\]**​ をクリックします。
5. **\[Key passphrase (キーパスフレーズ)\]**​ 項目で、新しいキーストアのパスフレーズを入力します。
6. **\[Update keystore (キーストアを更新)\]**​ をクリックします。
7. キーストアが更新されたら、次のいずれかを実行します。
    
    - キーストアを使用する AS2 の \[Receive from Partners (パートナーから受信)\] または \[Send to Partners (パートナーに送信)\] エンドポイントが 1 つだけである場合は、エンドポイントを参照している 1 つのメッセージフローを開いて、フローを再デプロイします。
    - キーストアを使用する AS2 の \[Receive from Partners (パートナーから受信)\] または \[Send to Partners (パートナーに送信)\] エンドポイントが複数ある場合は、キーストアを使用する各エンドポイントに対して 1 つのメッセージフローを再デプロイします。
    
    Anypoint Partner Manager は、ランタイムでインバウンドおよびアウトバウンド AS2 アプリケーションを更新します。更新が完了するまで最大 10 分かかります。

## [](#as2-ホストキーストアを削除する)AS2 ホストキーストアを削除する

エンドポイントに関連付けられていない AS2 ホストキーストアを Partner Manager から削除できます。Partner Manager にアップロードされている唯一のホストキーストアは削除できません。

AS2 ホストキーストアを削除する手順は、次のとおりです。

1. サイドバーで、​**\[<ホスト>\]**​ ページにアクセスします。
2. **\[Certificates (証明書)\]**​ セクションで、削除するキーストア証明書をクリックします。
3. **\[Delete (削除)\]**​ をクリックします。

## [](#関連情報)関連情報

- [certificates.adoc](#certificates.adoc)
- [AS2 受信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-as2-receive)
- [AS2 送信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-as2-send)
- [ホスト証明書の管理](https://docs.mulesoft.com/jp/partner-manager/latest/manage-host-certificates)