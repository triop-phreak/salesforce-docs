---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8c886acf9f20e4de28223b30aaa65484479c76eaeb6b3a26afd15edc3ad79db6
title: アプリケーションプロパティ値の保護
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/ch2-protect-app-props.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/ch2-protect-app-props
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1599a69c295a6f602863bb86f46d3a2c7d9e780b7fd6480306bc3be84555f70c
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# アプリケーションプロパティ値の保護

CloudHub 2.0 を使用すると、Anypoint Runtime Manager でプロパティ名を表示してその値は表示しないことで、アプリケーションのプロパティ値を保護できます。

さらに、この値はどのユーザーも表示または取得できません。 CloudHub 2.0 は、実行時にプロパティを内部的に解決します。 これらの保護されたアプリケーション値は暗号化され、Anypoint Security シークレットマネージャーに保存されます。その後、ユーザー組織ごとに暗号化されます。値は暗号化されているため、Anypoint Security シークレットマネージャーまたは Anypoint Runtime Manager では表示できません。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">保護されたプロパティ値は、セキュアな設定ファイルに保存される暗号化された Mule アプリケーションのプロパティとは別のものです。 「<a href="https://docs.mulesoft.com/mule-runtime/latest/secure-configuration-properties" class="xref page">Secure Configuration Properties</a>」を参照してください。</td></tr></tbody></table>

## [](#runtime-manager-でプロパティ値を保護する)Runtime Manager でプロパティ値を保護する

テーブルビューを介して保護されたプロパティを設定し、各プロパティと値を詳細に制御します。

1 つのプロパティを複数回保護しようとすることはできますが、Runtime Manager によって警告が発行され、そのプロパティの最後のインスタンスのみが保護されます。

1. Anypoint Platform から、​**\[Runtime Manager\]**​ > ​**\[Applications (アプリケーション)\]**​ を選択します。
2. アプリケーション名をクリックします。
3. ナビゲーションメニューで ​**\[Settings (設定)\]**​ をクリックします。
4. **\[Settings (設定)\]**​ ページで ​**\[Properties (プロパティ)\]**​ タブをクリックします。
5. 保護するプロパティの数に応じて、次のいずれかを選択します。
    
    - プロパティを 1 つずつ保護するには、​**\[Table view (テーブルビュー)\]**​ をクリックします。
    - 複数のプロパティを保護するには、​**\[Text view (テキストビュー)\]**​ を使用してキー-値ペアを追加し、​**\[Table view (テーブルビュー)\]**​ に切り替え、ステップ 8 に進んでプロパティを保護します。
6. **\[New Key (新しいキー)\]**​ 項目に、保護するプロパティ名を入力します。
7. **\[New Value (新しい値)\]**​ 項目で、プロパティ値を追加します。
8. 値項目で、​**\[Protect (保護)\]**​ をクリックしてから、​**\[Protect value (値を保護)\]**​ をクリックして確定します。
    
    ![「Properties (プロパティ)」 タブの 「Protect (保護)」 ボタン](/mulesoft/current/ja-jp/cloudhub-2/_images/ch2-protected-props-protect.png)
9. デプロイメントの状況に応じて、次のいずれかを選択します。
    
    - このアプリケーションがデプロイされている場合、​**\[Apply Changes (変更を適用)\]**​ をクリックします。
    - アプリケーションをデプロイする準備ができている場合、​**\[Deploy Application (アプリケーションをデプロイ)\]**​ をクリックします。

**\[Properties (プロパティ)\]**​ タブで、ここで保護したプロパティの値は自分にも他のユーザーにも表示されなくなります。

次の例では、​`birthdate`​ と ​`password`​ の値が保護されていますが、​`username`​ の値は保護されていません。

![アプリケーションの \[Settings (設定)\] ページの \[Properties (プロパティ)\] タブで保護された値](_images/ch2-protected-props.png)

値をコミットし、アプリケーションをデプロイしたら、保護されたプロパティの値はコンソールに表示されなくなります。また、コンソールと CloudHub の間で送受信されることもありません。

## [](#保護されたプロパティ値を置き換える)保護されたプロパティ値を置き換える

プロパティ値の設定後、その値は取得できません。 ただし、保護されたプロパティ値を新しい保護された値に置き換えることができます。

1. Anypoint Platform から、​**\[Runtime Manager\]**​ > ​**\[Applications (アプリケーション)\]**​ を選択します。
2. アプリケーション名をクリックします。
3. ナビゲーションメニューで ​**\[Settings (設定)\]**​ をクリックします。
4. **\[Settings (設定)\]**​ ページで ​**\[Properties (プロパティ)\]**​ タブをクリックします。
5. **\[Table view (テーブルビュー)\]**​ をクリックします。
6. **\[…​\]**​ > ​**\[Replace protected value (保護された値を置換)\]**​ をクリックします。
    
    ![「Replace protected value (保護された値を置換)」 オプション](/mulesoft/current/ja-jp/cloudhub-2/_images/ch2-protected-props-replace.png)
7. 項目に新しい値を入力します。
8. **\[Apply (適用)\]**​ をクリックして、​**\[Apply Changes (変更を適用)\]**​ をクリックします。

## [](#関連情報)関連情報

- [セキュア設定プロパティ](https://docs.mulesoft.com/mule-runtime/latest/secure-configuration-properties)
- [プロパティを使用したアプリケーションの動作の変更](https://docs.mulesoft.com/jp/cloudhub-2/ch2-manage-props)
- [CloudHub 2.0 へのアプリケーションのデプロイ](https://docs.mulesoft.com/jp/cloudhub-2/ch2-deploy)