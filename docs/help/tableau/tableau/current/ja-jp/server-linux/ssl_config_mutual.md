---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a12cf9fe8613452aab396c0b471fcec816138ec205d83a54d41421ef4c50cd4
title: 相互 SSL 認証の構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ssl_config_mutual.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ssl_config_mutual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a974911ee52098fe36f6a240ea63b2768d4d758be43bbe8bd70938a0d55925cb
description: Configure mutual SSL authentication from Tableau clients to Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# 相互 SSL 認証の構成

相互 SSL を使用して、Tableau Desktop、Tableau Mobile、その他の承認済み Tableau クライアントのユーザーに Tableau Server への安全な直接アクセスを提供することができます。相互 SSL を使用すれば、有効な SSL 証明書を持つクライアントが Tableau Server に接続するときに、Tableau Server でクライアント証明書の存在を確認し、クライアント証明書内のユーザー名に基づいてユーザーを認証します。クライアントに有効な SSL 証明書がない場合、Tableau Server は接続を拒否することができます。

相互 SSL に失敗する場合、ユーザー名/パスワード認証を使用するよう Tableau Server を構成することもできます。さらに、フォールバック認証が構成されているかどうかに関係なく、REST API でユーザー名とパスワード (存在する場合) を使用してログインできます。

## ユーザー認証セッションの時間制限

ユーザーが相互 SSL でログインすると、認証セッションは、Tableau Server のグローバル認証セッションの構成を制御するのと同じ方法で管理されます。

