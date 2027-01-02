---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0bb318e8349c0da56ac6cd33977c533f442d56c4cfd70703e07890fe07cb3aae
title: Tableau Desktop および Tableau Prep のライセンスの維持
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/license_subscriptions_enterprise.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/license_subscriptions_enterprise.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49db22a741cb2b43bb64e397fcd0651d3ec28cf32f835826ef27d306b20515de
description: Maintain term licenses for Tableau Desktop and Tableau Prep.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# Tableau Desktop および Tableau Prep のライセンスの維持

Tableau Desktop および Tableau Prep Builder のライセンスは、期間ライセンス モデルで利用可能です。新しい Tableau Server または新しい Tableau Cloud のサブスクリプションの購入時には、Tableau Desktop または Tableau Prep Builder のプロダクト キーは発行されなくなりました。代わりに、ログインベースのライセンス管理 を使用してアクティブ化し、Tableau Server または Tableau Cloud にサインインします。詳細については、「[ログインベースのライセンス管理を使用して Tableau をアクティブ化する](https://help.tableau.com/current/online/ja-jp/license_lblm.htm)」を参照してください。

サービスを中断なく使用し続けるには、期間ライセンスの更新、およびプロダクト キーの更新が必要です。特定期間が終了するたびに期間ライセンスを継続的に更新できます。期間ライセンスを更新せずにその期間が終了すると、Tableau は動作しなくなるため、ソフトウェアにアクセスできなくなります。ライセンスの更新の詳細については、[「Tableau ライセンスの更新方法」](https://www.tableau.com/ja-jp/support/renew)を参照してください。

**注**: Tableau Prep のトライアル版ライセンスは、設定された期間、通常は 14 日間が経過すると有効期限切れになります。トライアル期間の終了後、製品を引き続き使用するには、[ライセンスを購入](https://www.tableau.com/ja-jp/pricing/individual)する必要があります。

## ライセンスに関するデータの確認

Tableau Desktop または Tableau Prep のインストール後、アプリケーションを開いてから、トップ メニューより \[ヘルプ\] > \[プロダクト キーの管理\] に移動し、所有しているライセンスのタイプおよび有効期限の時期に関する情報を確認します。

また、仮想デスクトップ (ATR) オプションを使用していない場合、このダイアログからはプロダクト キーのアクティブ化や非アクティブ化、メンテナンス プロダクト キーの更新を行うこともできます。

**注**: Tableau は幅広い機能を利用できる期間ライセンスを提供しています。所有しているライセンスのタイプは、\[製品\] フィールドに表示されています。利用可能なユーザーベース ライセンスのさまざまなタイプの詳細は、Tableau Server ヘルプの[「ユーザーベースのライセンス」](https://help.tableau.com/current/server/ja-jp/license_server_overview.htm#user-based)を参照してください。  
  
既存の Tableau Desktop ユーザーは永続 (永久) ライセンスを所有している可能性があります。永続ライセンスには有効期限がなく、\[プロダクト キーの管理\] ダイアログ ボックスの \[ライセンスの有効期限\] フィールドには、\[Permanet (永続)\] と表示されます。とはいえ、製品アップデートにアクセスし、テクニカル サポートを受けるには、サポートおよびメンテナンス サービスを購入する必要があります。サービスを継続的に受けるには、これらのサービスを更新する必要があります。永続 (永久) ライセンスは Tableau Desktop では利用できなくなります。

![\[更新\] ボタンが強調表示された \[プロダクト キーの管理\] ダイアログ。](Img/licensekey_refresh.png)

プロダクト キーに関して対応を取るには、以下のボタンを使用します。

- 更新 (ログインベースのライセンス管理 および仮想 Desktop を使用していない場合のみ): 有効期限がまもなく切れるメンテナンス ライセンスを更新するには、\[更新\] ボタンをクリックし、Tableau Desktop を閉じてから再起動します。\[メンテナンスの有効期限\] の日付が更新されない場合は、キーまたはメンテナンス契約が変更されている可能性があるため、ライセンス管理者に確認してください。
    
    上記の \[プロダクト キーの管理\] ダイアログ ボックスに示すように、ライセンスの有効期限の値が "永続" として表示されているプロダクト キーは、従来のプロダクト キーです。Tableau カスタマー ポータルに表示されるメンテナンス終了日が、Desktop の \[プロダクト キーの管理\] ダイアログ ボックスに反映されている日付よりも後の場合は、いつでも永続プロダクト キーを更新できます。
    
    プロダクト キーが有効期限に達した場合 (非永続的なプロダクト キー)、プロダクト キーを更新することはできません。Tableau カスタマー ポータルにアクセスして、最新のサブスクリプション プロダクト キーを入手し、新しいアクティブ化を実行します。プロダクト キーが有効期限に達していない場合は、プロダクト キーを更新できます。期限が切れていないプロダクト キーを更新すると、プロダクト キーは変更されず、\[ライセンスの有効期限\] の値のみが変更されます。プロダクト キーは、有効期限に達したときに変更されます。
    
    コマンド ラインからメンテナンス キーを更新するには、Tableau Desktop および Tableau Prep 展開ガイドの[「プロダクト キーの更新」](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_automate.htm#refresh-the-product-key-tableau-desktop-only)を参照してください。
    
    **注:**Tableau Desktop がオフラインの場合は、プロダクト キーを更新できません。Tableau Desktop をオフライン モードでライセンス認証する場合は、Tableau カスタマー ポータルから新しいキーを取得し、ライセンス認証する必要があります。
- 非アクティブ化 (ログインベースのライセンス管理 および仮想 Desktop を使用していない場合のみ) プロダクト キーを非アクティブ化するには、リストからプロダクト キーを選択し、\[Deactivate (非アクティブ化)\] をクリックします。プロダクト キーを別のコンピューターに移動する必要がある場合や、このコンピューターでプロダクト キーが必要なくなった場合にプロダクト キーのライセンス認証を解除します。
    
    プロダクト キーのライセンス認証解除の詳細については、Tableau Desktop および Tableau Prep 展開ガイドの[「プロダクト キーの移動またはライセンス認証の解除」](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_move_or_deactivate.htm)を参照してください。
- **ライセンス認証**: Tableau Desktop または Tableau Prep のインストール後、\[ライセンス認証\] をクリックしてライセンス認証ダイアログを開き、プロダクト キーを入力します。エラーが出て、Tableau Desktop または Tableau Prep をプロダクト キーを使ってライセンス認証できない場合は、[Tableau サポート](https://www.tableau.com/ja-jp/support/case#create_case)に連絡してください。
    
    プロダクト キーの[ライセンス認証](https://help.tableau.com/current/pro/desktop/ja-jp/license_activation.htm)に関する詳細については、Tableau Desktop および Tableau Prep 展開ガイドの[「製品をライセンス認証して登録する」](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_download_and_install.htm#activate-and-register-your-product)を参照してください。

## ダウンタイム ゼロのライセンス発行を使用して、プロダクト キーを自動的に更新する

Tableau バージョン 2021.1 以降、インターネットに接続されている Tableau Desktop および Tableau Prep Builder のユーザーは、プロダクト キーを手動で更新する必要はありません。ユーザーが Tableau Desktop または Tableau Prep Builder にサインインしている場合、サブスクリプションの有効期限の 14 日前に、ユーザーによるアクションを必要とすることなく、期間ライセンスが自動的に更新されます。永続的なプロダクト キーは自動的に更新されないため、\[プロダクト キーの管理\] メニュー オプションを使用して手動で更新する必要があります。

Tableau Desktop および Tableau Prep Builder がアクティブなプロダクト キーのサイレント更新を試みます。サイレント更新が失敗した場合、ライセンスの有効期限が切れる 14 日前にユーザーに警告が表示されます。Tableau は、プロダクト キーの更新を 3 回 (ライセンスの有効期限の 14 日前、2 日前、1 日前) 試みて、サブスクリプションの更新時にライセンスの有効期限が延長されるようにします。プロダクト キーは、その期間に Tableau Desktop ユーザーが Tableau Desktop にサインインしなければ、更新されません。Tableau Desktop に毎日サインインしていないユーザーは、\[プロダクト キーの管理\] メニュー オプションを使用してプロダクト キーを更新する必要があります。

## Tableau Desktop のライセンス使用状況と有効期限データの追跡

Tableau Server で Tableau Desktop のライセンス使用状況と有効期限データを追跡する場合は、設定した間隔で Tableau Server にライセンス データを送信するように Tableau Desktop を構成し、Tableau Server でレポート作成を有効にする必要があります。

これにより、サーバー管理者は 2 種類のレポートにアクセスできます。

- デスクトップ ライセンスの使用率: サーバー管理者はこのレポートで、組織内の Tableau Desktop ライセンスの使用状況データを確認できます。
- デスクトップ ライセンスの有効期限: サーバー管理者はこのレポートで、有効期限が切れた、またはメンテナンス更新が必要な Tableau Desktop ライセンスを把握することができます。

Tableau Desktop および Tableau Server でライセンス レポートが構成されており、Tableau Server に管理者としてサインインした場合、これら 2 種類のレポートは \[分析\] セクションの \[サーバー ステータス\] ページにあるリストに表示されます。

![さまざまなサーバー ステータス ダッシュボード。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/server_status_licensing.png)

これらのレポートがリストに表示されない場合、Tableau Desktop および Tableau Server で Tableau Desktop 使用状況レポートが構成されていない場合があります。

Tableau Desktop および Tableau Server での使用状況レポート作成の構成方法の詳細については、Tableau Desktop および Tableau Prep 導入ガイドの「[Tableau Desktop ライセンスの使用状況の管理](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_reporting_admin.htm)」を参照してください。

## その他のリソース

ライセンス管理の詳細については、以下のトピックを参照してください。

- プロダクト キーを確認して Tableau Desktop または Tableau Prep Builder をライセンス認証するには、[「プロダクト キーを探す」](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_download_and_install.htm#wheres-my-product-key)を参照してください。
- プロダクト キーのライセンス認証を解除したり、別のコンピューターに移動したりするには、「[Tableau Desktop の移動または有効化の解除](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_move_or_deactivate.htm)」を参照してください。
- 非永続的な仮想デスクトップや定期的にイメージが再適用されるコンピューターのプロダクト キーの詳細については、[「仮想デスクトップ サポートの構成」](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_license_deactivate.htm)を参照してください。
- Tableau Server または Tableau Cloud のプロダクト キー管理の詳細については、「ライセンス発行の概要」 ([Linux](https://help.tableau.com/current/server-linux/ja-jp/license_server_overview.htm) | [Windows](https://help.tableau.com/current/server/ja-jp/license_server_overview.htm)) を参照してください。
- ライセンス更新プロセスの詳細について、またはライセンスを更新するには、[「Tableau ライセンスの更新方法」](https://www.tableau.com/ja-jp/support/renew)を参照してください。