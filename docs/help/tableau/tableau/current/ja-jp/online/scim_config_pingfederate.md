---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec01bbb934fdb403045cc0547cc4bc66bf611558a7f823f5cb60a1ed1e6fc973
title: PingFederate を使用した SCIM の設定
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/scim_config_pingfederate.md
canonical_url: https://help.tableau.com/current/online/ja-jp/scim_config_pingfederate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68ab99f62c99820955c17612745745b52aec2e78fb3cffe50bf934a3b66b91b0
description: Configure SCIM user and group provisioning with PingFederate.
---
[メイン コンテンツに進む](#main-content)

# PingFederate を使用した SCIM の設定

PingFederate を使用すると、ユーザー管理の設定、グループのプロビジョニング、Tableau Cloud のサイト ロールの割り当てを行うことができます。

以下に説明する手順を完了するまで、PingFederate のドキュメントを手元に用意して、手順の参考にされることをお勧めします。

**重要:**

- 注: これらのステップはサード パーティーのアプリケーションを反映しており、通知なしに変更されることがあります。ここで説明されているステップが IdP アカウントで表示される画面と一致しない場合は、IdP のドキュメントと共に一般的な「[SCIM](https://help.tableau.com/current/online/ja-jp/scim_config_online.htm)」トピックを使用することができます。
- IdP での設定手順は、Tableau で表示される順序とは異なる場合があります。

## ステップ 1: 前提条件を実行する

このドキュメントで説明する手順を実行するには、次の前提条件を満たす必要があります。

- **SCIM Provisioner:** SCIM Provisioner アプリケーションがインストールされ、設定されている。詳細については、PingIdentity のドキュメントの「[SCIM Provisioner](https://docs.pingidentity.com/integrations/scim/pf_scim_connector.html)」を参照してください。
- **Ping データ ストア:** PingDirectory などのデータ ストアが設定されている。詳細については、PingIdentity のドキュメントの「[LDAP 接続の設定](https://docs.pingidentity.com/pingfederate/12.3/administrators_reference_guide/help_datasourcetasklet_ldapconfigstate.html)」を参照してください。
- **\[プロトコル設定\] の SAML:** SAML フェデレーションのプロトコル設定を実施している。

## ステップ 2: Tableau Cloud で SAML の設定を開始する

Tableau Cloud の SCIM 機能を有効にするには、SAML シングル サインオン (SSO) をサポートするようにご利用のサイトを設定する必要があります。本トピックの後半では、この SAML 設定のステップに戻って、設定を更新します。

1. サイト管理者として Tableau Cloud サイトにサインインし、\[サイト\] > \[認証\] を選択します。
2. \[認証\] タブで \[新しい設定\] ボタンをクリックし、\[認証\] ドロップダウンから \[SAML\] を選択して、設定の名前を入力します。
    
    ![Tableau Cloud サイトの認証設定ページ - \[新しい構成\] のスクリーンショット](Img/saml_config_site3.png)
    
    **注:** 2025 年 1 月 (Tableau 2024.3) より前に作成された構成の名前は変更できません。

1. 「1.IdP からメタデータをエクスポートする」をスキップします。このトピックの後半で、このステップを再設定します。
2. 「2.メタデータを Tableau にアップロードする」で、プレースホルダーの .xml メタデータ ファイルをアップロードします。このトピックの後半で、このファイルを PingFederate から取得した有効な .xml メタデータ ファイルに置き換えます。
3. \[保存\] をクリックします。

## ステップ 3: Tableau Cloud で SCIM サポートを有効にする

Tableau Cloud の SCIM サポートを有効にするには、以下のステップを実行します。このセクションの情報を使用して、PingFederate で SCIM を有効化します。

1. Tableau Cloud サイトにサイト管理者としてサインインし、\[設定\]、\[認証\] の順に選択します。
2. \[認証\] ページの \[クロスドメイン ID 管理システム (SCIM)\] で、\[新しい設定\] ボタンをクリックします。
3. \[新しい SCIM 設定\] ダイアログ ボックスで、次の手順を実行します。
    
    1. SCIM 設定の名前を入力します。
    2. \[ベース URL\] をコピーして、IdP の SCIM 設定で使用します。
    3. \[認証\] ドロップダウンで、SCIM に関連付ける SAML 認証設定を選択します。
    4. \[保存\] をクリックします。
        
        **注:** これにより、\[SCIM トークン\] セクションに値が設定されます。
        
        ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_tableau_config.png)
4. \[SCIM トークン\] で、次の手順を実行します。
    
    1. \[新しいシークレット\] ボタンをクリックします。
    2. \[新しいシークレット\] ダイアログ ボックスで、\[新しいシークレット\] ボタンをもう一度クリックします。新しく生成されたシークレットが表示されます。
        
        ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_tableau_secret.png)
    3. シークレットをコピーして安全な場所に保管します。シークレットはステップ 4.2.1 で使用します。
        
        **重要:**
        
        - IdP の SCIM 設定にシークレットを追加する前に SCIM 設定を閉じた場合、SCIM 設定を編集できますが、新しいシークレットを生成するには、もう一度 \[新しいシークレット\] をクリックする必要があります。
        - シークレットは、SCIM 設定を作成した Tableau サイト管理者ユーザーにひも付けられています。そのユーザーのサイト ロールが変更になったり、そのユーザーがサイトのメンバーではなくなったりした場合、シークレットは無効になります。この場合、別のサイト管理者が既存の SCIM 構成に対して新しいシークレットを生成して IdP の SCIM 設定に追加するか、あるいは新しい SCIM 構成を作成してベース URL とシークレットを IdP の SCIM 設定に追加することができます。
        
        ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_tableau_message.png)
    4. \[閉じる\] をクリックします。

## ステップ 4: PingFederate でシングル サインオン (SSO) を有効にする

PingFederate 環境で SAML SSO を有効にするには、以下を実行する必要があります。

1. IdP アダプター インスタンスを作成する
2. SP 接続を設定する
3. Ping データ ストアで属性をマッピングする
4. SAML SSO を設定する

**重要:** ここで説明する手順と例は、デモンストレーションのみを目的としています。

### ステップ 4.1: IdP アダプターのインスタンスを作成する

以下の各セクションに従って、「[HTML フォーム アダプター](https://docs.pingidentity.com/pingfederate/latest/administrators_reference_guide/pf_html_form_adapt.html)」を作成します。PingFederate は、HTML フォーム アダプターなどの IdP アダプターを使用してユーザーを認証します。IdP アダプターはセッション情報を検索し、ユーザー ID を PingFederate に提供します。

1. PingFederate 管理コンソールにサインインします。
2. **\[認証\]****、\[IdP アダプター\]** の順に選択します。
3. \[IdP アダプター\] ページで **\[新しいインスタンスの作成\]** ボタンをクリックし、\[アダプター インスタンスの作成\] の設定を開始します。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_idp_adapters_create_new_instance.png)

#### ステップ 4.1.1: アダプター インスタンスの作成 (パート 1)

1. \[アダプター インスタンスの作成\] ページの \[タイプ\] タブで、次の手順を実行します。
    
    1. \[インスタンス名\] に名前を入力します。たとえば、「credentialsValidatoreInstance」(認証情報検証インスタンス) とします。
    2. \[インスタンス ID\] に値を入力します。たとえば、「3」などです。
    3. \[タイプ\] ドロップダウン リストで \[HTML フォーム IdP アダプター\] を選択します。
    4. \[親インスタンス\] はそのまま (なし) にします。
    5. \[次へ\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_cred_validator_create_new_instance.png)

#### ステップ 4.1.2: 認証資格情報バリデーターの作成

1. \[IdP アダプター\] ページで、次の手順を実行します。
    
    1. ページの一番下までスクロールし、\[パスワード認証資格情報バリデーターの管理\] ボタンをクリックします。
    2. \[パスワード認証資格情報バリデーターの管理\] ページで、\[新しいインスタンスの作成\] ボタンをクリックします。
2. \[認証資格情報バリデーター インスタンスの作成\] ページの \[タイプ\] タブで、次の手順を実行します。
    
    1. \[インスタンス名\] に名前を入力します。たとえば、「credentialsValidatorInstance」などです。
    2. \[インスタンス ID\] に値を入力します。たとえば、「3」などです。
    3. \[タイプ\] ドロップダウン リストから、\[LDAP ユーザー名パスワード認証資格情報バリデーター\] を選択します。
    4. \[親インスタンス\] はそのまま (なし) にします。
    5. \[次へ\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_cred_validator_type.png)
3. \[インスタンス設定\] タブで、次の手順を実行します。
    
    1. \[LDAP データストア\] ドロップダウンから、以前に設定した \[Ping ディレクトリ\] データ ソースを選択します。
    2. \[検索ベース\] フィールドに、「dc=example,dc=com」と入力します。
    3. \[検索フィルター\] フィールドに、「mail=${username}」と入力します。
    4. その他の設定はそのままにします。
    5. \[次へ\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_cred_validator_instance_config.png)
4. \[概要\] タブで詳細を確認し、\[保存\] ボタンをクリックします。
5. \[パスワード認証資格情報バリデーターの管理\] ページに戻り、\[完了\] ボタンをクリックします。
6. \[アダプター インスタンスの作成\] ページに戻り、\[パスワード認証資格情報バリデーター インスタンス\] セクションで、次の手順を実行します。
    
    1. \[新しい行を「認証資格情報バリデーター」に追加\] リンクをクリックします。
    2. 表示されるドロップダウンメニューから、新しく作成したバリデーター インスタンスを選択します。たとえば、「credentialsValidatorInstance」などです。
    3. \[更新\] リンクをクリックします。
    4. \[次へ\] ボタンをクリックします。

#### ステップ 4.1.3: アダプター インスタンスの作成 (パート 2)

1. \[延長契約\] タブに戻り、次の手順を実行します。
    
    1. \[延長契約\] セクションで、次の手順を実行します。
        
        1. テキスト ボックスに「sn」と入力し、\[追加\] ボタンをクリックします。
    2. \[次へ\] ボタンをクリックします。
2. \[アダプター属性\] タブで、次の手順を実行します。
    
    1. \[一意のユーザー キー属性\] ドロップダウンから \[username\] を選択します。
    2. \[username\] では、\[別名\] チェック ボックスをオンにします。
    3. \[次へ\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_idp_adpaters_adapter_attributes.png)
3. \[アダプター契約マッピング\] タブで、\[アダプター契約の設定\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_idp_adapters_contract_mapping_configure_adapter_contract.png)

#### ステップ 4.1.4: アダプター契約マッピングの設定 (パート 1)

1. \[アダプターのソースとユーザーの検索\] タブで、\[属性ソースを追加\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_idp_adapters_add_attribute_source.png)

#### ステップ 4.1.5: 属性ソースとユーザー検索の設定

1. \[データ ソース\] タブで、次の手順を実行します。
    
    1. \[属性ソース ID\] に名前を入力します。たとえば、「attributeSourceUserLookup」などです。
    2. \[属性ソースの説明\] に説明を入力します。たとえば、「attributeSourceId」などです。
    3. \[有効なデータ ソース\] から、以前に設定した Ping Directory データ ストアを選択します。
    4. \[次へ\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_idp_adapters_lookup_data_store.png)
2. \[LDAP ディレクトリ検索\] タブで、次の手順を実行します。
    
    1. \[ベース DN\] に、「dc=example,dc=com」と入力します。
    2. \[検索から返す属性\] セクションで、次の操作を実行します。
        
        1. \[ルート オブジェクト クラス\] 列で、\[すべての属性を表示\] を選択します。
        2. \[オプション\] 列のテキスト ボックスで \[givenName\] を選択し、\[属性の追加\] ボタンをクリックします。
        3. テキスト ボックスで \[sn\] を選択し、\[属性の追加\] ボタンをクリックします。
    3. \[次へ\] ボタンをクリックします。
3. \[LDAP フィルター\] タブで、次の手順を実行します。
    
    1. \[フィルター\] テキスト ボックスに、「mail=${username}」と入力します。
    2. \[次へ\] ボタンをクリックします。
4. \[概要\] タブで \[保存\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_idp_adapters_lookup_summary.png)

#### ステップ 4.1.6: アダプター契約マッピングの設定 (パート 2)

1. \[属性ソースとユーザー検索\] タブで、新しく作成したアダプター契約を選択します。たとえば、「attributeSourceId」などです。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_idp_adapters_contract_mapping_lookup.png)
2. \[アダプター契約の履行\] タブで、次の手順を実行します。
    
    1. \[givenName\] には、\[ソース\] ドロップダウン リストから \[LDAP (attributeSourceId)\] を選択し、\[値\] ドロップダウン リストから \[givenName\] を選択します。
    2. \[policy.action\] は、\[ソース\] ドロップダウン リストからそのまま (アダプター) にしておきます。
    3. \[sn\] には、\[ソース\] ドロップダウンから \[LDAP (attributeSourceId)\] を選択し、\[値\] ドロップダウン リストから \[sn\] を選択します。
    4. \[username\] は、値をそのまま (アダプター) にしておきます。
    5. \[次へ\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_idp_adapters_contract_mapping_fulfillment.png)