Web ブラウザーを使用して Tableau Server に接続するクライアントの場合、グローバル認証セッションの構成は、_セキュリティ強化チェックリスト_に記載されています。「[9.セッション存続時間設定の検証](https://help.tableau.com/current/server-linux/ja-jp/security_harden.htm#9.)を参照してください。

接続済みのクライアント (Tableau Desktop、Tableau Mobile、Tableau Prep Builder、Bridge) のセッションでは、OAuth トークンを使用して、セッションを再確立することによりユーザーをログインしたままにします。既定では、OAuth クライアント トークンは 1 年経過後にリセットされます。クライアント トークンが 14 日間使用されなかった場合には有効期限切れになります。これらの値は、`refresh_token.absolute_expiry_in_seconds` および `refresh_token.idle_expiry_in_seconds` オプションの設定により変更できます。[tsm configuration set のオプション](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm)を参照してください。

## 証明書の使用

相互 SSL を有効にして構成する前に、外部 SSL を構成する必要があります。外部 SSL は、Tableau Server をクライアントが認証するものであり、外部 SSL を構成するための証明書とキーを使用してセッションを暗号化します。

相互 SSL では、証明書ファイルがもう 1 つ必要です。ファイルは CA 証明書ファイルを連結したものです。ファイルの種類は `.crt`.である必要があります。"CA" は、Tableau Server に接続するクライアント コンピューターに証明書を発行する_認証局_です。CA 証明書ファイルをアップロードするアクションによって信頼が確立されます。これにより、Tableau Server はクライアント コンピューターによって提示される個々の証明書を認証できます。

災害復旧計画の一環として、証明書ファイルと失効ファイル (該当する場合) のバックアップを Tableau Server 外部の安全な場所に保管することをお勧めします。Tableau Server に追加する証明書ファイルと失効ファイルは、クライアント ファイル サービスによって他のノードに格納および配布されます。ただし、ファイルは復元可能な形式では格納されません。[Tableau Server クライアント ファイル サービス](https://help.tableau.com/current/server-linux/ja-jp/server_process_cfs.htm)を参照してください。

**RSA キーのサイズと ECDSA 曲線のサイズ**

相互 SSL に使用される CA 証明書では、RSA キーの強度が 2048 であるか、ECDSA 曲線サイズが 256 である必要があります。

それぞれの構成キーを設定することによって、安全性の低いサイズを受け入れるように Tableau Server を構成できます。

- ssl.client\_certificate\_login.min\_allowed.rsa\_key\_size
- ssl.client\_certificate\_login.min\_allowed.elliptic\_curve\_size

[tsm configuration set のオプション](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm)を参照してください。

### クライアント 証明書要件

相互 SSL を使用してTableau Server に認証するユーザーは、セキュリティの最小要件を満たすクライアント証明書を提示する必要があります。

**署名アルゴリズム**

証明書には SHA-256 またはそれ以上の署名アルゴリズムを使用する必要があります。

SSL 相互認証用に構成された Tableau Server では、ユーザーが SHA-1 署名アルゴリズムを使用したクライアント証明書を提示すると、認証が拒否されます。

ユーザーが SHA-1 クライアント証明書を使用してログインしようとすると「サインインできません」というエラーが表示され、VizPortal ログには次のエラーが記録されます。

`Unsupported client certificate signature detected: [certificate Signature Algorithm name]`

[ssl.client\_certificate\_login.blocklisted\_signature\_algorithms](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm#ssl.clie) 構成オプションを設定することにより、安全性の低い SHA-1 署名アルゴリズムを受け入れるように Tableau Server を構成できます。

**RSA キーのサイズと ECDSA 曲線のサイズ**

相互 SSL に使用される クライアント 証明書では、RSA キーの強度が 2048 であるか、ECDSA 曲線サイズが 256 である必要があります。

これらの要件を満たしていないクライアント証明書から相互認証が要求されると、Tableau Server の認証は失敗します。それぞれの構成キーを設定することにより、安全性の低いサイズを受け入れるように Tableau Server を構成できます。

- ssl.client\_certificate\_login.min\_allowed.rsa\_key\_size
- ssl.client\_certificate\_login.min\_allowed.elliptic\_curve\_size

[tsm configuration set のオプション](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm)を参照してください。

1. [Tableau Server との双方向の外部 HTTP トラフィック用に SSL を構成する](https://help.tableau.com/current/server-linux/ja-jp/ssl_config.htm)。
2. ブラウザーで TSM を開きます。
    
    https://<tsm-computer-name>:8850詳細については、「[Tableau サービス マネージャーの Web UI へのサインイン](https://help.tableau.com/current/server-linux/ja-jp/sign_in_tsm.htm)」を参照してください。
3. \[構成\] タブで \[ユーザー ID とアクセス\] > \[認証方法\] を選択します。
4. \[認証方法\] のドロップダウン メニューで \[相互 SSL\] を選択します。
5. \[相互 SSL\] で \[クライアント証明書による相互 SSL と自動サインインを使用\] を選択します。
6. \[ファイルの選択\] をクリックし、認証局 (CA) の証明書ファイルをサーバーにアップロードします。
    
    このファイル (.crt) は、クライアント認証に使用する複数の CA 証明書を含んでいるオールインワンのファイルです。アップロードするファイルは、PEM でエンコードされたさまざまな証明書ファイルを優先順に連結したものである必要があります。
7. 自分の組織の残りの SSL 構成情報を入力します。
    
    **ユーザー名の形式**: Tableau Server で相互 SSL を構成する場合、サーバーはクライアント証明書からユーザー名を取得し、クライアント ユーザーの直接サインインを確立できるようにします。Tableau Server が使用する名前は、Tableau Server がユーザー認証用に設定される方法によって異なります。
    
    - ローカル認証 — Tableau Server は証明書から UPN (ユーザー プリンシパル名) を使用します。
    - **Active Directory (AD)**—Tableau Server は LDAP (ライトウェイト ディレクトリ アクセス プロトコル) を使用してユーザー名を取得します。
    
    または、Tableau Server を設定してクライアント証明書から CN (共通名) を使用できます。
    
    ![相互 SSL の構成のスクリーンショット](/tableau/current/ja-jp/server-linux/ja-jp/Img/tsm-ui-mutualssl.png)
8. 構成情報を入力したら、\[保留中の変更を保存\] をクリックします。
9. ページ上部の \[変更を保留中\] をクリックします。
    
    ![保留中の変更があることを示す Tableau Server Manager ツールバー。](/tableau/current/ja-jp/server-linux/ja-jp/Img/tsm-ui-pending-changes-btn.png)
10. \[変更を適用して再起動\] をクリックします。

### ステップ 1: 外部サーバー通信に SSL が必要

Tableau Server と Web クライアントの間の外部通信に SSL を使用するよう Tableau Server を構成するには、サーバー証明書の .crt および .key ファイルの名前を指定して、次のように `external-ssl enable` コマンドを実行します。

`tsm security external-ssl enable --cert-file <file.crt> --key-file <file.key>`

- `--cert-file` および `--key-file` には、CA が発行したサーバーの SSL 証明書 (.crt) およびキー (.key) ファイルの保存場所とファイル名を指定します。
- 上記のコマンドは、ユーザーが Tableau Server 上でサーバー管理者サイト ロールを持つユーザーとしてサインインしていることを前提としています。代わりに、`-u` および `-p` パラメーターを使用して、管理者ユーザーおよびパスワードを指定することもできます。
- 証明書キー ファイルにパスフレーズが必要な場合は、`--passphrase` パラメーターと値を含めます。

### ステップ 2: 相互 SSL を構成して有効にする

サーバーと各クライアント間の相互認証を追加し、Tableau クライアント ユーザーが初回に認証資格情報を提供した後は直接認証されるようにします。

1. 次のコマンドを実行します。
    
    `tsm authentication mutual-ssl configure --ca-cert <certificate-file.crt>`
    
    `--ca-cert` には、認証局 (CA) 証明書ファイルの場所とファイル名を指定します。
    
    このファイル (.crt) は、クライアント認証に使用する複数の CA 証明書を含んでいるオールインワンのファイルです。アップロードするファイルは、PEM でエンコードされたさまざまな証明書ファイルを優先順に連結したものである必要があります。
2. 次のコマンドを実行して相互 SSL を有効化し、変更を適用します。
    
    `tsm authentication mutual-ssl enable`
    
    `tsm pending-changes apply`
    
    保留中の変更にサーバーの再起動が必要な場合は、`pending-changes apply` コマンドの実行時に、再起動が行われることを知らせるメッセージが表示されます。このメッセージはサーバーが停止していても表示されますが、その場合には再起動は行われません。`--ignore-prompt` オプションを使用してメッセージが表示されないようにできますが、そのようにしても再起動に関する動作が変わることはありません。変更に再起動が必要ない場合は、メッセージなしで変更が適用されます。詳細については、[tsm pending-changes apply](https://help.tableau.com/current/server-linux/ja-jp/cli_pending-changes.htm#pending-changes-apply)を参照してください。

### 相互 SSL の追加オプション

`mutual-ssl configure` を使用して、次のオプションをサポートするよう Tableau Server を構成することができます。

詳細については、[「tsm authentication mutual-ssl <commands>」](https://help.tableau.com/current/server-linux/ja-jp/cli_authentication_tsm.htm#TSMMutualSSL)を参照してください。

#### フォールバック認証

Tableau Server が相互 SSL 向けに構成されている場合、認証は自動となり、クライアントは有効な証明書を持つ必要があります。フォールバック オプションを許可し、ユーザー名およびパスワード認証を受け付けるよう Tableau Server を構成することができます。

`tsm authentication mutual-ssl configure -fb true`

上記のオプションが `false` に設定されている場合でも、Tableau Server は REST API クライアントからのユーザー名とパスワード認証を受け付けます。

#### ユーザー名マッピング

Tableau Server が相互 SSL 向けに構成されている場合、サーバーはクライアント証明書からユーザー名を取得することにより、ユーザーを直接認証します。Tableau Serverが使用する名前は、サーバーがユーザー認証用に設定される方法によって異なります。

- **ローカル認証** - 証明書から UPN (ユーザー プリンシパル名) を使用します。
- **Active Directory (AD)** - LDAP (ライトウェイト ディレクトリ アクセス プロトコル) を使用してユーザー名を取得します。

これらの既定のいずれかを上書きし、Tableau Server が共通名を使用するように設定できます。

`tsm authentication mutual-ssl configure -m cn`

詳細については、[相互認証中にクライアント証明書をユーザーにマッピングする](https://help.tableau.com/current/server-linux/ja-jp/ssl_mutual_mapping_username.htm)を参照してください。

#### 証明書失効リスト (CRL)

秘密キーの侵害が疑われる場合、または認証機関 (CA) が証明書を適切に発行しなかった場合、CRL の指定が必要になる場合があります。

`tsm authentication mutual-ssl configure -rf <revoke-file.pem>`