---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7803adba24b4d5771367343d131067d6b7aa7cab75898d0f2ae3b74d8973edf4
title: RPA Builder のインストールと設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.0/install-and-configure.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.0/install-and-configure
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 919f13a75e8130e7b8323e85ae799b8c57dcac5a8fb21db5b1e51f184e8e8211
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.0"
latest: false
---
# RPA Builder のインストールと設定

RPA Builder のダウンロードとインストールが完了したら、RPA Manager との接続を設定し、システムの全体的なパフォーマンスとテキスト認識機能を改善するために必要な Windows インストールのシステムパラメーターを設定します。好みに合わせて RPA Builder UI をカスタマイズすることもできます。

## [](#rpa-builder-をダウンロードしてインストールする)RPA Builder をダウンロードしてインストールする

1. RPA Manager の ​**\[Home (ホーム)\]**​ ページから最新の RPA Builder インストーラーをダウンロードします。
2. インストーラーファイルを右クリックし、​**\[Run as Administrator (管理者として実行)\]**​ を選択します。
3. 完了するまでインストールプロセスを続行します。
4. RPA Manager で​[必要な権限](https://docs.mulesoft.com/rpa-home/automation-userrolesandpermissions-privilegesbymodule#privileges-of-the-rpa-builder-category)​が割り当てられていることを確認します。
    
    手順は、​[「ユーザーに権限を割り当てる」](https://docs.mulesoft.com/jp/rpa-manager/usermanagement-manage#assign-privileges-to-a-user)​を参照してください。不明な場合は、組織の RPA 管理者にお問い合わせください。

## [](#connect-with-rpa-manager)RPA Builder を RPA Manager に接続する

RPA Builder を初めて開いた後は、RPA Manager との接続を設定します。

1. 上部のメニューバーで ​**\[Options (オプション)\]**​ > ​**\[Repository (リポジトリ)\]**​ を選択します。
2. 必須値を設定します。
    
    ![RPA Builder の 「Repository settings (リポジトリ設定)」](/mulesoft/current/ja-jp/rpa-builder/6.0/_images/repository-settings.png)
    
    - **RPA Manager Address (RPA Manager アドレス)**
        
        RPA Builder が接続する RPA Manager インスタンスの URL アドレス。この値の一部としてプロトコル (​`https://`​) を指定しないでください。
    - **User Name (ユーザー名)**
        
        RPA Builder がログインするときに使用する RPA Manager のユーザー名。
    - **Password (パスワード)**
        
        RPA Builder がログインするときに使用する RPA Manager のパスワード。
    - **\[Proxy (プロキシ)\] 設定**
        
        プロキシ経由でインターネットにアクセスする場合、プロキシ設定を定義します。
3. **\[Test Connection (接続をテスト)\]**​ をクリックし、ログインが成功することを確認します。
    
    ログイン試行が失敗した場合、指定した詳細を確認して、もう一度お試しください。
4. **\[OK\]**​ をクリックします。

## [](#関連情報)関連情報

- [システムパラメーターの確認](https://docs.mulesoft.com/jp/rpa-builder/6.0/checking-system-parameters)
- [UI の概要](https://docs.mulesoft.com/jp/rpa-builder/6.0/ui-overview)
- [ユーザーインターフェースの変更](https://docs.mulesoft.com/jp/rpa-builder/6.0/modify-user-interface)