3. \[発行基準\] タブで、\[次へ\] ボタンをクリックします。
4. \[概要\] タブで詳細を確認し、\[保存\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_idp_adapters_contract_mapping_summary.png)

### ステップ 4.2: SP 接続を作成する

次の各セクションに従って、SP 接続を作成します。PingFederate は、IdP 開始のシングル サインオン (SSO) に SP 接続を使用します。

1. PingFederate 管理コンソールから、\[アプリケーション\]、\[SP 接続\] に移動します。
2. \[SP 接続\] ページで \[接続の作成\] ボタンをクリックします。
3. \[接続テンプレート\] タブで \[この接続にテンプレートを使用しない\] を選択し、\[次へ\] ボタンをクリックします。
4. \[接続タイプ\] タブで、次の手順を実行します。
    
    1. \[ブラウザー SSO プロファイル\] チェックボックスをオンにします。
        
        1. \[プロトコル\] ドロップダウン リストで、値をそのまま (SAML 2.0) にします。
    2. \[アウトバウンドのプロビジョニング\] チェック ボックスをオンにします。
    3. \[次へ\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_connection_type.png)
5. \[接続オプション\] タブで \[次へ\] ボタンをクリックします。
6. \[メタデータのインポート\] タブで、値をそのまま (なし) にして \[次へ\] ボタンをクリックします。
7. \[一般情報\] タブで、次の手順を実行します。
    
    1. \[パートナー エンティティ ID\] に、ステップ 2 で開始した Tableau Cloud の SAML 設定の Tableau Cloud エンティティ ID を入力します。たとえば、「https://sso.online.tableau.com/public/sp/metadata/25db875a-cace-4769-8429-d7b210879ef2/36673dc4-e2c1-4970-976f-255bda6036cb」などです。
        
        ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_tableau_cloud_metadata.png)
    2. \[接続名\] に名前を入力します。たとえば、「SCIM コネクター」などです。
    3. \[次へ\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_general.png)
