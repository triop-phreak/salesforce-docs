---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3e72fd72483491c1b2728b342ef5897aa13fa8a221f2f7de5c93b1366753b890
title: Mule 3 ユーザー向けの Mule 4 の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.3/intro-overview.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.3/intro-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c7fae1af36b81cc68a21cd3a4e932cb0ac61e425362f9178838e1c659406cb88
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
# Mule 3 ユーザー向けの Mule 4 の概要

すでに Mule 3 を使用していて、最近 Mule 4 に移行した場合は、以下の概要を読んで Mule 4 での主な変更点について学習してください。  

すでに Mule 4 を使い慣れている場合は、以下は読まずに ​[Mule Runtime](https://docs.mulesoft.com/jp/mule-runtime/4.3/)​ ドキュメントに進んでください。

Mule 4 では式言語が簡便になり、管理の複雑性が軽減したため、Mule 3 よりも迅速に実用化して、アプリケーションの提供を加速することができます。

概念上、Mule 4 は Mule 3 の進化型と考えることができます。アプリケーション、フロー、コネクタ、DataWeave など多くの中核的な概念は同じです。けれども、簡素化されているため、習得する内容や管理する事項が少なくなります。

この概要では、Mule 4 の変更内容を大まかに説明し、基本的な事項をすぐに習得できるようにします。次のトピックについて説明します。

- [Mule メッセージ](https://docs.mulesoft.com/jp/mule-runtime/4.3/intro-mule-message)
    
    Mule メッセージの構造が進化し、プロパティを簡単に操作できるようになり、コネクタ全体の一貫性が向上しています。
- [式言語](https://docs.mulesoft.com/jp/mule-runtime/4.3/intro-expressions)
    
    Mule の式言語が DataWeave 言語に切り替えられ、データを簡単に操作できるようになり、Mule の知識を習得しやすくなりました。
- [コネクタ](https://docs.mulesoft.com/jp/mule-runtime/4.3/intro-connectors)
    
    Mule 4 で接続のアプローチが統一されました。Mule 3 のトランスポートが新しい操作指向のコネクタに切り替えられました。コネクタは使いやすく、デフォルトの標準設定が改善され、新しい高度な機能を備えています。
- [エラー処理](https://docs.mulesoft.com/jp/mule-runtime/4.3/intro-error-handlers)
    
    新しい Try スコープでエラーをより簡単かつ強力に処理します。
- [DataWeave](https://docs.mulesoft.com/jp/mule-runtime/4.3/intro-dataweave2)
    
    DataWeave には、構文を簡潔にし、習得しやすくするための若干の変更が行われています。
- [Studio 7](https://docs.mulesoft.com/jp/mule-runtime/4.3/intro-studio)
    
    簡便なパレット、Maven インテグレーションの改善など多くの点で使いやすさが向上しています。
- [Runtime Engine](https://docs.mulesoft.com/jp/mule-runtime/4.3/intro-engine)
    
    内部の実行エンジンが、自己調整する非ブロック型のリアクティブエンジンに刷新されました。このため、パフォーマンスと標準の拡張性が向上しています。