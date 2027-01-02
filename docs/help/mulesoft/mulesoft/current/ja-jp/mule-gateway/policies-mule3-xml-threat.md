---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ef69ae84d66e1d47a50f6203195e11e15e593f4462ff6fc63d44b4afcbbb4225
title: XML 脅威保護
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-gateway/policies-mule3-xml-threat.md
canonical_url: https://docs.mulesoft.com/jp/mule-gateway/policies-mule3-xml-threat
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f7c820d3e1ab84cde8c50d140d9c63ab7c14989a614406a4b39d24ee8bf36495
description: MuleSoft Documentation Site
products:
  - Mule ゲートウェイ
latest: true
---
# XML 脅威保護

XML アプリケーションへの悪意のある攻撃は、通常、大きな再帰ペイロード、XPath/XSLT または SQL インジェクション、CData を伴います。XML 脅威保護ポリシーを使用することで、XML コード内で最大ノード深度、テキストノードの長さなどのサイズを制限し、悪意のある攻撃を阻止できます。たとえば、CData からの侵入を防ぐためにコメントのサイズを制限できます。

## [](#xml-アプリケーションの保護)XML アプリケーションの保護

XML アプリケーションを保護する手順を使用して、XML 脅威保護を設定します。

XML 脅威保護を設定します。制限を設定し、\[Apply (適用)\] をクリックして XML コードの保護を開始します。次の例は、XML 脅威保護ポリシーの設定を示しています。

![xml threat policy](/mulesoft/current/ja-jp/mule-gateway/_images/xml-threat-policy.png)

## [](#xml-脅威保護ポリシーへの応答)XML 脅威保護ポリシーへの応答

- 200
    
    メッセージが正常に送信されました。
- 400 Bad Request (400 不正な要求)
    
    要求が、設定された制限に違反している場合は、「Bad Request (不正な要求)」エラーが発生します。