8. \[アウトバウンドのプロビジョニング\] タブで \[プロビジョニングの設定\] ボタンをクリックします。

#### ステップ 4.2.1: チャネル設定の作成

1. \[ターゲット\] タブで、次の手順を実行します。
    
    1. \[SCIM URL\] に、ステップ 3 で作成した Tableau Cloud の SCIM 設定のベース URL を入力します。たとえば、「https://scim.online.tableau.com/pods/cd-main/sites/25db875a-cace-4769-8429-d7b210879ef2/scim/v2」などです。
    2. \[SCIM バージョン\] の値は、そのまま (2.0) にしておきます。
    3. \[認証方法\] ドロップダウン リストから \[OAUTH 2 ベアラ トークン\] を選択します。
    4. \[アクセス トークン\] に、ステップ 3 で作成した Tableau Cloud の SCIM 設定の SCIM トークン シークレットを入力します。
    5. \[一意のユーザー ID\] では、値をそのまま (userName) にしておきます。
    6. \[ページごとの結果数\] に、値 25 を入力します。この値は、パフォーマンスを向上させるために変更することをお勧めします。
    7. \[プロビジョニング オプション\] で、次のチェック ボックスが選択されていることを確認します。
        
        1. \[ユーザー作成\]
        2. \[ユーザー更新\]
        3. \[ユーザー無効化/削除\]
        4. \[無効化されたユーザーのプロビジョニング\]
    8. \[ユーザー アクションの削除\] は、その値をそのまま(無効) にしておきます。ユーザーが PingFederate IdP から削除された場合、Tableau Cloud でそのユーザーの役割を「ライセンスなし」に変更することをお勧めします。
    9. \[グループ名ソース\] で、次の手順を実行します。
        
        1. ドロップダウン リストで、値をそのまま (共通名) にしておきます。
        2. \[グループ更新にパッチを使用\] チェック ボックスを選択します。
    10. \[カスタム属性スキーマ URNS\] に、次の値を入力します。
        
        urn:ietf:params:scim:schemas:extension:tableau:3.0:User,urn:ietf:params:scim:schemas:extension:tableau:3.0
    11. \[次へ\] ボタンをクリックします。
