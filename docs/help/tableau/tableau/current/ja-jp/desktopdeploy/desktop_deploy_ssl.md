---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 135c9095893b6a39d7acac74bf38227c4582dfcd56c41a9f8f5608f47dae4ab9
title: SSL の構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/desktopdeploy/desktop_deploy_ssl.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4836a8522b7b790a27ac3da857a37ca86219afc5c1d20a512acee53843b7160d
description: Configure SSL to connect Tableau Desktop and Prep Builder to a server using SSL.
products:
  - Tableau Desktop
  - Tableau Prep
---
[メイン コンテンツに進む](#main-content)

# SSL の構成

オプションとして、Secure Socket Layer (SSL) 暗号化を設定すると、SSL を使用しているサーバーに Tableau Desktop と Prep Builder を接続できるようになります。Tableau Desktop と Prep がインストールされているコンピューターに、必要なルート証明書がインストールされていることを確認する必要があります。

**重要:** Tableau は OpenSSL 3.1.0 から OpenSSL 3.4.0 にアップグレードします。この変更は、Tableau Cloud では 2025 年 6 月に、Tableau Desktop および Prep ではバージョン 2025.2.0 で行われます。Tableau Server は、バージョン 2025.3 で OpenSSL 3.4.0 の使用を開始します。この変更が重要であるのは、OpenSSL 3.4.0 が既定で 2048 ビット以上のキーを必要とするレベル 2 セキュリティに設定されているためです。長年にわたって、Tableau ではこの長さのキーが推奨されていますが、レベル 1 セキュリティを使用する場合は、新しいキー ペアを生成して展開する必要があります。推奨に従って 2048 ビット以上のキーを生成して使用している場合は、何もする必要はありません。キー生成の詳細については、Tableau Server ヘルプの「[SSL キーの生成](https://help.tableau.com/current/server/ja-jp/ssl_cert_create.htm#generate-a-key)」を参照してください。

IT 部門またはシステム管理者と連携して、これらのステップを完了させてください。

Tableau Server で SSL 暗号化を構成する方法の詳細については、[「外部 SSL の構成」](https://help.tableau.com/current/server/ja-jp/ssl_config.htm)を参照してください。

## Tableau Desktop および Tableau Prep Builder の SSL の構成

**Windows**

1. 証明書ファイル (.crt) を Tableau Desktop または Tableau Prep Builder を実行しているコンピューターにコピーします。
2. 証明書ファイルをダブルクリックし、\[証明書のインストール\] > **\[次へ\]** の順にクリックします。
3. \[すべての証明書を次のストアに配置\] を選択します。
    
    参照して \[信頼されたルート証明機関\] を選択し、\[OK\] > \[次へ\] > \[完了\] をクリックします。
4. SSL 証明書チェーン ファイルが Tableau Server で構成されていることを確認します。
5. 証明書のインポートが完了するのを待機し、\[OK\] をクリックします。
6. Windows 証明書ストアに Tableau Server CA の重複する証明書がないことを確認します。
    
    1. \[スタート\] メニューから `certmgr` と入力し、\[コンピューター証明書の管理\] を開きます。
    2. \[信頼されたルート証明機関\] > \[証明書\] に移動します。
    3. Tableau Server の重複する証明書がある場合には、それぞれの証明書を開き、\[詳細\] タブで \[シリアル番号\] を確認します。
    4. シリアル番号が正しい Tableau Server 証明書と一致しない Tableau Server 証明書をすべて削除します。
    5. \[中間証明機関\] > \[証明書\] で重複するすべて Tableau Server 証明書に関し、ステップ 3 と 4 に従います。

**Mac**

1. SSL 証明書チェーン ファイルが Tableau Server で構成されていることを確認します。
2. ルート証明書をコンピューターのキーチェーンに追加し、お使いのコンピューターで証明機関が信頼されるようにします。詳細については、Apple サポート サイトの [Add certificates to a keychain using Keychain Access on Mac](https://support.apple.com/guide/keychain-access/add-certificates-to-a-keychain-kyca2431/mac) を参照してください。
    
    **免責条項**: 外部 Web サイトへのリンクが正確かつ最新で関連性が高いものであるように確保するために極力努めていますが、Tableau では外部プロバイダーによって維持されているページの正確性または新鮮度について責任は負いかねます。コンテンツに関する質問の答えを求める場合、外部サイトにお問い合わせください。