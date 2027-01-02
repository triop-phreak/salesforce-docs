---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3dcb5e0308937da9ac4cd56c1be3782a8d0f046a23599dc405d9e5c0a8ac1a3d
title: RPA Builder のインストールと設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/install-and-configure.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/install-and-configure
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9448726f21d72030d305cb48ba9e8eefab448c5efad4012d7b79d62b97db475c
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# RPA Builder のインストールと設定

RPA Builder のダウンロードとインストールが完了したら、RPA Manager との接続を設定し、システムの全体的なパフォーマンスとテキスト認識機能を改善するために必要な Windows インストールのシステムパラメーターを設定します。好みに合わせて RPA Builder UI をカスタマイズすることもできます。

## [](#rpa-builder-をダウンロードしてインストールする)RPA Builder をダウンロードしてインストールする

1. RPA Manager の ​**\[ホーム\]**​ ページから最新の RPA Builder インストーラーをダウンロードします。
2. インストーラーファイルを右クリックし、​**\[Run as Administrator (管理者として実行)\]**​ を選択します。
3. 完了するまでインストールプロセスを続行します。
4. RPA Manager で​[必要な権限](https://docs.mulesoft.com/rpa-home/automation-userrolesandpermissions-privilegesbymodule#privileges-of-the-rpa-builder-category)​が割り当てられていることを確認します。
    
    手順は、​[「ユーザーに権限を割り当てる」](https://docs.mulesoft.com/jp/rpa-manager/usermanagement-manage#assign-privileges-to-a-user)​を参照してください。不明な場合は、組織の RPA 管理者にお問い合わせください。

## [](#connect-with-anypoint)RPA Builder を RPA Manager に接続する (Anypoint Platform)

RPA Builder を初めて開いた後は、Anypoint Platform のログイン情報を使用して RPA Manager との接続を設定します。

1. RPA Manager インスタンスのアドレスを入力します。
    
    ![RPA Manager のアドレスを設定するための Anypoint Platform ログイン画面プロンプト](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/anypoint-rpa-org-log-in.png)
    
    **\[Proxy Settings (プロキシ設定)\]**​ を使用して、Anypoint Platform に接続する特定のプロキシを設定します。
    
    デフォルトでは ​**\[Use System Proxy Settings (システムのプロキシ設定を使用)\]**​が有効になっており、RPA Builder は、システムがインターネットにアクセスする際に使用するプロキシ設定と同じ設定を使用します。
2. Anypoint Platform アカウントを使用してログインします。
    
    ![Anypoint Platform ログイン画面のプロンプトで、ログイン情報を設定します。](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/anypoint-rpa-user-log-in.png)

ログイン後、RPA Builder は指定された Anypoint Platform ログイン情報を使用して、接続状態を維持します。

別の RPA Manager インスタンスに接続したり、別のログイン情報を使用したりする手順は、次のとおりです。

1. 上部のメニューバーで、​**\[Options (オプション)\] > \[Account (アカウント)\]**​ に移動します。
2. **\[Sign out (サインアウト)\]**​ をクリックします。
3. 新しい RPA Manager のアドレスとログイン情報を指定します。

## [](#connect-with-rpa-manager)RPA Builder を RPA Manager に接続する (レガシー)

まだ組織が Anypoint Platform に移行していない場合は、RPA Builder を初めて開いた後で、RPA Manager のユーザーログイン情報を入力して接続を確立します。

1. 上部のメニューバーで ​**\[Options (オプション)\]**​ > ​**\[Repository (リポジトリ)\]**​ を選択します。(このメニューは、RPA Builder を初めて開いたときに自動的に開きます)
2. 必須値を設定します。
    
    ![RPA Builder の \[Repository settings (リポジトリ設定)](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/repository-settings.png), 50%, 50%\]
    
    - **RPA Manager Address (RPA Manager アドレス)**
        
        RPA Builder が接続する RPA Manager インスタンスの URL アドレス。この値の一部としてプロトコル (​`https://`​) を指定しないでください。
    - **User Name (ユーザー名)**
        
        RPA Builder がログインするときに使用する RPA Manager のユーザー名。
    - **Password (パスワード)**
        
        RPA Builder がログインするときに使用する RPA Manager のパスワード。
    - **\[Proxy (プロキシ)\] 設定**
        
        RPA Manager に接続するプロキシを設定するのに使用します。
        
        デフォルトでは ​**\[Use System Proxy Settings (システムのプロキシ設定を使用)\]**​が有効になっており、RPA Builder は、システムがインターネットにアクセスする際に使用するプロキシ設定と同じ設定を使用します。
3. **\[Test Connection (接続をテスト)\]**​ をクリックし、ログインが成功することを確認します。
    
    ログイン試行が失敗した場合、指定した詳細を確認して、もう一度お試しください。
4. **\[OK\]**​ をクリックします。

## [](#関連情報)関連情報

- [システムパラメーターの確認](https://docs.mulesoft.com/jp/rpa-builder/6.5/checking-system-parameters)
- [UI の概要](https://docs.mulesoft.com/jp/rpa-builder/6.5/ui-overview)
- [ユーザーインターフェースの変更](https://docs.mulesoft.com/jp/rpa-builder/6.5/modify-user-interface)