2. \[チャネル設定\] ページの \[ターゲット\] タブで、\[作成\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_channels_target.png)
3. \[チャネル情報\] タブの \[チャネル名\] に名前を入力し、\[次へ\] ボタンをクリックします。
4. \[ソース\] タブで、次の手順を実行します。
    
    1. \[有効なデータ ストア\] ドロップダウン リストから、\[Ping\] データ ストアを選択します。
    2. \[タイプ\] ドロップダウン リストから \[LDAP\] を選択します。
    3. \[次へ\] ボタンをクリックします。
5. \[ソース設定\] タブで、次の値を検証します。
    
    1. \[エントリ GUID 属性\] の値は \[entryUUID\] である。
    2. \[グループ メンバー属性\] の値は \[uniqueMember\] である。
    3. \[ユーザー オブジェクトクラス\] の値は \[inetOrgPerson\] である。
    4. \[グループ オブジェクトクラス\] の値は \[groupOfUniqueNames\] である。
    5. \[次へ\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_channels_source_settings_top.png)  
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_channels_source_settings_bottom.png)
6. \[ソースの場所\] タブで、次の手順を実行します。
    
    1. \[ベース DN\] に、「dc=example,dc=com」と入力します。
    2. \[ユーザー\] セクションの \[フィルター\] に、「objectClass=inetOrgPerson」と入力します。
    3. \[グループ\] セクションの \[フィルター\] に、「objectClass=groupOfUniqueNames」と入力します。
    4. \[次へ\] ボタンをクリックします。
