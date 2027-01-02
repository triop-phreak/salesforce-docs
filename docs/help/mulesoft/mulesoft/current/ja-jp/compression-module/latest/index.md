---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b0c68163fad5b61a435bc6f85cda8603807810003d723c7a709c4d6e0ad8ba05
title: Compression Module
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/compression-module/latest/index.md
canonical_url: https://docs.mulesoft.com/jp/compression-module/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 55ea8b4e9906e5054c910b622ee14634e2ebf05f9d402ebc34f47ef0b6f664c0
description: MuleSoft Documentation Site
products:
  - Compression Module
release: "2.2"
latest: true
---
# Compression Module

Compression Module v2.2

Compression Module では、最もよく使用されるファイルアーカイブツールと圧縮形式がサポートされ、Mule アプリケーションを介してそれらへのアクセスが提供されます。

ファイルアーカイブツールは、複数のファイルを 1 つのアーカイブファイルに結合してトランスポートや保存を容易にするコンピュータープログラムです。ほとんどのアーカイブツールはそのアーカイブ形式のデータ圧縮を使用して最終アーカイブのサイズを削減します。ただし、すべての圧縮アルゴリズムが複数のファイルをアーカイブできるとは限りません。一部の圧縮アルゴリズムは、単一ファイルのデータ圧縮に制限されます。

このモジュールでは、使用可能な各形式のファイルを、各形式に関連付けられたアルゴリズムにより提供される機能を失わずに、圧縮および圧縮解除します。

この機能を果たすため、このモジュールでは ​**Compress**​ 操作と ​**Decompress**​ 操作が提供され、これらを使用して、単一ファイルの圧縮と圧縮解除ができます。また、ファイルのアーカイブと抽出を行う ​**Archive**​ 操作と ​**Extract**​ 操作も提供されます。必要に応じて圧縮またはアーカイブ戦略を使用して、これらの操作を設定できます。

## [](#始める前に)始める前に

このコネクタを使用するには、以下に精通している必要があります。

- Anypoint Connector
- Mule Runtime Engine (Mule)
- Mule フローの要素とグローバル要素
- Anypoint Studio を使用した Mule アプリケーションの作成方法

アプリケーションを作成するには、Anypoint Platform および Anypoint Studio へのアクセスが必要です。

## [](#コネクタの一般的なユースケース)コネクタの一般的なユースケース

Compression Module の一般的なユースケースを次に挙げます。

- リモートサービスからのファイルのペイロードを圧縮および圧縮解除します。
- ファイルフォルダーとの間でファイルのアーカイブと抽出を行います。

これらのユースケースの例については、​[「Compression Module の例」](https://docs.mulesoft.com/jp/compression-module/latest/compression-module-examples)​を参照してください。

## [](#次のステップ)次のステップ

前提条件を満たしたら、​[Anypoint Studio](https://docs.mulesoft.com/jp/compression-module/latest/compression-module-studio-configuration)​ でアプリケーションを作成してコネクタを設定できます。

## [](#関連情報)関連情報

- [ファイルのアーカイブと抽出](https://docs.mulesoft.com/jp/compression-module/latest/compression-module-archive-extract)
- [単一ファイルの圧縮と圧縮解除](https://docs.mulesoft.com/jp/compression-module/latest/compression-module-compress-decompress)
- [Compression Module リファレンス](https://docs.mulesoft.com/jp/compression-module/latest/compression-documentation)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)