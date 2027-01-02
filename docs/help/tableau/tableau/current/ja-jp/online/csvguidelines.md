---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 741b664f9bdbc21f8caa480617a8425163235e5cb3be8318fb23c5bdd462dfaf
title: CSV インポート ファイルのガイドライン
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/csvguidelines.md
canonical_url: https://help.tableau.com/current/online/ja-jp/csvguidelines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1a8f4f73dc97937937d1c14a4c4c0a4042f2454c0a575ed6bfdb4b9aad5c1a6
description: CSV file format guidelines for bulk importing users into Tableau Cloud and Tableau Cloud Manager, with required columns.
---
[メイン コンテンツに進む](#main-content)

# CSV インポート ファイルのガイドライン

ユーザー情報を格納したコンマ区切りの値 (CSV) ファイルを作成し、それをインポートすることによって、ユーザーを一括で追加できます。CSV ファイルには、ライセンス レベルやパブリッシュ アクセスなど、インポートと同時にユーザーに適用する属性を含めることができます。

このトピックでは、CSV ファイル自体の詳細について説明します。CSV を使用してユーザーをインポートするには、次の方法があります。

- サイトの管理ページを使用します。詳細については、「[ユーザーのインポート](https://help.tableau.com/current/online/ja-jp/users_import.htm)」を参照してください。
- `tabcmd` ユーティリティを使用します。詳細については、「[createsiteusers filename.csv](https://help.tableau.com/current/online/ja-jp/tabcmd_cmd.htm#idd1b7729f-dd20-475a-96f6-17fcd2577894)」を参照してください。
- Tableau Cloud Manager を使用します。詳細については、「[Tableau Cloud Manager でのユーザーの管理](https://help.tableau.com/current/online/ja-jp/cloud_manager_users.htm)」を参照してください。

## CSV ファイル形式の要件

ユーザーをインポートするための CSV ファイルには、次の書式要件があります。

- 列の見出しはありません。Tableau Cloudファイル内の各行を 1 人のユーザーと見なします。
- バイト オーダー マーク (BOM) 付きの UTF-8 形式は、サイトにインポートする場合にのみサポートされます。Tableau Cloud Manager にインポートする場合は、UTF-8 形式を使用し、ファイルから BOM を削除してください。
    - BIG-5 などの文字エンコーディングは UTF-8 に変換する必要があります。この操作を行うには、テキスト エディターでファイルを開き、\[名前を付けて保存\] コマンドを使用します。
    - `@` 文字がドメイン セパレーター以外の**ユーザー名**フィールドに存在する場合は、16 進形式 (`\0x40`) にする必要があります。たとえば、`user@fremont@mycompany.com` は `user\0x40fremont@mycompany.com` にする必要があります。

## CSV ファイルの必須の列構造

ファイルにはヘッダー行を含めないでください。すべての列に入力する必要はありませんが、すべてのコンマ区切り記号をそのまま含めることによって、必須の列構造を保持する必要があります。

列構造は、製品やインポート ツールによって異なります。環境に適した構造を使用していることを確認します。

- **Tableau Cloud:** ユーザー名、パスワード、表示名、ライセンス レベル、管理者レベル、パブリッシュ機能、メール アドレス
- **Tableau Cloud Manager (TCM) を使用する Tableau Cloud:** テナントまたはサイト URI、ユーザー名、パスワード、表示名、ライセンス レベル、管理者レベル、パブリッシュ機能、メール アドレス、認証タイプ
- **Tableau Server:** ユーザー名、パスワード、表示名、ライセンス レベル、管理者レベル、パブリッシュ権限、メール アドレス
- **アイデンティティ プールを使用する Tableau Server:** ユーザー名、パスワード、表示名、ライセンス レベル、管理者レベル、パブリッシュ機能、メール アドレス、アイデンティティ プール名、識別子

各列に指定できる値の詳細については、以下の「列の詳細」セクションを参照してください。

> [!WARNING]
> 
> **重要:** 列の順序には重要な意味があります。列のコンテンツに関係なく、最初の列はユーザー名、2 番目の列はパスワード、3 番目の列は表示名などと表示されます。フィールドの値を省略する場合でも、フィールドのコンマ区切り記号は含める必要があります。

## Tableau Cloud CSV の列の詳細

CSV ファイルにユーザー名の値 (メールアドレス) のみが含まれる場合、そのユーザーはメールでサイトへの招待状を受け取ります。ユーザーはサイトを結合してアカウントを作成できますが、管理者がアカウント (表示名、ライセンス レベルなど) を構成するまでアカウントはライセンスなしのままとなります。サイト上のユーザーのメール アドレスは、ユーザーが初めてログインするまで、サイトで先頭にピリオド (`.user@domain.com` など) を付けて表示されることがあります。

CSV ファイルの列構造: _username, password, display name, license level, administrator level, publishing capability, email address_

### 列の詳細

空白のままの列は、列構造を保持するためにコンマで区切る必要があります。

**Username:** _必須_。ユーザーのメール アドレス。

**Password:** _無視されます_。ベスト プラクティスとして、この列は空白のままにします。

- 新規ユーザーは、Tableau Cloud に初めてサインインする際にパスワードと表示名を選択する必要があります。ユーザーがすでに Tableau アカウントを持っている場合は、パスワードもすでに設定されているはずです。

**Display name:** _無視されます_。ベスト プラクティスとして、この列は空白のままにします。

**License level:** **Creator**、**Explorer**、**Viewer**、または**Unlicensed**のいずれかです。空白にした場合、ライセンス レベルは「Unlicensed」になります。

**Administrator level:** **Site**または**None**のいずれかです。空白にした場合、管理者レベルは「None」になります。

- Site = サイト管理者、None = 管理者ではない、を示します。
- **注**: Cloud は、Tableau Cloud Manager を使用する場合にのみ関連値となります。詳細については、「[Tableau Cloud Manager でのユーザーの管理](https://help.tableau.com/current/online/ja-jp/cloud_manager_users.htm)」を参照してください。

**Publishing capability:** **Yes/True/1** または **No/False/0** のいずれかです。空白にすると、パブリッシュ機能は false になります。

- ライセンス レベルが Creator の場合、パブリッシュ機能は Yes/True/1 である必要があります。
- ライセンス レベルが Explorer の場合、パブリッシュ機能の値によって Explorer (パブリッシュ可能) と Explorer のサイト ロールが区別されます。
- ライセンス レベルが Viewer またはライセンスなしの場合、この列の値に関係なく、ユーザーはパブリッシュすることはできません。

**Email address:** 2025 年 7 月 (Tableau 2025.2) 以降、ユーザー名と異なる場合はメール アドレスを指定します。メール アドレスは通知目的のみで使用されます。メール アドレスの値が指定されていない場合、Tableau Cloud は必須のユーザー名フィールドの値を使用して通知を送信します。セキュリティ上の理由から、1 つのサイトのみに属しているユーザーのメール アドレスだけを指定できます。  

### TCM を使用しない認証タイプ

Tableau Cloud Manager を使用していない場合、アップロード時に設定できる既定の認証タイプは 1 つだけです。個々のユーザーの認証タイプは、後で変更できます。

- Tableau Cloud で CSV ファイルを直接アップロードする場合、ファイルをインポートするときに認証タイプを指定すると、そのタイプはインポートされたすべてのユーザーに適用されます。
- `tabcmd` を使用してユーザーをインポートする場合、アップロード時に CSV ファイル内のすべてのユーザーに適用される認証タイプとサイト ロールを設定します。詳細については、「[createsiteusers filename.csv](https://help.tableau.com/current/online/ja-jp/tabcmd_cmd.htm#idd1b7729f-dd20-475a-96f6-17fcd2577894)」を参照してください。

アップロード時にユーザーごとに特定の認証タイプを設定するには、Tableau Cloud Manager を使用する必要があります。詳細については、「[Tableau Cloud Manager でのユーザーの管理](https://help.tableau.com/current/online/ja-jp/cloud_manager_users.htm)」を参照してください。

### Tableau Cloud の CSV の構造例

> [!TIP]
> 
> **ヒント:** 構造は、`username, password, display name, license level, administrator level, publishing capability, email address` のようにし、列が空白のままの場合は、コンマの間に何も入れないでください。

以下の例は Explorer (パブリッシュ可能) サイトロールを付与されているが、サイト管理者ではなく、適切なコンテンツパーミッションが付与されているプロジェクトに対してパブリッシュ可能なユーザーを示しています。

user1@domain.com,,,Explorer,None,true,user1@domain2.com

管理者レベル列を変更することで、次のユーザーをサイト管理者 Explorer サイト ロールのあるサイト管理者としてインポートできます。

adminuser@domain.com,,,Explorer,Site,true,adminuser@domain2.com

## TCM CSV の列の詳細

CSV ファイルにユーザー名 (メールアドレス) 値のみが含まれる場合、そのユーザーはメールでサイトへの招待状を受け取ります。ユーザーはサイトを結合してアカウントを作成できますが、管理者がアカウント (表示名、ライセンス レベルなど) を構成するまでアカウントはライセンスなしのままとなります。

空白のままの列は、列構造を保持するためにコンマで区切る必要があることに注意してください。

CSV ファイルの列構造: `tenant or site URI, username, password, display name, license level, administrator level, publishing capability, authentication type`

### 列の詳細

**Tenant or site URI:** テナントまたはサイトの統一資源識別子。

**Username:** _必須_。ユーザーのメール アドレス。

**Password**: _無視されます_。ベスト プラクティスとして、この列は空白のままにします。

- 新規ユーザーは、Tableau Cloud に初めてサインインする際にパスワードと表示名を選択する必要があります。ユーザーがすでに Tableau アカウントを持っている場合は、パスワードもすでに設定されているはずです。

**Display name**: _無視されます_。ベスト プラクティスとして、この列は空白のままにします。

**License level:** サイトでは、**Creator**、**Explorer**、**Viewer**、または**Unlicensed**のいずれかです。空白にした場合、ライセンス レベルは「Unlicensed」になります。

**Administrator level:** **Site**、**Cloud**、または**None**のいずれかです。空白にした場合、管理者レベルは「None」になります。

- Site= サイト管理者、None = 管理者でない、Cloud = Cloud 管理者、を示します。

**Publishing capability:** サイトでは、**True** または **False** のいずれかです。空白にすると、パブリッシュ機能は false になります。

- ライセンス レベルが Creator の場合、パブリッシュ機能は True である必要があります。
- ライセンス レベルが Explorer の場合、パブリッシュ機能の値によって Explorer (パブリッシュ可能) と Explorer のサイト ロールが区別されます。
- ライセンス レベルが Viewer またはライセンスなしの場合、この列の値に関係なく、ユーザーはパブリッシュすることはできません。

**Authentication type:** テナントまたはサイトにアクセスするためのユーザー認証タイプ。**Google**、**OpenID**、**Salesforce**、**SAML**、**TableauIDWithMFA**、または**既定**のいずれかです。

### TCM CSV の構造例

> [!TIP]
> 
> **ヒント:** 構造は、`tenant or site URI, username, password, display name, license level, administrator level, publishing capability, authentication type` のようにし、列が空白のままの場合は、コンマの間に何も入れないでください。

次の例は、Tableau Cloud Manager で Cloud 管理者ロールが付与され、MFA を使用した Tableau を使用して認証するユーザーを示しています。

TCM,cloudadminuser@domain.com,,,,Cloud,,TableauIDWithMFA

Tableau Cloud Manager で別の認証タイプが設定されている場合は、認証列を変更することで、以下のように別の認証タイプのユーザーをインポートできます。

TCM,cloudadminuser@domain.com,,,,Cloud,,Salesforce

次の例では、多要素認証を備えた Tableau で Explorer (パブリッシュ可能) サイト ロールを持つユーザーをインポートできます。

MySite,user1@domain.com,,,Explorer,None,True,TableauIDWithMFA

## CSV 設定とサイト ロール

ユーザーのライセンスレベル、管理者、およびパブリッシュ設定が、ユーザーのサイトロールがインポート プロセス中にどのように設定されるかを決定します。次に、サイト ロールを CSV に取り込む方法を示します。

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 30%;">
                    <col style="width: 30%;">
                    <col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td style="font-weight: bold;">サイト ロール</td>
                            <td style="font-weight: bold;">License level</td>
                            <td style="font-weight: bold;">Administrator level</td>
                            <td style="font-weight: bold;">Publishing capability</td>
                        </tr>
                        <tr>
                            <td>
                                <p><b>Cloud 管理者</b>
                                </p>
                                <p><i>このロールは、Tableau Cloud Manager へのサインイン中 (特定のサイトにサインインしていないとき) に、ユーザーをインポートする場合にのみ有効です。</i>
                                </p>
                            </td>
                            <td>ライセンスなし</td>
                            <td>Cloud</td>
                            <td>False</td>
                        </tr>
                        <tr>
                            <td>
                                <p><b>サイト管理者 Creator</b> または<b>サイト管理者 Explorer</b></p>
                                <p><i>これらのロールは、特定のサイトへのサインイン中にユーザーをインポートする場合にのみ有効です。</i>
                                </p>
                            </td>
                            <td>Creator または Explorer</td>
                            <td>Site</td>
                            <td>True</td>
                        </tr>
                        <tr>
                            <td><b>Creator</b>
                            </td>
                            <td>Creator</td>
                            <td>なし</td>
                            <td>True</td>
                        </tr>
                        <tr>
                            <td><b>Explorer (パブリッシュ可能)</b>
                            </td>
                            <td>Explorer</td>
                            <td>なし</td>
                            <td>True</td>
                        </tr>
                        <tr>
                            <td><b>Explorer</b>
                            </td>
                            <td>Explorer</td>
                            <td>なし</td>
                            <td>False</td>
                        </tr>
                        <tr>
                            <td><b>Viewer</b>
                            </td>
                            <td>Viewer</td>
                            <td>なし</td>
                            <td>False</td>
                        </tr>
                        <tr>
                            <td><b>ライセンスなし</b>
                            </td>
                            <td>ライセンスなし</td>
                            <td>なし</td>
                            <td>False</td>
                        </tr>
                    </tbody>
                </table>