7. \[属性マッピング\] タブで、次の手順を実行します。
    
    1. 次の手順を実行して、\[userName\] 属性を「mail」に編集します。
        
        1. \[userName\] 行で、\[編集\] をクリックします。
        2. \[ルート オブジェクト\] クラスで、\[<すべての属性を表示>\] を選択します。
        3. \[属性\] ドロップダウン リストから \[mail\] を選択します。
        4. \[属性の追加\] ボタンをクリックします。
        5. uuid 属性の横にある \[削除\] リンクをクリックします。
    2. 残りの属性はそのままにしておきます。
    3. \[次へ\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_channels_attribute_mapping.png)
8. \[有効化と概要\] タブで、次の手順を実行します。
    
    1. \[チャネル ステータス\] で \[有効\] を選択します。
    2. \[下書きを保存\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_channels_summary_top.png)  
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_channels_summary_bottom.png)

### ステップ 4.3: SCIM 属性を Ping データ ストアにマッピングする

以下のステップに従い、PingData 管理コンソールを介して Ping データ ストアに SCIM 属性をマッピングします。

1. PingData 管理者コンソールにサインインします。
2. 左側のナビゲーション ペインで \[LDAP スキーマ\] に移動し、\[属性タイプ\] タブをクリックします。

#### ステップ 4.3.1: 新しい属性タイプの作成

1. \[アクション\] ボタンをクリックし、\[新しい属性タイプ\] を選択します。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_data_store_attribute_type.png)
2. \[新しい 属性タイプ\] ダイアログ ボックスで、次の手順を実行します。
    
    1. \[名前\] に「siteRoles」と入力します。
    2. \[説明\] に説明を入力します。たとえば、「Tableau Cloud のサイト ロールのカスタム属性」などです。
    3. \[保存\] をクリックします。
3. 上記の手順を繰り返し、\[新しい属性タイプ\] ダイアログ ボックスで次の手順を実行します。
    
    1. \[名前\] に「資格」と入力します。
    2. \[説明\] に説明を入力します。たとえば、「Tableau Cloud 上の資格のカスタム属性」などです。
    3. \[保存\] をクリックします。

#### ステップ 4.3.2: 新しいオブジェクト クラスの作成

1. ページ上部の \[オブジェクト クラス\] タブをクリックし、\[アクション\] ボタンをクリックして \[新しいオブジェクト クラス\] を選択します。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_data_store_object_class.png)
2. \[新しいオブジェクト クラス\] ダイアログ ボックスで、次の手順を実行します。
    
    1. \[名前\] に、「Tableau」と入力します。
    2. \[説明\] に説明を入力します。たとえば、「siteRoles 属性を資格として追加」などです。
    3. \[親\] ドロップダウン リストから \[inetOrgPerson\] を選択します。
    4. \[タイプ\] ドロップダウン リストから \[構造的 (Structural)\] を選択します。
    5. \[属性\] セクションで、次の手順を実行します。
        
        1. \[必須の属性\] で \[sn\] を見つけて選択し、\[項目の追加\] 矢印ボタンをクリックします。
        2. \[必須の属性\] で \[cn\] を見つけて選択し、\[項目の追加\] 矢印ボタンをクリックします。
        3. \[必須の属性\] で、\[objectClass\] を見つけて選択し、\[項目の追加\] 矢印ボタンをクリックします。
        4. \[オプションの属性\] で \[siteRoles\] を見つけて選択し、\[項目の追加\] 矢印ボタンをクリックします。
        5. \[オプションの属性\] で \[資格\] を見つけて選択し、\[項目の追加\] 矢印ボタンをクリックします。
    6. \[保存\] をクリックします。

