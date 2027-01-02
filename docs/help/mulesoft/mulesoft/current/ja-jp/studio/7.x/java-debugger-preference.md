---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8178f97ba7bd73e0e0daff4d6dd875327496f4f2c6f9a8dbbb9d572fb2fcebb6
title: Java デバッガーの接続
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/java-debugger-preference.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/java-debugger-preference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fe40a7cb3f18ea0026a5d969dbebe51291f669c296350c09c13dc396bee56339
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Java デバッガーの接続

Studio では、Java デバッガーはデフォルトで切断されています。次の手順は、Studio で Java コードをデバッグする必要がある場合に Java デバッガーを接続する方法を示しています。

1. お使いの OS に合った方法でプリファレンスビューを開きます。  
    
    - MacOS では、​**\[Anypoint Studio\]**​ > ​**\[Preferences…​ (プリファレンス…​)\]**​ に移動するか、​`cmd + ,`​ を押します。
    - Windows および Linux では、​**\[Window (ウィンドウ)\]**​ > ​**\[Prefereces…​ (プリファレンス…​)\]**​ に移動します。
2. 左のナビゲーションバーで ​**\[Anypoint Studio\]**​ を展開し、​**\[Debugger (デバッガー)\]**​ を選択します。
3. **\[Connect Java Debugger (Java デバッガーを接続)\]**​ を選択します。
    
    ![connect java debugger](/mulesoft/current/ja-jp/studio/7.x/_images/connect-java-debugger.png)
4. **\[Apply and Close (適用して閉じる)\]**​ を選択します。

Studio で Java デバッガーを接続すると、後続の再デプロイでパフォーマンスが低下する可能性があります。