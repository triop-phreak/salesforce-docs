---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 55b2bfd3e328b20c0e8bb806bfc7d617420eb6436f8ba2398ccec42922216e56
title: ユーザーの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/usermanagement-manage.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/usermanagement-manage
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b61f9414fc93517f55a1d574ad73297e2c3017ed55b2ffe9500e89bcddd05b4b
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# ユーザーの管理

このトピックは ​[Anypoint Platform インテグレーション](https://docs.mulesoft.com/rpa-home/anypoint-migration-overview)​の影響を受けます。

Anypoint アカウントを使用して RPA Manager にログインする場合は、 [Anypoint アクセス管理のドキュメント](https://docs.mulesoft.com/access-management/)​を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">組織の最初のシステム管理者には、他のすべてのユーザーを作成する責任があります。この作業は、自分で行うか、またはシステム管理者権限を付与したユーザーを作成して、そのユーザーに委任できます。</td></tr></tbody></table>

RPA Manager、RPA Recorder、RPA Builder のユーザーを管理します。

- ユーザーを作成および削除します。
- ユーザーの個人データを編集します。
- ユーザーが特定のモジュールで作業し、RPA Builder と RPA Recorder にアクセスして、プロセスプロジェクトの責任を引き受けることができるようにするための権限やロールをユーザーに割り当てます。
- プロセスチームにユーザーを割り当てます。

## [](#始める前に)始める前に

- テナント管理者を最初に作成してから、他のユーザーを作成します。
- テナント管理者ではない場合は、​[必要な権限を割り当ててもらうように](#assign-privileges-to-a-user)​システム管理者に要求してください。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>アクション</strong></th>
<th class="tableblock halign-left valign-top"><strong>必要な権限</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>User Management</strong>​ モジュールを開く</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">User Management Open (User Management のオープン)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーを作成、編集、ライセンス付与、削除する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">User Management Administration (User Management の管理)</p></td>
</tr>
</tbody>
</table>

## [](#ユーザーを作成する)ユーザーを作成する

ユーザーを作成して、従業員が RPA Manager、RPA Recorder、RPA Builder にアクセスできるようにします。ユーザーを作成すると、ワンタイムパスワードが記載されたメールが RPA Manager から新規ユーザーに送信されます。新規ユーザーは、メールに記載されている有効期限内に RPA Manager にログインして、新しいパスワードを設定する必要があります。

1. **User Management**​ モジュールの ​**\[ユーザー\]**​ ビューを開きます。
2. **\[作成\]**​ をクリックします。
3. ​**\[新規ユーザーを作成\]**​ フォームに入力します。
    
    - **Login Name (ログイン名)**​:
        
        ユーザーが RPA Manager にログインするための名前。作成後は、ログイン名を変更することはできません。
    - **Time Zone (タイムゾーン)**​:
        
        ユーザーのタイムゾーン。 特に指定のない限り、すべての時間はユーザーのタイムゾーンで表示されます。
    - **Available/Assigned Roles/Privileges (使用可能な/割り当て済みロール/権限)**​:
        
        ユーザーに割り当てる、またはユーザーから削除するロールまたは権限をクリックします。
4. **\[保存\]**​ をクリックします。

## [](#assign-privileges-to-a-user)ユーザーに権限を割り当てる

ユーザーが RPA Manager のモジュールを表示して使用するためには、権限が必要です。これにより、モジュールへのアクセスを承認されたユーザーのみに限定できます。ユーザーへの権限の割り当ては、新規ユーザーの作成時に、または後で既存ユーザーを編集することで行うことができます。

1. **User Management**​ モジュールの ​**\[ユーザー\]**​ ビューを開きます。
2. ヘッダーバーの ​**\[作成\]**​ をクリックして新規ユーザーを作成するか、または編集するユーザーのパネルで ​**\[編集\]**​ (​![紙とペンの記号](/mulesoft/current/ja-jp/rpa-manager/_images/edit-icon.png)​) をクリックします。
3. **\[\[新規\]ユーザーの<\[作成,編集\]>\]**​ フォームで、​**\[使用可能な権限\]**​ 選択リストまで下にスクロールします。
4. ユーザーに割り当てる権限をクリックします。
5. 上のステップを繰り返して、ユーザーに必要な権限をすべて割り当てます。
6. **\[保存\]**​ をクリックします。

## [](#ユーザーのプロセス割り当ての変更)ユーザーのプロセス割り当ての変更

プロジェクトを編集してプロジェクトチームにユーザーを追加する代わりに、ユーザーの複数のプロジェクト割り当てを一度に変更できます。

1. **User Management**​ モジュールの ​**\[ユーザー\]**​ ビューを開きます。
2. プロジェクトの割り当てを変更するユーザーのパネルで、​**\[プロジェクトを割り当て\]**​ (​![プロセス図の記号](/mulesoft/current/ja-jp/rpa-manager/_images/assignproject-icon.png)​) をクリックします。

**\[プロジェクトを割り当て\]**​ ビューに、ユーザーがプロセスチームの一員であるすべてのプロセスのリストが表示されます。

変更後のユーザーの責任を反映するように、割り当てられているプロジェクトの権限を変更する手順は、次のとおりです。

1. **\[プロジェクトを割り当て\]**​ ビューの各プロセスで、ユーザーに権限を付与するフェーズのチェックボックスをオンにします。
2. **\[保存\]**​ をクリックします。

プロジェクトマネージャーの権限は変更できません。プロジェクトマネージャーは、常にすべてのフェーズの権限を持ちます。

テーブルには高度な権限は表示されません。これらの権限は、プロセスを次のフェーズに移行するために必要になる場合があります。これらの権限を変更するには、​**Process Automation**​ モジュールの ​**\[プロセス管理\]**​ ビューで​[プロセスデータシートを編集します](https://docs.mulesoft.com/jp/rpa-manager/processautomation-manage#edit-an-automation-project)​。

プロセスチームをサポートするために追加のプロセスをユーザーに割り当てる手順は、次のとおりです。

1. **\[プロセスを割り当て\]**​ ビューの ​**\[プロセスを選択\]**​ ドロップダウンからプロセスを選択します。
2. **\[プロセスリスト\]**​ テーブルの追加されたプロセスの行で、ユーザーが作業するすべてのフェーズのチェックボックスをオンにします。
3. **\[保存\]**​ をクリックします。

プロセスチームからユーザーを削除する手順は、次のとおりです。

1. **\[プロセスを割り当て\]**​ ビューで、ユーザーから削除する各プロセスの ​**\[削除\]**​ (​![ごみ箱の記号](/mulesoft/current/ja-jp/rpa-manager/_images/delete-icon.png)​) をクリックします。
2. **\[保存\]**​ をクリックします。

プロジェクトマネージャーとプロジェクトオーナーは削除できません。これらを変更するには、​**Process Automation**​ モジュールの ​**\[プロセス管理\]**​ ビューで、​[**\[新規プロセスオーナー**](https://docs.mulesoft.com/jp/rpa-manager/processautomation-manage#change-the-process-owner-of-an-automation-project)\]​ または ​[**\[新規プロジェクトマネージャー**](https://docs.mulesoft.com/jp/rpa-manager/processautomation-manage#change-the-project-manager-of-an-automation-project)\]​ を使用します。

## [](#ユーザーパスワードをリセットする)ユーザーパスワードをリセットする

ユーザーがパスワードを忘れてしまった場合に、パスワードをリセットします。新しい仮のパスワードが記載されたメールが RPA Manager からユーザーに送信されます。ユーザーは、新しいパスワードを作成できます。

1. **User Management**​ モジュールの ​**\[ユーザー\]**​ ビューを開きます。
2. 編集するユーザーのパネルで、​**\[パスワードをリセット\]**​ (​![鍵の記号](/mulesoft/current/ja-jp/rpa-manager/_images/resetpassword-icon.png)​) をクリックします。

## [](#自分のパスワードを変更する)自分のパスワードを変更する

パスワードは定期的に変更してください。パスワードの変更後は、プロセスからログアウトして、再びログインする必要があります。パスワードは、RPA Manager と RPA Builder へのログインに使用します。

1. ナビゲーションサイドバーで自分のユーザー名をクリックします。
2. ドロップダウンメニューの ​**\[プロファイル\]**​ をクリックします。
3. **\[プロファイル\]**​ ビューで ​**\[パスワードを変更\]**​ をクリックします。
4. 現在のパスワードと新しいパスワードを入力します。
5. **\[OK\]**​ をクリックします。
6. 新しいパスワードでログインします。

## [](#iforgotmypassword)パスワードをリセットする

パスワードを忘れた場合、またはワンタイムパスワードが期限切れになった場合は、RPA Manager のログインページのリンクをクリックして再設定します。パスワードをリセットするにはユーザー名を知っておく必要があります。

1. RPA Manager のログイン画面に移動します。
2. **\[Forgot your credentials? (ログイン情報をお忘れですか?)\]**​ をクリックします。
3. **\[Forgot your credentials (ログイン情報を忘れた場合)\]**​ フォームにユーザー名を入力します。
4. **\[続行\]**​ をクリックします。

新しいパスワードを作成するための確認要求がメールで届きます。

1. メールアプリケーションでメールを開きます。
2. **\[Request New Credentials (新しいログイン情報を要求)\]**​ をクリックします。

新しいパスワードを作成するためのリンクがメールで届きます。ワンタイムパスワードは 24 時間後に期限が切れます。

1. メールアプリケーションでメールを開きます。
2. ワンタイムパスワードをコピーするか、記憶します。
3. **\[サインイン\]**​ をクリックします。
4. RPA Manager のログイン画面で、ユーザー名とワンタイムパスワードを入力します。
    
    <table>
<tbody><tr>
<td class="icon">
<i class="fa icon-important" title="Important"></i>
</td>
<td class="content">
<div class="paragraph">
<p>2 要素認証を使用する場合は、ログイン時に時間ベースのワンタイムパスワード (TOTP) をワンタイムパスワード (OTP) に追加します。</p>
</div>
<div class="paragraph">
<p>たとえば、OTP が ​<code>Nz2tuQbtxpse?</code>​ で TOTP パスワードが ​<code>123456</code>​ の場合は、パスワード項目に​<code>「Nz2tuQbtxpse?123456」</code>​と入力します。</p>
</div>
</td>
</tr>
</tbody></table>
5. **\[サインイン\]**​ をクリックします。
6. **\[RPA Manager へようこそ\]**​ フォームで、新しいパスワードを入力します。
7. パスワードを確認して記憶します。
8. **\[パスワードをリセット\]**​ をクリックします。

## [](#enable2faforyourself)自分の 2 要素認証を有効にする

2 要素認証 (2FA) を有効にしてセキュリティを強化します。

2 要素認証では、2 つの独立した秘密の要素を使用してシステムにログインします。

TOTP (時間ベースのワンタイムパスワードアルゴリズム) は、モバイルデバイスで特別なアプリケーションを使用してセットアップします。30 秒ごとに新しいパスワードが生成され、その時間内に使用することで認証できます。

ユーザーを検証するためには、RPA Manager がインストールされているコンピューターと、ワンタイムパスワード生成アプリケーションがインストールされているモバイルデバイスの両方で、UNIX 時間を正確に判断できなければなりません。そのため、これらのデバイスで使用する時間が UTC (協定世界時) と同期されている必要があります。

1. ナビゲーションサイドバーで自分のユーザー名をクリックします。
2. ドロップダウンメニューの ​**\[プロファイル\]**​ をクリックします。
3. **\[プロファイル\]**​ ビューで ​**\[2 要素認証を有効化\]**​ をクリックします。
4. **\[2 要素認証を有効化\]**​ ウィンドウの指示に従います。
5. **\[2 要素認証を有効化\]**​ をクリックします。

パスワードと 2FA を使用してログインします。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-important" title="Important"></i>
</td>
<td class="content">
<div class="paragraph">
<p>ログイン時に時間ベースのワンタイムパスワード (TOTP) を直接パスワードに追加します。</p>
</div>
<div class="paragraph">
<p>たとえば、パスワードが ​<code>My1stPassword!</code>​ で TOTP が ​<code>123456</code>​ の場合は、パスワード項目に​<code>「My1stPassword!123456」</code>​と入力します。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#自分の-2-要素認証を無効にする)自分の 2 要素認証を無効にする

2 要素認証は、システム管理者によって無効化できます。

自分の 2 要素認証を無効にする手順は、次のとおりです。

1. ナビゲーションサイドバーで自分のユーザー名をクリックします。
2. ドロップダウンメニューの ​**\[プロファイル\]**​ をクリックします。
3. **\[プロファイル\]**​ ビューで ​**\[2 要素認証を有効化\]**​ をクリックします。

自分のパスワードのみを使用してログインします。

再び ​[2FA を有効化する](#enable2faforyourself)​ことができます。

## [](#ユーザーの-2-要素認証を非アクティブ化する)ユーザーの 2 要素認証を非アクティブ化する

ユーザーの 2 要素認証を無効にする手順は、次のとおりです。

1. **User Management**​ モジュールの ​**\[ユーザー\]**​ ビューを開きます。
2. 2FA を無効にするユーザーのパネルで、​**\[2 要素認証を非アクティブ化\]**​ (​![ユーザーと開いた鍵の記号](/mulesoft/current/ja-jp/rpa-manager/_images/userdeactivate2fa-icon.png)​) をクリックします。
3. 非アクティブ化を確認します。

ユーザーは、再び ​[2FA を有効化する](#enable2faforyourself)​ことができます。

## [](#ユーザーを編集する)ユーザーを編集する

ユーザーを編集してデータや権限を変更します。

1. **User Management**​ モジュールの ​**\[ユーザー\]**​ ビューを開きます。
2. 編集するユーザーのパネルで ​**\[編集\]**​ (​![紙とペンの記号](/mulesoft/current/ja-jp/rpa-manager/_images/edit-icon.png)​) をクリックします。
3. **\[ユーザーを編集\]**​ フォームを編集します。
    
    プロパティの説明は、​[​**「新規ユーザーを作成する」**](#form-create-user)​を参照してください。
4. **\[保存\]**​ をクリックします。

## [](#ユーザーを削除する)ユーザーを削除する

不要になったユーザーを削除します。プロセスのオーナーまたはマネージャーであるユーザーを削除することはできません。削除したユーザーを復元することはできません。ユーザーを一時的に削除するには ​**\[非アクティブ化\]**​ 機能を使用してください。

1. **User Management**​ モジュールの ​**\[ユーザー\]**​ ビューを開きます。
2. 編集するユーザーのパネルで、​**\[削除\]**​ (​![ごみ箱の記号](/mulesoft/current/ja-jp/rpa-manager/_images/delete-icon.png)​) をクリックします。
3. 削除を確認します。

## [](#関連情報)関連情報

- [ユーザーロールと権限](https://docs.mulesoft.com/rpa-home/automation-userrolesandpermissions)