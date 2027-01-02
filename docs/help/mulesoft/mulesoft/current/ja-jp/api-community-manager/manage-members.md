---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 411f2c5bb0d4a7822b89064fd409e530880a8303bbda64cb8b1c02a2f1a2a9ec
title: メンバーの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-community-manager/manage-members.md
canonical_url: https://docs.mulesoft.com/jp/api-community-manager/manage-members
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a5ebbbe11d6a3094a40c33497b1cc72617910e352c2755a13ebef76f9212fe48
description: MuleSoft Documentation Site
products:
  - API コミュニティマネージャー
latest: true
---
# メンバーの管理

コンシューマー開発者は、Anypoint API コミュニティマネージャーコミュニティへのアクセスをセルフ登録します。そして、メンバー登録の申請を承認することで、コミュニティ内の制限されたセクションへのアクセスを許可します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">登録メンバーはライセンスが必要です。ゲストユーザーにはライセンスは必要ありません。ライセンスの詳細については、​<a href="https://docs.mulesoft.com/jp/api-community-manager/licensing-overview" class="xref page">「ライセンスの概要」</a>​を参照してください。</td></tr></tbody></table>

## [](#メンバーの登録と有効化)メンバーの登録と有効化

コンシューマー開発者は、未登録ユーザー (ゲスト) としてコミュニティにアクセスしたときには、制限された情報しか見ることができません。

コンシューマー開発者は、以下の手順でセルフ登録を行います。

1. アクセスしたいコミュニティに移動します。
2. **\[ログイン\]**​ を選択します。
3. **\[メンバーではありませんか?\]**​ を選択します。
4. コミュニティで使用するユーザー名とパスワードを入力します。
5. **\[登録\]**​ を選択して登録申請を送信します。

## [](#メンバーを承認してアクティブ化する)メンバーを承認してアクティブ化する

1. コンシューマー開発者が登録申請を送信すると、通知メールが届きます。
2. この申請を確認して承認するには、API コミュニティマネージャーコントロールパネルを開き、​**\[Member Management (メンバー管理)\]**​ をクリックします。
3. **\[Members (メンバー)\]**​ タブを開き、現在のメンバーの検索可能なリストとアカウントを無効/有効にするオプションを表示します。
4. メンバーを非アクティブにするには、そのメンバーの ​**\[Active (アクティブ)\]**​ 設定を無効にして、変更を確定します。
5. **\[Pending members registration (保留中のメンバー登録)\]**​ タブを開き、アクセス申請の検索可能なリストを表示します。
6. 登録申請を却下するには、​**\[Reject (却下)\]**​ を選択して変更を確認します。
    
    申請を却下されたユーザーは、その後 30 日間登録を再申請することができません。却下された申請を取得して却下を取り消すには、​**\[Show rejected users (却下されたユーザーを表示)\]**​ を有効にして ​**\[Retrieve (取得)\]**​ をクリックします。
7. 申請を承認するには、​**\[Approve (承認)\]**​ を選択して、変更を確定します。
8. 登録申請を承認すると、コンシューマー開発者に歓迎メールが送信されます。
9. 登録を完了するには、メンバーはメールに記載されている確認用のリンクをクリックして、新しいパスワードを指定する必要があります。
    
    その後、コンシューマー開発者はコミュニティにログインできるようになります。 メンバーの状況が ​**\[Active (アクティブ)\]**​ であれば、開発者は ​**\[Forums (フォーラム)\] \*​や ​**\[My Applications (私のアプリケーション)\]\*​ などのオプションを利用できるようになります。

## [](#メンバーの検索)メンバーの検索

API コミュニティマネージャーコントロールパネルの ​**\[Member Management (メンバー管理)\]**​ タブに検索バーが表示されます。検索項目に 1 つ以上の検索語を入力します。

次の絞り込み属性を使用して、検索結果を絞り込むことができます。

- `fullName`​
- `userName`

絞り込み属性を使用するには、属性名とコロンを入力して、その後に属性の値を入力します。 たとえば、​`userName:Smith`​ で絞り込むと、名前に「Smith」が含まれるメンバー (​`jsmith@company.com`​ や ​`sue.jones@ironsmith.com`​ など) のみが返されます。

絞り込み属性なしで入力した検索語は、絞り込まれていないメンバー項目にのみ適用されます。たとえば、​`userName:com Jones`​ と入力すると、\[Username (ユーザー名)\] 項目に「com」が含まれ、\[Username (ユーザー名)\] 以外の任意の項目に「Jones」が含まれるメンバーが返されます。