### ステップ 4.4: SAML を設定する

以下の手順に従って以前に作成した SP 接続を編集し、SAML SSO をサポートします。

1. PingFederate 管理コンソールのページ上部で、\[アプリケーション\]、\[SP 接続\] の順に選択します。
2. \[SP 接続\] ページで、次の手順を実行します。
    
    1. ステップ 4.2 で作成した接続名をクリックします。
    2. \[接続\] タブをクリックします。
3. \[接続\] タブで、選択内容をそのままにして \[次へ\] ボタンをクリックします。
4. \[接続オプション\] タブで、選択をそのまま (BROWSER SSO) にして \[次へ\] ボタンをクリックします。
5. \[メタデータのインポート\] タブで、選択をそのまま (なし) にして \[次へ\] ボタンをクリックします。
6. \[一般情報\] タブで、次の手順を実行します。
    
    1. \[親エンティティ ID\] のテキストを、ステップ 2 で開始した Tableau Cloud の SAML 設定の Tableau Cloud エンティティ ID に置き換えます。たとえば、「https://sso.online.tableau.com/public/sp/metadata/25db875a-cace-4769-8429-d7b210879ef2/36673dc4-e2c1-4970-976f-255bda6036cb」などです。
    2. (オプション) \[接続名\] を更新します。
    3. \[次へ\] ボタンをクリックします。
7. \[ブラウザー SSO\] タブで、\[ブラウザー SSO の設定\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_broswer.png)
8. \[SAML プロファイル\] タブで、次の手順を実行します。
    
    1. \[シングル サインオン (SSO) プロファイル\] セクションで、次の手順を実行します。
        
        1. \[IDP 開始の SSO\] チェック ボックスをオンにします。
        2. \[SP 開始の SSO\] チェック ボックスをオンにします。
    2. \[次へ\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_browser_SAML_profile.png)
