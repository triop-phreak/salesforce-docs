---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b93187b9038c58c9a8cdc0875a7bd6f8d3fbf97769389202da8caf27a4ac859
title: サーバーとの通信中にエラーが発生しました (403)
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8829298e88a660bb00923251eaafe35dc26dd20749f4129f38217f386ddfe58c
description: Resolve the server communication error 403 during trusted authentication.
---
[メイン コンテンツに進む](#main-content)

# サーバーとの通信中にエラーが発生しました (403)

Tableau Server が信頼できる認証用に設定されている場合、ブラウザーで新しいビューを開き、以前に開いたビューに戻ろうとした後に上記のエラーが表示される可能性があります。

Tableau Server では、[tsm configuration set のオプション](https://help.tableau.com/v0.0/server/ja-jp/cli_configuration-set_tsm.htm)`vizqlserver.protect_sessions` (既定では `true` に設定されています) を通じて、VizQL セッションが無許可で再使用されないようにするための保護を提供します。Tableau Server は信頼できる認証を行うように構成されているため、このレベルの保護は不要な場合があります。このオプションを無効にするには、[tsm configuration set のオプション](https://help.tableau.com/v0.0/server/ja-jp/cli_configuration-set_tsm.htm)を使用して `vizqlserver.protect_sessions` を `false` に変更します。2024.2.0 以降、Tableau Server は常に、元のユーザーがサインアウトした後に VizQL セッションが再度使用されるのを防止します。