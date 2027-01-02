---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0a8e226ec829c2644f2d50f8ef3ed8c550bde69421aedcb52f323853d6a4c51b
title: Mule Runtime の問題とエラー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/troubleshoot-mule-runtime-errors.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/troubleshoot-mule-runtime-errors
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4b77a05323428f0b681116eef07df041cf5ac3b42158f09bb8e989780c878fbf
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# Mule Runtime の問題とエラー

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Anypoint Code Builder では、Mule Runtime Engine (Mule) のバージョン 4 インスタンスをバンドルしてインテグレーションと実装を実行します。

Mule が見つからないまたはインストールされていないことを示すエラーを受け取っていない限り、Mule のデフォルトの場所を変更しないでください。このようなエラーが発生した場合、次のプロパティを使用して Mule へのパスを変更することができます。

- **Mule Runtimes Directory (Mule Runtime ディレクトリ)**​: Mule インストールのデフォルトの場所。
    
    デフォルト値: `/Users/<user-name>/muleRuntimes/`
- **Mule Home (Mule ホーム)**​: Mule インスタンスのルートファイルを参照するフルパス。
    
    デフォルト値: `/Users/<user-name>/muleRuntimes/<mule-runtime-installation>`

## [](#mule-runtime-is-not-installed-mule-runtime-がインストールされていません)Mule Runtime Is Not Installed (Mule Runtime がインストールされていません)

エラー​`「Mule Runtime Is Not Installed, You Must Configure a Mule Runtime to Enable This Feature (Mule Runtime がインストールされていません。この機能を有効にするには、Mule Runtime を設定する必要があります)」`​は、​**\[Mule Home (Mule ホーム)\]**​ と ​**\[Mule Runtimes Directory (Mule Runtime ディレクトリ)\]**​ が誤って設定されているか空であり、実行中の Mule インスタンスが機能で必要とされる場合に発生します。たとえば、オートコンプリート機能やデバッグ機能では、Mule が実行されている必要があります。

この問題をトラブルシューティングするには、次の手順を使用します。

1. **\[Mule\] > \[Runtime: Mule Home (Runtime: Mule ホーム)\]**​ プロパティと ​**\[Mule\] > \[Runtime: Mule Runtimes Directory (Runtime: Mule Runtime ディレクトリ)\]**​ プロパティを見つけます。
    
    ![Anypoint Code Builder メニューパネルで強調表示されている \[Settings (設定)\] 歯車アイコン](_images/open-settings.png)
2. Mule Runtime が含まれるフォルダーへのフルパスを指定します。この項目は空にはできません。
    
    ![Mule Runtime Engine とそのバージョンのデフォルトのディレクトリの場所](/mulesoft/current/ja-jp/anypoint-code-builder/_images/mule-runtimes-settings.png)

## [](#no-mule-runtime-found-mule-runtime-が見つかりません)No Mule Runtime Found (Mule Runtime が見つかりません)

「​`No Mule runtime found. To perform this action, you must have Mule runtime configured. (Mule Runtime が見つかりません。このアクションを実行するには、Mule Runtime を設定する必要があります。)`​」という警告は、Mule が適切に設定されていない場合に Anypoint Code Builder を開くと発生します。 **\[Mule Home (Mule ホーム)\]**​ 項目または ​**\[Mule Runtimes Directory (Mule Runtime ディレクトリ)\]**​ 項目が誤って設定されているか、空です。

この問題をトラブルシューティングするには、次の手順を使用します。

1. \[Anypoint Code Builder\] ビューに移動して、​**\[Open ACB Settings (ACB 設定を開く)\]**​ アイコンを選択します。
    
    ![open settings](/mulesoft/current/ja-jp/anypoint-code-builder/_images/open-settings.png)
2. **\[Mule\] > \[Runtime: Mule Home (Runtime: Mule ホーム)\]**​ プロパティと ​**\[Mule\] > \[Runtime: Mule Runtimes Directory (Runtime: Mule Runtime ディレクトリ)\]**​ プロパティを見つけます。
    
    ![mule runtimes settings](/mulesoft/current/ja-jp/anypoint-code-builder/_images/mule-runtimes-settings.png)
3. Mule Runtime が含まれるフォルダーへのフルパスを指定します。この項目は空にはできません。

## [](#please-download-and-install-a-jdk-to-compile-your-project-jdk-をダウンロードしてインストールしプロジェクトをコンパイルしてください)Please Download and Install a JDK to Compile Your Project (JDK をダウンロードしてインストールし、プロジェクトをコンパイルしてください)

この要求は MuleSoft または Anypoint Code Builder からでは​_ありません_​。

![troubleshoot download java notification](/mulesoft/current/ja-jp/anypoint-code-builder/_images/troubleshoot-download-java-notification.png)

この機能を使用する代わりに、​**Download Mule Runtime and Java Versions**​ コマンドを使用できます。[Version Settings for Mule, Java, and Connectors](https://docs.mulesoft.com/anypoint-code-builder/int-versions)も参照してください。