9. \[アサーションの有効期間\] タブで、値をそのままにして \[次へ\] ボタンをクリックします。
10. \[アサーションの作成\] タブで、\[アサーションの作成の設定\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_browser_assertion_creation.png)
11. \[ID マッピング\] タブで、選択をそのまま (STANDARD) にして \[次へ\] ボタンをクリックします。
12. \[属性契約\] タブで、次の手順を実行します。
    
    1. \[サブジェクト名の形式\] セクションで、値をそのまま (Under Subject Name Format section, keep the value as-is (urn:oasis:names:tc:SAML:nameid-format:unspecified) にします。
    2. \[延長契約\] セクションで、次の手順を実行します。
        
        1. テキスト ボックスに、「firstName」と入力します。
        2. \[属性名の形式\] で、\[urn:oasis:names:tc:SAML:2.0:attrname-format:basic\] を選択します。
        3. \[追加\] ボタンをクリックします。
        4. テキスト ボックスに、「lastName」と入力します。
        5. \[属性名の形式\] で \[urn:oasis:names:tc:SAML:2.0:attrname-format:basic\] を選択します。
        6. \[追加\] ボタンをクリックします。
    3. \[次へ\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_attr_contract.png)
13. \[認証ソース マッピング\] タブで、\[新しいアダプター インスタンスのマッピング\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_source_mapping.png)
14. \[IdP アダプター マッピング\] ページの \[アダプター インスタンス\] タブで、ステップ 4.1.1 で作成したアダプターを選択し、\[次へ\] ボタンをクリックします。たとえば、「credentialsValidatorInstance」などです。
15. \[マッピング方法\] タブで、値をそのまま (SAML アサーションのアダプター契約値のみを使用) にして \[次へ\] ボタンをクリックします。
16. \[属性契約の履行\] タブで、次の手順を実行します。
    
    1. FirstName の横で、次の手順を実行します。
        
        1. \[ソース\] ドロップダウン メニューから、\[アダプター\] を選択します。
        2. 値のドロップダウン リストから、\[givenName\] を選択します。
    2. \[LastName\] の横で、次の手順を実行します。
        
        1. \[ソース\] ドロップダウン メニューから、\[アダプター\] を選択します。
        2. 値のドロップダウン リストから、\[sn\] を選択します。
    3. SAML\_SUBJECT の隣にある
        
        1. \[ソース\] ドロップダウン メニューから、\[アダプター\] を選択します。
        2. 値のドロップダウン リストから、\[username\] を選択します。
    4. \[次へ\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_idp_fulfillment.png)
17. \[発行基準\] タブで、\[次へ\] ボタンをクリックします。
18. \[概要\] タブで詳細を確認し、\[完了\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_idp_summary.png)
19. \[アサーションの作成\] タブで詳細を確認し、\[完了\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_auth_source.png)
20. \[アサーションの作成\] タブで、\[次へ\] ボタンをクリックします。
21. \[プロトコル設定\] ページで、\[プロトコル設定の構成\] ボタンをクリックします。
22. \[プロトコル設定\] ページの \[アサーション コンシューマー サービス URL\] タブで、次の手順を実行します。
    
    1. \[既定\] で、チェック ボックスをオンにします。
    2. \[バインド\] で \[POST\] を選択します。
    3. \[エンドポイント URL\] で、ステップ 2 で開始した Tableau Cloud の SAML 設定の ACS URL を入力し、\[追加\] ボタンをクリックします。たとえば、「https://sso.online.tableau.com/public/sp/SSO/25db875a-cace-4769-8429-d7b210879ef2/36673dc4-e2c1-4970-976f-255bda6036cb」などです。
    4. \[次へ\] ボタンをクリックします。
23. \[許容される SAML バインド\] タブで、次の手順を実行します。
    
    1. \[POST\] と \[REDIRECT\] のチェック ボックスが選択されていることを確認し、その他のチェック ボックスの選択を解除します。
    2. \[次へ\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_browser_protocol_settings.png)
24. \[署名ポリシー\] タブで \[次へ\] ボタンをクリックします。
25. \[暗号化ポリシー\] タブで、選択をそのまま (なし) にして \[次へ\] ボタンをクリックします。
26. \[概要\] タブで詳細を確認し、\[完了\] ボタンをクリックします。
27. \[ブラウザー SSO\] ページの \[プロトコル設定\] タブで、\[次へ\] ボタンをクリックします。
28. \[概要\] タブで詳細を確認し、\[完了\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_browser_summary_top.png)  
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_browser_summary_bottom.png)
29. \[SP 接続\] ページの \[一般情報\] タブで、\[次へ\] ボタンをクリックします。
30. \[ブラウザー SSO の設定\] タブで \[次へ\] ボタンをクリックします。
31. \[認証資格情報\] タブで \[認証資格情報の設定\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_credentials.png)
32. \[デジタル署名の設定\] タブで、次の_いずれか_の手順を実行します。 
    
    - 既存の有効な署名証明書がすでにある場合は、次の手順を実行します。
        
        1. \[署名証明書\] ドロップダウンから既存の証明書を選択し、\[次へ\] ボタンをクリックします。
        2. ステップ 38 に進みます。
    - 既存の有効な署名証明書がない場合は、次の手順を実行します。
        
        1. \[証明書の管理\] ボタンをクリックします。
        2. ステップ 33 に進みます。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_credentials_digital_sig_settings.png)
33. \[証明書の管理\] ページで \[新しく作成\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_credentials_certificate_management.png)
34. \[証明書の作成\] ページの \[証明書の作成\] タブで、次の手順を実行します。
    
    1. \[共通名\] に名前を入力します。たとえば、「PingFedCert」などです。
    2. \[組織\] に名前を入力します。たとえば、「Tableau」などです。
    3. \[国\] に国の名前を入力します。
    4. \[次へ\] ボタンをクリックします。
35. \[概要\] タブで \[この証明書を有効にする\] チェック ボックスが選択されていることを確認し、\[保存\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_credentials_cert_manage_cert_summary.png)
36. \[証明書の管理\] ページで \[完了\] ボタンをクリックします。
37. \[認証資格情報\] ページで、次の手順を実行します。
    
    1. \[証明書への署名\] ドロップダウンから、新しく作成した証明書を選択します。
    2. \[次へ\] ボタンをクリックします。
38. \[概要\] ページで \[完了\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_sp_connections_sp_credentials_digital_sig_settings_summary.png)
39. \[SP 接続\] ページの \[アウトバウンド プロビジョニング\] タブで、\[次へ\] ボタンをクリックします。
40. \[有効化と概要\] タブで詳細を確認し、\[完了\] ボタンをクリックします。

## ステップ 5: PingFederate からメタデータをエクスポート

Tableau Cloud で SAML の設定を完了するには、PingFederate から Tableau Cloud にアップロードするための SAML メタデータ ファイル (.xml) が必要です。

