---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9ed06567f19ef041dd9a97a9083f68174da0328c6a83d738f645c895a1f4494f
title: テンプレートから新しいコミュニティを作成するときのエラー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-community-manager/troubleshooting-error-when-creating-new-community-from-template.md
canonical_url: https://docs.mulesoft.com/jp/api-community-manager/troubleshooting-error-when-creating-new-community-from-template
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f1000ef752faad33f2168a320dc17ecd39e03f4c407d55498f1ce85e51a1580b
description: MuleSoft Documentation Site
products:
  - API コミュニティマネージャー
latest: true
---
# テンプレートから新しいコミュニティを作成するときのエラー

テンプレートから新しいコミュニティを作成するときにエラー ​`An unexpected error occurred. Try again or contact your Salesforce administrator for help`​ が表示される場合は、​**\[設定\]**​ > ​**\[カスタムコード\]**​ > ​**\[Apex クラス\]**​ を開いて ​**\[すべてのクラスをコンパイル\]**​ をクリックし、すべての Apex クラスをコンパイルします。数分で、ページにメッセージ ​`Compilation Complete: Compilation Successful`​ が表示されます。

Apex クラスのコンパイルについての詳細は、Salesforce ヘルプ記事​[「Apex クラスの管理」](https://help.salesforce.com/articleView?id=sf.code_manage_packages.htm&type=5)を参照してください。