---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 85ce9b347c78dcb675e97c3e24cc84968800ae780daf0bc08fbba4693a92082d
title: Map Network Drive
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-system-map-network-drive.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-system-map-network-drive
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cdcb796a6e7de7789e431a198e6ab953adc52bfb4db672b407d1c43f89d6b959
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Map Network Drive

この​_アクションステップ_​では、ネットワークの場所とドライブ文字のマップとマップ解除ができます。

## [](#プロパティ)プロパティ

**Drive (ドライブ)**​ ネットワークの場所のマップ先であるドライブ文字。または、​_\[Unmap Drive (ドライブをマップ解除)\]_​ を選択した場合は、マップ解除するドライブ文字。

**Login required (ログインが必要)**​ ネットワークの場所がパスワード保護されている場合、これをアクティブ化します。

**Network Path (ネットワークパス)**​ マップするネットワークの場所のパス。

**Password (パスワード)**​ ネットワークの場所へのアクセスに必要なパスワード。​_\[Login required (ログインが必要)\]_​ が選択されている場合のみ、適用されます。

**\[Unmap drive (ドライブをマップ解除)\]**​ ドライブをマップするのではなくマップ解除する場合、これを選択します。

**\[Username (ユーザー名)\]**​ ネットワークの場所へのアクセスに必要なユーザー名。​_\[Login required (ログインが必要)\]_​ がアクティブ化されている場合のみ、適用されます。

**Warning if already mapped (すでにマップされている場合に警告)**​ 通常、すでにマップされているドライブをマップしようとすると、エラーがスローされます。代わりに警告のみとする場合はこれをアクティブ化します。

## [](#インバウンド変数)インバウンド変数

**Network Path (ネットワークパス)**​ マップするネットワークの場所のパス。

## [](#アウトバウンド変数)アウトバウンド変数

_Map Network Drive_​ アクションステップにアウトバウンド変数はありません。