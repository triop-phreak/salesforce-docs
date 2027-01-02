---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3d29eb66f78692714896fc21e20700efb6e5c962e3e25fe9bd2b52176693c243
title: アセットの削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/exchange/to-delete-asset.md
canonical_url: https://docs.mulesoft.com/jp/exchange/to-delete-asset
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 25a0114b6aec30f09f351b568d7cedd3d53eb1bba5c38bd23645972b296e6d87
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
# アセットの削除

作成後の最初の 7 日以内にアセットを削除し、そのアセットの名前、グループ、アセット ID、およびバージョンを再利用できます。最初の 7 日以内の削除は​_物理削除_​と呼ばれます。

7 日後にアセットを削除した場合、その名前、ビジネスグループ名、アカウント ID、およびバージョンを再利用することはできません。 7 日後の削除は​_論理削除_​と呼ばれます。7 日後にアセット名を再利用する場合は、新しいバージョン番号を選択するか、アセットを別のビジネスグループに含めます。

物理削除または論理削除の後に、アセットを復旧または復元することはできません。

連動しているアセットを持つアセットバージョンを削除しようとすると、Exchange は警告を表示します。連動関係を削除してから、アセットバージョンを削除してください。

連動している API インスタンスを持つ API またはポリシーアセットバージョンを削除しようとすると、Exchange は警告を表示します。連動関係を削除してから、アセットバージョンを削除してください。​**\[API instances (API インスタンス)\]**​ ページには、各 API アセットのインスタンスが表示されます。

管理 API インスタンスに適用されているポリシーアセットは削除できません。ポリシーアセットのページにある ​**\[APIs using this policy (このポリシーを使用している API)\]**​ タブには、そのポリシーが適用されている API インスタンスが表示されています。API Manager を使用してインスタンスからポリシーを削除し、その後でポリシーを削除します。

アセットのパッチバージョンを削除する手順は、次のとおりです。

1. アセットの詳細ペインで、​**\[Manage versions (バージョンを管理)\]**​ をクリックします。
2. 3 つのドットのメニューをクリックして、​**\[Delete version (バージョンを削除)\]**​ を選択します。

アセット全体を削除するには、そのパッチバージョンをすべて削除します。

## [](#関連情報)関連情報

- [RAML バージョンを変更する方法](https://docs.mulesoft.com/jp/exchange/to-change-raml-version)