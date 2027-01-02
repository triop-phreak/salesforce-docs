---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27286aba1590199bbc039ffd2df1708a42a68ff0a80cd8e60894276a28d6a856
title: 外部のアイデンティティ ストアの構成リファレンス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ldap_config.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ldap_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 677d029e045c54733a18216438ca08ac3971f8f377cbdaaaf9a25374046ac195
description: Reference for configuring an external LDAP identity store for Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# 外部のアイデンティティ ストアの構成リファレンス

Tableau Server は、LDAP を使用した外部ディレクトリへの接続に対応しています。このシナリオでは、Tableau Server は外部 LDAP ディレクトリから Tableau Server リポジトリにユーザーをシステム ユーザーとしてインポートします。

このトピックでは、Tableau Server が対応しているすべての LDAP 関連の構成オプションについて説明します。Active Directory に接続する場合は、手動で接続を構成するのではなく、セットアップの一部として Tableau Server との LDAP 接続を自動的に構成することを強くお勧めします。「[初期ノード設定の構成](https://help.tableau.com/current/server-linux/ja-jp/config_general.htm)」を参照してください。

このリファレンスに一覧表示されているオプションは、LDAP に準拠した任意のディレクトリに使用できます。LDAP を構成したことがない場合は、ディレクトリ管理者または LDAP の専門家と協力して行ってください。

このトピックはリファレンスに関するものです。Tableau Server でユーザー情報を格納して管理する方法の詳細については、「[アイデンティティ ストア](https://help.tableau.com/current/server-linux/ja-jp/plan_identity_store.htm)」を参照してください。

## 構成方法

Tableau Server を LDAP ディレクトリに接続できるようにする構成パラメーターは、yml ファイルに格納されます。これらのファイルは、Tableau Server のさまざまなサービスによって管理および同期されます。.yml ファイルの更新は、Tableau サービス マネージャー (TSM) インターフェイスを使用して行う必要があります。

テキスト エディタを使用して yml ファイルを直接更新しないでください。適切に動作させるためには、TSM ですべての更新を管理する必要があります。

yml 構成ファイルは、キー値のペアで構成されます。たとえば、`wgserver.domain.username` というキーには、値としてユーザー名が入っています。このキーは、バインド操作中に LDAP ディレクトリの認証に使用するユーザー名を定義します。

TSM では yml キー値を設定できる 4 つの方法があります。例として `wgserver.domain.username` というキーを使用して、4 つの異なる設定方法を説明します。

- configKey キー値ペア - .yml 構成ファイルのキーを更新するには、[tsm configuration set のオプション](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm) を実行している `wgserver.domain.username` キーを更新するか、configKey エンティティの下の JSON 構成ファイルにキーを含めます。「[構成ファイルの例](https://help.tableau.com/current/server-linux/ja-jp/config_file_example.htm)」を参照してください。
    
    JSON 構成ファイルの configKey キー値ペアは、`tsm configuration set` で使用するものと同じですが、設定が異なります。このトピックでは、どちらの方法も _configKey_ と呼びます。
    
    以下で説明する configEntities およびネイティブの tsm コマンドを使用する場合とは異なり、configKey の入力は検証されません。configKey を使用してオプションを設定する場合、入力する値は参照元となる yml 構成ファイルにリテラル文字列としてコピーされます。たとえば、`true` または `false` が有効な入力であるキーの場合、configKey キー値ペアを使用してキーを構成すると、任意の文字列値を入力でき、キー用に保存されます。このような場合、無効な値は確実に LDAP 構成のエラーにつながります。
    
    configKeys を使用するのは、次に示す他の 3 つのオプション (configEntities、ネイティブの tsm コマンド、TSM Web UI) で構成を設定するオプションがない場合に限ることをお勧めします。configKeys を使用するときは、必ず値をダブルチェックして、大文字と小文字を区別するようにしてください。
- configEntities JSON - _configEntities_ JSON で `username` オプションを渡すことにより、.yml 構成ファイルを更新できます。
    
    JSON ファイルの configEntities オプションを使用して値を設定すると、値は保存される前に検証されます。値の大文字と小文字は区別されます。configEntities を使用して値を設定する方法の詳細については、「[identityStore エンティティ](https://help.tableau.com/current/server-linux/ja-jp/entity_identity_store.htm)」の例を参照してください。JSON ファイルは、[tsm settings import](https://help.tableau.com/current/server-linux/ja-jp/cli_settings_tsm.htm#TSMSet) コマンドによりインポートされます。configEntities で使用できるオプションは、すべての .yml キー値ペアの一部です。
    
    検証とは、JSON ファイル内のすべての値が有効なデータ型である場合にのみ、インポート コマンドが成功することを意味します。たとえば、`true` または `false` のみを受け入れる値に対して `no` を入力した場合は、エラーが返され、構成はインポートされません。
    
    JSON 構成ファイルは、初期構成の一部としてのみインポートできます。JSON 構成ファイルをインポートして Tableau Server を初期化した後に LDAP に変更を加える必要がある場合は、JSON ファイルをインポートし直さないでください。代わりに、可能であればネイティブの tsm コマンドを使用するか、configKeys と `tsm configuration set` を使用して、個々のキーを変更します。
- ネイティブ tsm コマンド - _ネイティブ tsm コマンド_ `[tsm user-identity-store](https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm)` で `ldapuser` オプションを渡すことにより、.ｙｍｌ 構成ファイルを更新できます。configEntities と同様に、ネイティブ tsm コマンドで入力した値は、保存する前に検証されます。
    
    .yml ファイル内のすべてのキー値ペアが、ネイティブ tsm コマンドを使用して設定できるわけではありません。
- TSM GUI — TSM GUI を使用して、セットアップ中に構成値を設定できます。Active Directory に接続していて、セットアップ中に GUI を使用して Tableau ID ストアを構成する場合は、AD の読み取りアクセス権を持つアカウントの入力を求められます。`wgserver.domain.username` キーは、認証資格情報を入力するときに設定されます。
    
    このシナリオは、Active Directory に接続している場合にのみ機能します。Tableau Server では、GUI セットアップ プロセスの一部としての任意の LDAP 構成はサポートされていません。

[Tableau のアイデンティティ ストア構成ツール](https://tagyoureit.github.io/tableau-identitystore-config-tool/)を使用して LDAP json 構成ファイルを生成することを検討してください。Tableau のアイデンティティ ストア構成ツールでは、[tsm configuration set のオプション](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm) を実行して設定できるキー/値のペアのリストも生成されます。ツール自体は Tableau ではサポートされていません。ただし、ファイルを手動で作成する代わりにこのツールで作成された JSON ファイルを使用しても、サポートされるサーバーのステータスは変わりません。

## Active Directory の構成

Tableau Server を構成して Active Directory を使用する場合は、インストールに TSM Web UI を使用することをお勧めします。TSM Web UI は、必要な入力を最小限に抑えながら Active Directory 向けに Tableau Server を構成するよう最適化されています。[初期ノード設定の構成](https://help.tableau.com/current/server-linux/ja-jp/config_general.htm)を参照してください。

## 構成リファレンス テーブル

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 15%;">
                    <col style="width: 15%;">
                    <col style="width: 20%;">
                    <col style="width: 10%;">
                    <col style="width: 161px;">
                    </colgroup><tbody>
                        <tr>
                            <th>
                                <p>configEntities オプション</p>
                                <p>(オプションでは、大文字と小文字が区別されます)</p>
                            </th>
                            <th>ネイティブの tsm コマンド</th>
                            <th>
                                <p>configKey</p>
                                <p>(tsm configuration set コマンドまたは JSON ファイルの configKeys セクションで使用)</p>
                            </th>
                            <th>シナリオ</th>
                            <th>
                                <p>注</p>
                            </th>
                        </tr>
                        <tr>
                            <td>type</td>
                            <td>N/A</td>
                            <td>wgserver.authenticate</td>
                            <td>AD、LDAP、ローカル</td>
                            <td>ユーザーの ID 情報を格納する場所。値: <code>local</code> または <code>activedirectory</code><p>LDAP サーバーに接続する場合は、<code>activedirectory</code> と入力します。</p></td>
                        </tr>
                        <tr>
                            <td>sslPort</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ssl_port</td>
                            <td>AD、LDAP</td>
                            <td>LDAP サーバーのセキュア ポートを指定します。シンプル バインドにはセキュア LDAP が推奨されます。通常 LDAPS はポート 636 です。</td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>N/A</td>
                            <td>Wgserver.domain.ldap.starttls が有効になりました。</td>
                            <td>AD、LDAP</td>
                            <td>
                                <p>値: <code>true</code> または <code>false</code></p>
                                <p>バージョン 2021.2 以降、Tableau Server が Active Directory に接続するように構成されている場合、このキーは既定で <code>true</code> に設定されています。その結果、有効な SSL/TLS 証明書が Tableau キー ストアに存在する場合、LDAP ディレクトリへのシンプル バインドが暗号化されます。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/config_encrypt_ldap.htm" class="xref">外部の LDAP アイデンティティ ストアへの暗号化チャネルの構成</a>を参照してください。</p>
                                <p>This key is set to <code>false</code> by default when Tableau Server is configured to connect to a an arbitrary (but not Active Directory) LDAP&nbsp;server.</p>
                                <p>このキーはバージョン 2021.1 で導入されました (設定はされていません)。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>port</td>
                            <td>N/A</td>
                            <td>wgserver.domain.port</td>
                            <td>AD、LDAP</td>
                            <td>LDAP サーバーの非セキュア ポートを指定するためにこのオプションを使用します。プレーン テキストは通常 389 です。</td>
                        </tr>
                        <tr>
                            <td>domain</td>
                            <td>domain</td>
                            <td>wgserver.domain.default</td>
                            <td>AD</td>
                            <td>Active Directory 環境で、Tableau Server がインストールされているドメインを指定します (例: "example.lan")。<p>Active Directory 環境ではない LDAP の場合: この値に入力した文字列は、ユーザー管理ツールの [ドメイン] 列に表示されます。任意の文字列を入力できますが、キーを空白にすることはできません。</p><p>このキーを wgserver.domain.fqdn にすると冗長です。両方のキーの値は同じにする必要があります。</p><p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection [options]</a> コマンドを使用します。</p></td>
                        </tr>
                        <tr>
                            <td>username</td>
                            <td>ldapusername</td>
                            <td>wgserver.domain.username</td>
                            <td>AD、LDAP</td>
                            <td>ディレクトリ サービスとの接続に使用するユーザー名です。<p>指定するアカウントには、ディレクトリ サービスをクエリするパーミッションが必要です。</p><p>Active Directory にはユーザー名 (<code>jsmith</code> など) を入力します。</p><p>LDAP サーバーには、接続に使用するユーザーの識別名 (DN) を入力します。たとえば、<code>"cn=jsmith,dc=example,dc=lan"</code> とします。</p><p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection [options]</a> コマンドを使用します。</p></td>
                        </tr>
                        <tr>
                            <td>password</td>
                            <td>ldappassword</td>
                            <td>wgserver.domain.password</td>
                            <td>AD、LDAP</td>
                            <td>LDAP サーバーとの接続に使用するユーザー アカウントのパスワード。<p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection [options]</a> コマンドを使用します。</p></td>
                        </tr>
                        <tr>
                            <td>directoryServiceType</td>
                            <td>N/A</td>
                            <td>wgserver.domain.directoryservice.type</td>
                            <td>AD、LDAP</td>
                            <td>接続する LDAP ディレクトリ サービスのタイプ。値: <code>activedirectory</code> または <code>openldap</code></td>
                        </tr>
                        <tr>
                            <td>kerberosPrincipal</td>
                            <td>kerbprincipal</td>
                            <td>wgserver.domain.ldap.principal</td>
                            <td>AD、LDAP</td>
                            <td>ホスト マシン上の Tableau Server のサービス プリンシパル名。keytab には、このプリンシパルに対するパーミッションがなくてはなりません。<code>/etc/krb5.keytab</code> にある既存のシステム keytab を使用しないでください。代わりに、新しいサービス プリンシパル名の登録を推奨しています。指定された keytab のプリンシパルを表示するには、<code>klist -k</code> コマンドを実行します。<a href="https://help.tableau.com/current/server-linux/ja-jp/kerberos_keytab.htm" class="xref">Keytab 要件の理解</a>を参照してください。<p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection [options]</a> コマンドを使用します。</p></td>
                        </tr>
                        <tr>
                            <td>hostname</td>
                            <td>hostname</td>
                            <td>wgserver.domain.ldap.hostname</td>
                            <td>AD、LDAP</td>
                            <td>LDAP サーバーのホスト名です。この値のホスト名または IP アドレスを入力できます。ここで指定するホストは、プライマリ ドメインのユーザー/グループ クエリに使用されます。ユーザー/グループ クエリが他のドメインにある場合、Tableau Server は DNS にクエリを実行して適切なドメイン コントローラーを識別します。<p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection [options]</a> コマンドを使用します。</p></td>
                        </tr>
                        <tr>
                            <td>membersRetrievalPageSize</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.members.retrieval.page.size</td>
                            <td>AD、LDAP</td>
                            <td>
                                <p>このオプションによって、LDAP クエリで返される結果の最大数が決まります。</p>
                                <p>たとえば、Tableau Server で 50,000 ユーザーを含む LDAP グループをインポートするというシナリオについて検討します。単一の操作でこのような多数のユーザーが含まれるインポートを試行することは、ベスト プラクティスではありません。このオプションを 1,500 に設定すると、Tableau Server は最初の応答でまず 1,500 ユーザーをインポートします。それらのユーザーが処理されたら、Tableau Server で次の1,500 ユーザーを LDAP サーバーからリクエストする、という手順です。</p>
                                <p>このオプションは、お使いの LDAP サーバーの要件に対応する場合にのみ変更することをお勧めします。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.connectionpool.enabled</td>
                            <td>AD、LDAP</td>
                            <td>このオプションを <code>true</code> に設定すると、Tableau Server は LDAP サーバーにクエリを送信するときに同じ接続を再利用しようとします。この動作によって、新規リクエストごとに LDAP サーバーで再認証を行うオーバーヘッドを軽減することができます。接続プールは、シンプル バインドおよび TSL/SSL バインドによる接続でのみ機能します。接続プールは、GSSAPI バインド接続ではサポートされていません。</td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>N/A</td>
                            <td>wgserver.domain.accept_list</td>
                            <td>AD</td>
                            <td>Tableau Server からセカンダリ アクティブ ディレクトリ ドメインへの接続を許可します。セカンダリ ドメインはユーザーが同期するときに Tableau Server が接続するドメインですが、Tableau Server はインストールされていません。Tableau Server が他の Active Directory ドメインに確実に接続できるようにするには TSM で <code>wgserver.domain.accept_list</code> オプションを設定して信頼されるドメインを指定する必要があります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm#wgserver-domain-acceptlist" class="xref">wgserver.domain.accept_list</a>を参照してください。</td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>N/A</td>
                            <td>
                                <p>wgserver.domain.whitelist</p>
                            </td>
                            <td>AD</td>
                            <td>
                                <p><strong>重要: </strong>バージョン 2020.4.0 で非推奨になりました。代わりに wgserver.domain.accept_list を使用してください。</p>
                                <p>Tableau Server からセカンダリ アクティブ ディレクトリ ドメインへの接続を許可します。セカンダリ ドメインはユーザーが同期するときに Tableau Server が接続するドメインですが、Tableau Server はインストールされていません。Tableau Server が他の Active Directory ドメインに確実に接続できるようにするには TSM で <code>wgserver.domain.whitelist</code> オプションを設定して信頼されるドメインを指定する必要があります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm#wgserver-domain" class="xref">wgserver.domain.whitelist</a>を参照してください。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>kerberosConfig</td>
                            <td>
                                <p>kerbconfig</p>
                            </td>
                            <td>ダイレクト マッピングなし</td>
                            <td>AD、LDAP</td>
                            <td>
                                <p>ローカル コンピューター上の Kerberos 構成ファイルのパス。Active Directory にインストールしている場合、ドメインで結合したコンピューターにある可能性がある既存の Kerberos 構成ファイルや keytab ファイルを使用することは推奨されていません。<a href="https://help.tableau.com/current/server-linux/ja-jp/plan_identity_store.htm" class="xref">アイデンティティ ストア</a>を参照してください。</p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>kerberosKeytab</td>
                            <td>kerbkeytab</td>
                            <td>ダイレクト マッピングなし</td>
                            <td>AD、LDAP</td>
                            <td>
                                <p>ローカル コンピューター上の Kerberos keytab ファイルのパス。Tableau Server サービス専用のキーで keytab ファイルを作成し、この keytab ファイルをコンピューター上の他のアプリケーションと共有しないことが推奨されます。たとえば、Linux では <code class="highlighter-rouge">/var/opt/tableau/keytab</code> ディレクトリに keytab ファイルを配置することができます。</p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>nickname</td>
                            <td>N/A</td>
                            <td>wgserver.domain.nickname</td>
                            <td>AD、LDAP</td>
                            <td>
                                <p>ドメインのニックネーム。これは Windows/Active Directory 環境の NetBIOS 名としても参照されます。すべての LDAP エンティティに <code>nickname</code> オプションが必要です。値を NULLにすることはできません。組織でニックネームや NetBIOS 名が不要な場合は、ブランク キーを渡します (例: <code>""</code>)。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>root</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.root</td>
                            <td>LDAP</td>
                            <td>LDAP ルートでドメイン コンポーネントを使用しない場合、またはより複雑なルートを指定する必要がある場合には、LDAP ルートの設定が必要です。"o=my,u=root" の形式を使用します。たとえば、<code>example.lan</code> ドメインのルートは <code>"o=example,u=lan"</code> となります。</td>
                        </tr>
                        <tr>
                            <td>serverSideSorting</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.server_side_sorting</td>
                            <td>LDAP</td>
                            <td>クエリ結果をサーバー側で並べ替えるように LDAP サーバーを構成しているかどうかを示します。お使いの LDAP&nbsp;サーバーがサーバー側の並べ替えをサポートしている場合は、このオプションを <code>true</code> に設定します。LDAP&nbsp;サーバーがこれをサポートしているかどうかが不明な場合は、構成でエラーが発生する可能性があるため <code>false</code> と入力します。</td>
                        </tr>
                        <tr>
                            <td>rangeRetrieval</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.range_retrieval</td>
                            <td>LDAP</td>
                            <td>リクエストに対するクエリ結果の範囲を返すように LDAP サーバーを構成しているかどうかを示します。これは、多数のユーザーが含まれるグループが一度にではなく小分けにしてリクエストされることを意味します。範囲取得をサポートする LDAP サーバーは、クエリが大きい場合により良いパフォーマンスを発揮します。お使いの LDAP&nbsp;サーバーが範囲取得をサポートしている場合は、このオプションを <code>true</code> に設定します。LDAP&nbsp;サーバーがこれをサポートしているかどうかが不明な場合は、構成でエラーが発生する可能性があるため <code>false</code> と入力します。</td>
                        </tr>
                        <tr>
                            <td>bind</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.bind</td>
                            <td>LDAP</td>
                            <td>ディレクトリ サービスへの通信を保護する方法。Kerberos で LDAP サーバーに接続しているのでなければ、LDAP には「<code class="highlighter-rouge">simple</code>」と入力してください。Kerberos には、「<code class="highlighter-rouge">gssapi</code>」と入力します。</td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.domain_custom_ports</td>
                            <td>LDAP</td>
                            <td>
                                <p class="note"><strong>注</strong>: このキーは、Tableau Server on Linux でのみサポートされます。</p>
                                <p>子ドメインとその LDAP ポートをマッピングできます。ドメインとポートはコロン (:) で区切られ、ドメインとポートのペア間は <code>FQDN1:port,FQDN2:port</code> の形式のようにコンマ (,) で区切られます。</p>
                                <p>例: <code>tsm configuration set -k wgserver.domain.ldap.domain_custom_ports -v childdomain1.lan:3269,childdomain2.lan:3269,childdomain3.lan:389</code></p>
                            </td>
                        </tr>
                        <tr>
                            <td>distinguishedNameAttribute</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.dnAttribute</td>
                            <td>LDAP</td>
                            <td>
                                <p>ユーザーの識別名を格納する属性です。この属性はオプションですが、LDAP クエリのパフォーマンスが大きく向上します。</p>
                                <p class="note"><b>重要</b>: 初期構成の一部としてこのオプションを設定しないでください。このオプションは、LDAP の全体的な機能を検証した後にのみ設定します。このキーを設定する前に、組織内で dnAttribute を設定する必要があります。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>groupBaseDn</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.group.baseDn</td>
                            <td>LDAP</td>
                            <td>
                                <p>グループに代替ルートを指定します。たとえば、グループの全員が「groups」と呼ばれるベース組織に保存されている場合は、<code>"o=groups"</code> と入力します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>classnames</td>
                            <td>wgserver.domain.ldap.group.classnames</td>
                            <td>LDAP</td>
                            <td>
                                <p>既定では、Tableau Server は「group」、「groupOfNames」、または「groupOfURLs」を検索します。お使いの LDAP グループ オブジェクトが既定のクラス名に適合しない場合、この値を設定することでデフォルトを上書きします。コンマで区切って複数のクラス名を入力できます。</p>
                                <p>グループ名にカンマが含まれる場合は、バックスラッシュ (\) でエスケープする必要があります。たとえば、グループ名が <code>groupOfNames, top</code> の場合は、<code>"groupOfNames\, top"</code> と入力します。</p>
                                <p>Tableau の LDAP 実装では、LDAP オブジェクトはユーザーまたはグループとして解釈されます。したがって、最も具体的なクラス名を入力するようにしてください。ユーザーとグループの間でクラス名が重複すると、競合が発生する可能性があります。</p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetGroupMap" class="xref">tsm user-identity-store set-group-mappings [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>groupBaseFilter</td>
                            <td>basefilter</td>
                            <td>wgserver.domain.ldap.group.baseFilter</td>
                            <td>LDAP</td>
                            <td>
                                <p>Tableau Server のユーザー グループが使用するように設定するフィルターです。オブジェクト クラス属性および組織単位属性を指定する場合があります。例:</p>
                                <p><code>"(&amp;(objectClass=groupofNames)(ou=Group))"</code>
                                </p>
                                <p><code>"(&amp;(objectClass=inetOrgPerson)(ou=People))"</code> が LDAP 実装で機能しない場合は、Tableau ユーザーベースに対して機能する基本フィルターを指定します。</p>
                                <p>これは必須のキーです。空白にすることはできません。</p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetGroupMap" class="xref">tsm user-identity-store set-group-mappings [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>groupName</td>
                            <td>groupname</td>
                            <td>wgserver.domain.ldap.group.name</td>
                            <td>LDAP</td>
                            <td>
                                <p>LDAP サーバーのグループ名に対応する属性です。</p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetGroupMap" class="xref">tsm user-identity-store set-group-mappings [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>groupEmail</td>
                            <td>groupEmail</td>
                            <td>wgserver.domain.ldap.group.email</td>
                            <td>LDAP</td>
                            <td>
                                <p>LDAP サーバーのグループの電子メール アドレスに対応する属性です。</p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetGroupMap" class="xref">tsm user-identity-store set-group-mappings [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>groupDescription</td>
                            <td>description</td>
                            <td>wgserver.domain.ldap.group.description</td>
                            <td>LDAP</td>
                            <td>
                                <p>LDAP サーバーのグループの説明に対応する属性です。</p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetGroupMap" class="xref">tsm user-identity-store set-group-mappings [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>member</td>
                            <td>member</td>
                            <td>wgserver.domain.ldap.group.member</td>
                            <td>LDAP</td>
                            <td>
                                <p>グループに含まれるユーザーの識別名のリストを含む LDAP 属性を指定します。</p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetGroupMap" class="xref">tsm user-identity-store set-group-mappings [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.group.memberURL</td>
                            <td>LDAP</td>
                            <td>動的なグループに LDAP クエリを格納する LDAP 属性の名前を指定します。</td>
                        </tr>
                        <tr>
                            <td>userBaseDn</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.user.baseDn</td>
                            <td>LDAP</td>
                            <td>ユーザーに代替ルートを指定します。たとえば、すべてのユーザーが「users」と呼ばれるベース組織に保存されている場合は、<code>"o=users"</code> と入力します。</td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>classnames</td>
                            <td>wgserver.domain.ldap.user.classnames</td>
                            <td>LDAP</td>
                            <td>
                                <p>既定では、Tableau Server が「user」および「inetOrgPerson」の文字列を含む LDAP ユーザー オブジェクト クラスを探します。お使いの LDAP ユーザー オブジェクトが既定のクラス名に適合しない場合、この値を設定することでデフォルトを上書きします。コンマで区切って複数のクラス名を入力できます。例: <code>"userclass1, userclass2"</code>。</p>
                                <p>ユーザー名にカンマが含まれる場合は、バックスラッシュ (\) でエスケープする必要があります。たとえば、名前が <code>Names, top</code> の場合は、<code>"Names\, top"</code> と入力します。</p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>userBaseFilter</td>
                            <td>basefilter</td>
                            <td>wgserver.domain.ldap.user.baseFilter</td>
                            <td>LDAP</td>
                            <td>
                                <p>Tableau Server のユーザーが使用するように設定するフィルターです。オブジェクト クラス属性および組織単位属性を指定する場合があります。</p>
                                <p>例:</p>
                                <p><code>"(&amp;(objectClass=inetOrgPerson)(ou=People))"</code>
                                </p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>userUsername</td>
                            <td>ldapusername</td>
                            <td>wgserver.domain.ldap.user.username</td>
                            <td>LDAP</td>
                            <td>
                                <p>LDAP サーバーのユーザー名に該当する属性です。</p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>userDisplayName</td>
                            <td>displayname</td>
                            <td>wgserver.domain.ldap.user.displayname</td>
                            <td>LDAP</td>
                            <td>
                                <p>LDAP サーバーのユーザーの表示名に該当する属性です。</p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>userEmail</td>
                            <td>email</td>
                            <td>wgserver.domain.ldap.user.email</td>
                            <td>LDAP</td>
                            <td>
                                <p>LDAP サーバーのユーザーのメール アドレスに該当する属性です。</p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>userCertificate</td>
                            <td>certificate</td>
                            <td>wgserver.domain.ldap.user.usercertificate</td>
                            <td>LDAP</td>
                            <td>
                                <p>LDAP サーバーのユーザーの証明書に該当する属性です。</p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>thumbnail</td>
                            <td>wgserver.domain.ldap.user.thumbnail</td>
                            <td>LDAP</td>
                            <td>
                                <p>LDAP サーバーのユーザーのサムネイル画像に該当する属性です。</p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>userJpegPhoto</td>
                            <td>jpegphoto</td>
                            <td>wgserver.domain.ldap.user.jpegphoto</td>
                            <td>LDAP</td>
                            <td>
                                <p>LDAP サーバーのユーザー プロフィール画像に該当する属性です。</p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>memberOf</td>
                            <td>memberof</td>
                            <td>wgserver.domain.ldap.user.memberof</td>
                            <td>LDAP</td>
                            <td>
                                <p>ユーザーがメンバーになっているグループです。</p>
                                <p>ネイティブの tsm コマンド: <a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings [options]</a> コマンドを使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>groupClassNames</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.group.classnames</td>
                            <td>LDAP</td>
                            <td>
                                <p>既定では、Tableau Server は「group」、「groupOfNames」、または「groupOfURLs」を検索します。お使いの LDAP グループ オブジェクトが既定のクラス名に適合しない場合、この値を設定することでデフォルトを上書きします。</p>
                                <p>configEntities の場合:このオプションは、各 クラスを引用符で囲み、コンマ (スペースなし) で区切り、括弧内で囲む必要がある文字列のリストを受け取ります。例: <code>["basegroup","othergroup"]</code>。</p>
                                <p>configKey の場合: 各クラスをコンマ (スペースなし) で区切り、二重引用符で囲んで入力します。例: <code>"basegroup,othergroup”</code>。</p>
                            </td>
                        </tr>
                        <tr>
                            <td>userClassNames</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.user.classnames</td>
                            <td>LDAP</td>
                            <td>
                                <p>既定では、Tableau Server が「user」および「inetOrgPerson」の文字列を含む LDAP ユーザー オブジェクト クラスを探します。お使いの LDAP ユーザー オブジェクトが既定のクラス名に適合しない場合、この値を設定することでデフォルトを上書きします。</p>
                                <p>configEntities の場合:このオプションは、各 クラスを引用符で囲み、コンマ (スペースなし) で区切り、括弧内で囲む必要がある文字列のリストを受け取ります。例: <code>["userclass1",userclass2”]</code>。</p>
                                <p>configKey の場合: 各クラスをコンマ (スペースなし) で区切り、二重引用符で囲んで入力します。例: <code>"userclass1,userclass2”</code>。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### 計算済みの configKeys

以下の Kerberos 関連の configKeys が計算され、複数の環境入力に従って設定されます。このため、configKeys は ネイティブの tsm コマンドや configEntities で設定する必要があります。これらの configKeys を手動で設定しようとしないでください。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 34%;">
                    <col style="width: 33%;">
                    <col style="width: 33%;">
                    </colgroup><tbody>
                        <tr>
                            <th>計算済みの configKeys</th>
                            <th>ネイティブの TSM コマンドを使用するには:</th>
                            <th>configEntity json を使用する場合:</th>
                        </tr>
                        <tr>
                            <td>
                                <p>wgserver.domain.ldap.kerberos.conf,</p>
                                <p>cfs.ldap.kerberos.conf</p>
                            </td>
                            <td>
                                <p>Kerberos 構成ファイルの場所を、<a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection [options]</a> コマンドの<code>kerbconfig</code> オプションで設定します。</p>
                            </td>
                            <td style="color: #000000;">Kerberos 構成ファイルの場所を、<code>kerberosConfig</code> configEntity オプションで設定します。</td>
                        </tr>
                        <tr>
                            <td>
                                <p>wgserver.domain.ldap.kerberos.keytab,</p>
                                <p>cfs.ldap.kerberos.keytab</p>
                            </td>
                            <td>Kerberos キータブ ファイルの場所を、<a href="https://help.tableau.com/current/server-linux/ja-jp/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection [options]</a> コマンドの<code>kerbkeytab</code> オプションで設定します。</td>
                            <td style="color: #000000;">Kerberos キータブ ファイルの場所を、<code>kerberosKeytab</code> configEntity オプションで設定します。</td>
                        </tr>
                    </tbody>
                </table>

### サポート対象外の configKeys

参照元となる .yml 構成ファイルには、サポート対象外の configKeys がいくつか存在します。以下のキーは標準の展開向けではありません。これらのキーを構成しないようにしてください。

- wgserver.domain.ldap.kerberos.login
- wgserver.domain.ldap.guid
- Wgserver.domain.fqdn: このキーを wgserver.domain.default にすると冗長です。両方のキーの値は同じにする必要があります。値が wgserver.domain.default と一致しない場合にのみ、wgserver.domain.fqdn を更新します。