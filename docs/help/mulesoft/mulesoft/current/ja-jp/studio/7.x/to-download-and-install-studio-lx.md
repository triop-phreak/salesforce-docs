---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 738a499e33947b0b7a258407dcc39e9819237a79f7150f9e32a42c837ebd5630
title: Anypoint Studio のダウンロードおよびインストール (Linux)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/to-download-and-install-studio-lx.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/to-download-and-install-studio-lx
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ed5e9ffd55f49008012c17b74edb00029dc17f191de6ad0a8ad802a7f821b659
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Anypoint Studio のダウンロードおよびインストール (Linux)

## [](#前提条件)前提条件

- Linux で Studio テーマをサポートするには、GTK バージョン 3 をインストールします。
- [\[Download Site (ダウンロードサイト)](https://www.mulesoft.com/lp/dl/studio)\]​ から Anypoint Studio インストールファイルをダウンロードします。

## [](#インストール)インストール

1. 抽出した Anypoint Studio を開きます。
2. **\[OK\]**​ をクリックして、デフォルトのワークスペースを受け入れます。
    
    - Anypoint Studio では Unix および Linux システムで使用されるチルダ (​`~`​) が展開されないため、ワークスペースを定義するときは絶対パスを使用する必要があります。
    - 既存のワークスペースを使用する場合、Anypoint Studio 7.0 以降を使用してそのワークスペースが作成されている必要があります。  
        プロジェクト、エクスポート形式、XML、およびスクリプト言語の構造が Mule 3.x で使用されるものとは異なるため、Studio 7.x では Mule 4.x プロジェクトのみがサポートされます。