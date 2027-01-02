---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 04d0117b64e739c136503682bc2e67a8a162af9306e2d9f22b0fb940c07cf91e
title: 自身の JDK を使用するための Studio の設定 (Windows)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/change-jdk-for-studio-wx.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/change-jdk-for-studio-wx
source_site: docs.mulesoft.com
content_type: documentation
content_hash: edc8b2dcd286b3a5d73977d32ed74118afb271825f1bdc670036da0c93c19e94
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# 自身の JDK を使用するための Studio の設定 (Windows)

1. Anypoint Studio のインストールディレクトリ内で ​`AnypointStudio.ini`​ ファイルを探します。
2. `-vm`​ オプションを追加して特定の JDK インストールパスを参照します。
    
    ```text
    -vm
    C:\Program Files\Java\jdk-11.0.11+9\bin\javaw.exe
    ```
    
    - `-vm`​ オプションとインストールパスは別々の行に指定する。
    - 値は Java 実行可能ファイルへの完全な絶対パスまたは相対パスとする。単に Java ホームディレクトリとしない。
    - `-vm`​ オプションは、他の Studio 固有のオプション (​`-product`​、​`--launcher.*`​ など) の後、​`-vmargs`​ オプションの前に配置する。
        
        Anypoint Studio の開始中に​**「Java was started but returned exit code=1 (Java は開始されましたが、終了コード=1 が返されました)」**​と表示された場合、​`jvm.dll`​ を参照するように ​`-vm`​ 引数を変更します。
        
        ```text
        -vm
        C:\Program Files\Java\jdk-11.0.11+9\jre\bin\server\jvm.dll
        ```