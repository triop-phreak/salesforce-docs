---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c84bf78785ceb18b95516471c35b8539574611892ec054df63830f4676466c52
title: サーバーとの通信中にエラーが発生しました (403)
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a242d020ae7f0c8458cec707edf220c72bf4646b70920b0ffea15d80df33129c
description: Resolve the server communication error 403 during trusted authentication.
---
[メイン コンテンツに進む](#main-content)

# サーバーとの通信中にエラーが発生しました (403)

Tableau Server が信頼できる認証用に設定されている場合、ブラウザーで新しいビューを開き、以前に開いたビューに戻ろうとした後に上記のエラーが表示される可能性があります。

Tableau Server では、[tsm configuration set のオプション](https://help.tableau.com/v0.0/server-linux/ja-jp/cli_configuration-set_tsm.htm)`vizqlserver.protect_sessions` (既定では `true` に設定されています) を通じて、VizQL セッションが無許可で再使用されないようにするための保護を提供します。Tableau Server は信頼できる認証を行うように構成されているため、このレベルの保護は不要な場合があります。このオプションを無効にするには、[tsm configuration set のオプション](https://help.tableau.com/v0.0/server-linux/ja-jp/cli_configuration-set_tsm.htm)を使用して `vizqlserver.protect_sessions` を `false` に変更します。2024.2.0 以降、Tableau Server は常に、元のユーザーがサインアウトした後に VizQL セッションが再度使用されるのを防止します。