---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5659e14ab8b373222a77c57982df400be6ef5e60a62209b9efeee394a23ef156
title: Tableau Server でのカスタム フォントの使用
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/customize_fonts.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 631350010c5005024e0663f0907672c04614e6f8c1f70d05f0e8748e2ce7c3ba
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server でのカスタム フォントの使用

Tableau Server でカスタム フォントを使用できます。これを実行する際は、意図した体験をユーザーに対して確実に提供するために、次の内容を念頭に置いてください。

\-- Tableau Server を実行中のコンピューターにフォントがインストールされている必要があります。Windows サーバーでは、すべてのユーザーにフォントをインストールします (\[すべてのユーザーにインストール\] を選択します)。フォントをインストールしたら、Tableau Server を再起動して新しいフォントを使用します。
- フォントは、Tableau Server に接続されるクライアント コンピューター上にインストールする必要があります。フォントをブラウザーで正常に表示するには、そのフォントがローカルにインストールされている必要があります。
- ベスト プラクティスとして、「web safe」を使用します。(すべての主要ブラウザーに既定でインストールされているフォント) を使用します。これにより、フォントがクライアント マシン上で正しく表示される可能性が高まります。
- ブラウザーが異なると、同じフォントでもレンダリング方法が異なります。そのため、クライアント ブラウザーのカスタムのフォントがインストールされていても、異なるブラウザーで表示すると外観が異なる場合があります。この違いは、意図的な効果を出すためにコメントやタイトルで特定のスペースを使用している場合に顕著になる可能性があります。

**注:** Windows でのフォントのインストールの詳細については、[Microsoft ナレッジ ベース](https://support.microsoft.com/ja-jp/kb/314960)を参照してください。