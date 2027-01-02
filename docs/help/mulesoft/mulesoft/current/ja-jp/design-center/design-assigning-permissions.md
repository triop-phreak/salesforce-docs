---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5652f2e7e80ca3d9ef05f8e4b9596d157d2489502ec5f07b0394b27d7e734962
title: ユーザーアクセス権限の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/design-assigning-permissions.md
canonical_url: https://docs.mulesoft.com/jp/design-center/design-assigning-permissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8efd619d975fa0a65afc4cef78d7e72a6c3c1544da2ca0d222f2aaa10548bad8
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# ユーザーアクセス権限の設定

Design Center には、アクセス管理をセットアップしてチーム間のコラボレーションを提供するための複数の方法があります。

組織の権限構造に応じて、​[チーム](https://docs.mulesoft.com/jp/access-management/teams)​機能、​[ロール](https://docs.mulesoft.com/jp/access-management/users#roles)​機能 (非推奨) を使用するか、​[個々のユーザー権限](https://docs.mulesoft.com/jp/access-management/users#grant-user-permissions)​を割り当てることで、権限を割り当てることができます。

## [](#design-center-権限)Design Center 権限

### [](#ビジネスグループ権限)ビジネスグループ権限

Design Center Developer (Design Center 開発者)

ユーザーはビジネスグループ内のすべてのプロジェクトを表示、作成、および管理できます。この権限を使用して、特定のビジネスグループ内のすべてのプロジェクトの管理者をセットアップします。

Design Center Creator (Design Center 作成者)

ユーザーは Design Center でナビゲーションパネルからプロジェクトを作成できるほか、作成したまたはユーザーと共有しているすべてのプロジェクトを表示できます。この権限を使用して、プロジェクトを作成、編集、維持するユーザーを招待します。

Design Center Viewer (Design Center 閲覧者)

ユーザーはビジネスグループ内のすべての Design Center プロジェクトを表示し、モッキングサービスを使用してプロジェクトをテストできます。この権限を持つユーザーは、新しいプロジェクトの作成、既存のプロジェクトの編集または名前変更、他のユーザーとのプロジェクトの共有を行うことはできません。特定のビジネスグループのプロジェクトをコンシュームするユーザーにこの権限を割り当てます。

### [](#プロジェクトレベルの権限)プロジェクトレベルの権限

Project Administrator (プロジェクト管理者)

ユーザーはビジネスグループ内の Design Center プロジェクトを管理および共有できます。この権限を使用して、特定のビジネスグループ内のすべてのプロジェクトの管理者をセットアップします。

Project Editor (プロジェクト編集者)

ユーザーはビジネスグループ内の Design Center プロジェクトを編集できます。この権限を使用して、プロジェクトを作成、編集、維持するユーザーを招待します。

Project Viewer (Project 閲覧者)

ユーザーはビジネスグループ内の Design Center プロジェクトを表示し、モッキングサービスを使用してプロジェクトをテストできます。この権限を持つユーザーは、新しいプロジェクトの作成、既存のプロジェクトの編集または名前変更、他のユーザーとのプロジェクトの共有を行うことはできません。特定のビジネスグループのプロジェクトをコンシュームするユーザーにこの権限を割り当てます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">組織およびプロジェクトの権限を付与する場合、最高の権限レベルは、その特定のプロジェクトに適用される権限レベルになります。</td></tr></tbody></table>

## [](#プロジェクトビュー)プロジェクトビュー

Design Center のホームページから 3 種類のプロジェクトリストのビューを選択できます。

**API Projects (すべてのプロジェクト)**​: 自分がアクセスできるすべてのプロジェクトがリストされます。 **Shared with me (自分と共有)**​: 他のユーザーが自分と共有しているプロジェクトのみがリストされます。 **Mule flows (Mule フロー)**​: 自分が作成した Mule アプリケーションがリストされます。このビューは、「Design Center Developer (Design Center 開発者)」権限がある場合のみ使用できます。

## [](#design-center-からのプロジェクトの共有)Design Center からのプロジェクトの共有

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Mule アプリケーションは共有できません。</td></tr></tbody></table>

プロジェクトの共有および対応する権限の追加を Design Center から直接行う手順は、次のとおりです。

1. Design Center のホームページで、プロジェクトを選択します。
2. **\[Share project (プロジェクトを共有)\]**​ アイコンをクリックするか、​**\[Toggle project details (プロジェクトの詳細を切り替え)\]**​ アイコンをクリックして、​**\[Change access (アクセス権を変更)\]**​ をクリックします。
    
    1. **\[Share project (プロジェクトを共有)\]**​ ダイアログボックスで、アクセス権を付与する、組織のユーザーまたはチームの名前を入力します。
    2. ドロップダウンリストから権限レベルを選択します。使用可能なオプションは、\[Viewer (閲覧者)\]、\[Editor (編集者)\]、および \[Admin (管理者)\] です。
    3. **\[Save (保存)\]**​ をクリックして、​**\[Close (閉じる)\]**​ をクリックします。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このアクションにより、プロジェクトがユーザーと共有されたことを通知するメールがユーザーに送信されます。</td></tr></tbody></table>

## [](#api-designer-からのプロジェクトの共有)API Designer からのプロジェクトの共有

プロジェクトの共有および対応する権限の追加を API Designer から直接行う手順は、次のとおりです。

1. Design Center のホームページから、プロジェクト名のリンクをクリックしてプロジェクトを開きます。
2. **\[Share (共有)\]**​ ボタンをクリックします。
    
    1. **\[Share project (プロジェクトを共有)\]**​ ダイアログボックスで、アクセス権を付与する、組織のユーザーまたはチームの名前を入力します。
    2. ドロップダウンリストから権限レベルを選択します。使用可能なオプションは、\[Viewer (閲覧者)\]、\[Editor (編集者)\]、および \[Admin (管理者)\] です。
    3. **\[Save (保存)\]**​ をクリックして、​**\[Close (閉じる)\]**​ をクリックします。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このアクションにより、プロジェクトがユーザーと共有されたことを通知するメールがユーザーに送信されます。</td></tr></tbody></table>

## [](#design-center-からプロジェクトの所有者を変更する)Design Center からプロジェクトの所有者を変更する

プロジェクトオーナーまたは組織のシステム管理者であれば、プロジェクトのオーナーを変更できます。Design Center から直接プロジェクトのオーナーを変更する手順は、次のとおりです。

1. Design Center のホームページで、プロジェクトを選択します。
2. **\[Share project (プロジェクトを共有)\]**​ アイコンをクリックするか、​**\[Toggle project details (プロジェクトの詳細を切り替え)\]**​ アイコンをクリックして、​**\[Change access (アクセス権を変更)\]**​ をクリックします。
    
    1. **\[Share project (プロジェクトを共有)\]**​ ダイアログボックスで、プロジェクトのオーナーにする、組織のユーザーの名前を入力します。
    2. ドロップダウンリストから ​**\[Transfer Ownership (オーナーを変更)\]**​ を選択します。
    3. **\[Save (保存)\]**​ をクリックして、​**\[Close (閉じる)\]**​ をクリックします。  
        _結果_​: 新しいオーナーがプロジェクトの詳細に表示され、前のオーナーには「Project administrator (プロジェクト管理者)」権限が付与されます。これは、プロジェクトごとに 1 人のオーナーしか指定できないためです。

## [](#api-designer-からプロジェクトのオーナーを変更する)API Designer からプロジェクトのオーナーを変更する

プロジェクトオーナーまたは組織のシステム管理者であれば、プロジェクトのオーナーを変更できます。API Designer から直接プロジェクトのオーナーを変更する手順は、次のとおりです。

1. Design Center のホームページから、プロジェクト名のリンクをクリックしてプロジェクトを開きます。
2. **\[Share (共有)\]**​ ボタンをクリックします。
    
    1. **\[Share project (プロジェクトを共有)\]**​ ダイアログボックスで、プロジェクトのオーナーにする、組織のユーザーの名前を入力します。
    2. ドロップダウンリストから ​**\[Transfer Ownership (オーナーを変更)\]**​ を選択します。
    3. **\[Save (保存)\]**​ をクリックして、​**\[Close (閉じる)\]**​ をクリックします。  
        _結果_​: 新しいオーナーがプロジェクトの詳細に表示され、前のオーナーには「Project administrator (プロジェクト管理者)」権限が付与されます。これは、プロジェクトごとに 1 人のオーナーしか指定できないためです。

## [](#プロジェクトからのアクセス権の削除)プロジェクトからのアクセス権の削除

1. API Designer または Design Center から ​**\[Share project (プロジェクトを共有)\]**​ ダイアログを開きます。
2. アクセス権を削除するユーザーまたはチームのドロップダウンリストから ​**\[Remove Access (アクセス権を削除)\]**​ を選択します。
3. **\[Close (閉じる)\]**​ をクリックします。