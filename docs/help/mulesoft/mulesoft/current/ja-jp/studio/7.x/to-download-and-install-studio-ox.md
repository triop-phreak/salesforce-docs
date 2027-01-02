---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a09f1ef5fcf43f56de1573c53edf895a213f3a4c3565073cc8510d898ed57019
title: Anypoint Studio のダウンロードおよびインストール (OS X)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/to-download-and-install-studio-ox.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/to-download-and-install-studio-ox
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b6eeed249795c5dc68cd1c4f57734b0dd54493bf0441a1231dda4bc08aef68db
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Anypoint Studio のダウンロードおよびインストール (OS X)

1. [\[Download Site (ダウンロードサイト)](https://www.mulesoft.com/lp/dl/studio)\]​ から Anypoint Studio インストールファイルをダウンロードします。
2. Anypoint Studio パッケージを抽出し、​`/Applications`​ ディレクトリに移動します。
3. 抽出した Anypoint Studio を開きます。
    
    1. ゲートキーパーが安全ではないアプリケーションとして Studio にフラグを付けることがあります。
        
        ![studio blocked gatekeeper](/mulesoft/current/ja-jp/studio/7.x/_images/studio-blocked-gatekeeper.png)
    2. Studio を開くには、​**\[System Preferences (システム設定)\]**​ > ​**\[Security and Privacy (セキュリティとプライバシー)\]**​ に移動して、​**\[General (一般)\]**​ タブで ​**\[Open Anyway (このまま開く)\]**​ を選択します。
        
        ![open anyway gatekeeper](/mulesoft/current/ja-jp/studio/7.x/_images/open-anyway-gatekeeper.png)
4. \[OK\] をクリックして、デフォルトのワークスペースを受け入れます。  
    
    - Anypoint Studio では Unix および Linux システムで使用されるチルダ (​`~`​) が展開されないため、ワークスペースを定義するときは絶対パスを使用する必要があります。
    - 既存のワークスペースを使用する場合、Anypoint Studio 7.0 以降を使用してそのワークスペースが作成されている必要があります。  
        プロジェクト、エクスポート形式、XML、およびスクリプト言語の構造が Mule 3.x で使用されるものとは異なるため、Studio 7.x では Mule 4.x プロジェクトのみがサポートされます。