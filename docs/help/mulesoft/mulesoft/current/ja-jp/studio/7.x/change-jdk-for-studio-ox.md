---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 05defc59752784243a288db0ec19f60bf87b3de03746c4a39b25f49a6a0084bf
title: 自身の JDK を使用するための Studio の設定 (MacOS)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/change-jdk-for-studio-ox.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/change-jdk-for-studio-ox
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 070ffc37a6e49056b312588f9b5ae8f0335f23bb24cfce4e46c4af2144c9b64c
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# 自身の JDK を使用するための Studio の設定 (MacOS)

1. `/Applications`​ フォルダーに移動して、​`AnypointStudio`​ パッケージを右クリックして、​**\[Show Package Contents (パッケージコンテンツを表示)\]**​ を選択します。
2. `Contents`​ > ​`Eclipse`​ に移動し、​`AnypointStudio.ini`​ ファイルを開きます。
3. \-vm オプションを追加して特定の JDK インストールパスを参照します。
    
    ```text
    -vm
    /Library/Java/JavaVirtualMachines/jdk-11.0.11+9/Contents/Home/bin/java
    ```
    
    - `-vm`​ オプションとインストールパスは別々の行に指定する。
    - 値は Java 実行可能ファイルへの完全な絶対パスまたは相対パスとする。単に Java ホームディレクトリとしない。
    - `-vm`​ オプションは、他の Studio 固有のオプション (​`-product`​、​`--launcher.*`​ など) の後、​`-vmargs`​ オプションの前に配置する。