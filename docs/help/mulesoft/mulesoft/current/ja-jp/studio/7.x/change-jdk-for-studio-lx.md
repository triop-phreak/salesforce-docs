---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 729a0e54292cdc8b30b0889627c70cfc3681314623da009eef6683e646de64cd
title: 自身の JDK を使用するための Studio の設定 (Linux)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/change-jdk-for-studio-lx.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/change-jdk-for-studio-lx
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8aae2fb183160236632fc016357d0e3ed5c9f1aab48b2407fa4555a0359acfe8
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# 自身の JDK を使用するための Studio の設定 (Linux)

1. `/usr/lib/anypointstudio/anypointstudio.ini`​ で ​`AnypointStudio.ini`​ ファイルを探します。
2. `-vm`​ オプションを追加して特定の JDK インストールパスを参照します。
    
    ```text
    -vm
    /opt/jdk-11.0.11+9/bin/java
    ```
    
    - `-vm`​ オプションとインストールパスは別々の行に指定する。
    - 値は Java 実行可能ファイルへの完全な絶対パスまたは相対パスとする。単に Java ホームディレクトリとしない。
    - `-vm`​ オプションは、他の Studio 固有のオプション (​`-product`​、​`--launcher.*`​ など) の後、​`-vmargs`​ オプションの前に配置する。