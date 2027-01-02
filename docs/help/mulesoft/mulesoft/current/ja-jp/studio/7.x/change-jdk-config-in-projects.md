---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 86ef7545b3b7af3308db637e2ad25e55347f8bf091ae1ad2e6ebcd872bd2c126
title: 組み込み Mule Runtime Engine を実行するための異なる JRE の選択
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/change-jdk-config-in-projects.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/change-jdk-config-in-projects
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1d00c38b9752fae0aa9758865b40cf16b89a0923d4f4c99a5441d369c925e2f9
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# 組み込み Mule Runtime Engine を実行するための異なる JRE の選択

Studio が Mule プロジェクトを実行するために使用するデフォルトの Java ランタイム環境として、インストール済みの任意の JRE を選択できます。

使用する必要がある Java 11 の特定の JDK がある場合、または JDK 1.8 にダウングレードしてアプリケーションを Mule Runtime Engine 4.1.x 以前で実行するには、JRE を変更できます。

## [](#すべての-studio-プロジェクトの-jre-バージョンの選択)すべての Studio プロジェクトの JRE バージョンの選択

1. Studio で、​**\[Anypoint Studio\]**​ をクリックし、​**\[Preferences (プリファレンス)\]**​ をクリックします。
2. **\[Java\]**​ の ​**\[Installed JREs (インストール済み JRE)\]**​ で、使用する JRE バージョンを選択します。
    
    ![installed jres](/mulesoft/current/ja-jp/studio/7.x/_images/installed-jres.png)
    
    目的のインストール済み JRE バージョンが表示されない場合、設定する必要があります。
    
    1. **\[Add…​ (追加…​)\]**​ をクリックし、インストール済み JRE の種別を選択します。
        
        - MacOS の場合は ​`MacOS X VM`​。
        - Windows と Linux の場合は ​`Standard VM`​。
    2. **\[Next (次へ)\]**​ をクリックします。
    3. **\[JRE Home (JRE ホーム)\]**​ で、​**\[Directory (ディレクトリ)\]**​ をクリックし、JRE がインストールされているフォルダーを選択します。  
        (例: `/Library/Java/JavaVirtualMachines/jdk-11.0.3.jdk/Contents/Home`​)。
    4. **\[JRE Name (JRE 名)\]**​ に JRE のわかりやすい名前を入力します。  
        例: `Java SE 11`​。
    5. **\[Finish (完了)\]**​ をクリックします。

## [](#特定のプロジェクトの-jre-バージョンの選択)特定のプロジェクトの JRE バージョンの選択

1. Studio プロジェクトを右クリックします。
2. **\[Build Path (ビルドパス)\]**​ に移動し、​**\[Configure Build Path…​ (ビルドパスの設定)\]**​ をクリックします。
3. **\[Libraries (ライブラリ)\]**​ タブで、​**JRE システムライブラリ**​を選択し、​**\[Edit (編集)\]**​ をクリックします。
4. **\[Alternate JRE (代替 JRE)\]**​ オプションを選択し、ドロップダウンメニューから目的の JRE を選択します。
    
    ![change jdk project](/mulesoft/current/ja-jp/studio/7.x/_images/change-jdk-project.png)