1. PingFederate 管理コンソールで、\[システム\]、\[プロトコル メタデータ\]、\[メタデータのエクスポート\] の順に選択します。
2. \[メタデータのエクスポート\] ページの \[メタデータの役割\] タブで、選択をそのまま (自分が ID プロバイダー (IdP)) にして、\[次へ\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_metadata_export_role.png)
3. \[メタデータ モード\] タブで、選択をそのまま (メタデータ生成に接続を使用) にして、\[次へ\] ボタンをクリックします。
4. \[接続メタデータ\] タブのドロップダウンからステップ 4.2 で作成した SP 接続を選択し、\[次へ\] ボタンをクリックします。
5. \[メタデータ署名\] タブの \[署名する証明書\] ドロップダウン リストからステップ 4.4 で作成した証明書を選択し、\[次へ\] ボタンをクリックします。
6. \[エクスポートと概要\] タブで \[エクスポート\] ボタンをクリックして PingFederate メタデータ ファイルをダウンロードし、\[完了\] ボタンをクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/pingfed_scim_metadata_summary.png)

## ステップ 6: Tableau Cloud で SAML の設定を完了する

Tableau Cloud で次の手順を実行する必要があります。

1. Tableau Cloud に戻り、\[新しい構成\] ページの \[2.Tableau にメタデータをアップロードする\] で、\[ファイルを選択\] ボタンをクリックして、ステップ 5 で PingFederate から保存したメタデータ ファイルに移動します。これにより、\[IdP エンティティ ID\] と \[SSO サービス URL\] の値が自動的に入力されます。
2. \[3.マップ属性\] で属性名 (アサーション) を PingFederate の対応する属性名にマッピングします。
3. \[4.埋め込みビューの既定を選択 (オプション)\] で、ユーザーが埋め込みコンテンツにアクセスしたときに有効にするエクスペリエンスを選択します。詳細については、以下の「[iFrame の埋め込みの有効化](#enable-iframe-embedding)」セクションを参照してください。
4. \[保存して続ける\] ボタンをクリックします。

## iFrame の埋め込みの有効化

**注:** Tableau Cloud にのみ適用されます。

サイトでの SAML を有効化する際には、Web ページに埋め込まれたビューへアクセスするためのユーザーのサインイン方法を指定する必要があります。これらのステップでは、埋め込みビジュアライゼーションでインライン フレーム (iFrame) を使用した認証を許可するように Okta を構成します。インライン フレームを埋め込むことで、埋め込まれたビジュアライゼーションを表示するためにサインインする際に、シームレスなユーザー エクスペリエンスを提供することができます。たとえば、ユーザーがすでに ID プロバイダーで認証済みで、iFrame の埋め込みが有効になっている場合は、ユーザーが埋め込みビジュアライゼーションを含むページを閲覧するときに Tableau Cloud でシームレスに認証されるようになります。

**注意:** インライン フレームはクリックジャック攻撃に対しては脆弱な場合があります。_クリックジャック_とは、無関係のページ上の透明なレイヤーに攻撃するページを表示することで、攻撃者がユーザーにクリックさせたり、コンテンツを入力させようとする、Web ページに対する攻撃の一種です。Tableau Cloud との関連では、攻撃者がクリックジャック攻撃を使用して、ユーザーの認証資格情報を取得したり、認証されたユーザーになりすまして設定を変更したりする可能性があります。クリックジャック攻撃の詳細については、Open Web Application Security Project の Web サイト上の[「クリックジャック」](https://www.owasp.org/index.php/Clickjacking)を参照してください。

## PingFederate を使用した SCIM サポートの注意点

- PingFederate の制限により、あるグループで siteRole を更新しても、そのグループ内のユーザーで siteRole の更新は開始されません。これにより、siteRole 属性の割り当てが古くなる可能性があります。この問題を回避するには、siteRole 属性の更新と並行して非カスタム属性の更新を使用して、siteRole の更新を開始します。これは、次のいずれかのオプションを使用して、手動または自動で行うことができます。
    
    - ユーザー オブジェクトでのみサイトロールを管理します。
    - グループを更新した後、そのユーザーの属性を手動で更新します。サイト ロールのように、SCIM でサポートされている属性である必要はありません。説明や名前の属性を指定できます。
    - PingFederate で OGNL 式を設定し、Ping サーバーが起動する前にグループ メンバーシップの更新を実行します。Ping サーバーを起動すると、siteRole 属性の更新がトリガーされます。
    - PingFederate で OGNL 式を設定します。さらに、反転静的グループと cron ジョブを設定して、siteRole の更新をトリガーします。
- PingFederate の OGNL 式は、ユーザーとそのグループ メンバーシップ全体の属性を評価して、siteRole を決定します。