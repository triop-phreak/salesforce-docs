---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5ff856194ea527b4ef81ab0d119c8033f4818371f5638daf04a94218323c3d67
title: Close Web Session
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-web-automation-close-web-session.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-web-automation-close-web-session
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1d113ac2a8a01a6a9beea6998ad94628190b5df209aa9031cb24766e3a92da3e
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Close Web Session

_Close Web Session_​ アクションステップでは、Web セッションをクローズできます。

そのためには、このアクションステップを既存の Web セッション ID にマップし、クローズする Web セッションの一意の ID を有効にします。

_Close Web Session_​ アクションステップは、Web セッションの外側にしか配置できません。

## [](#プロパティ)プロパティ

**Force error state if session could not be closed (セッションを閉じられなかった場合にエラー状態を強制)**​ このオプションをアクティブ化すると、Web セッションをオープンできなかった場合やすでにクローズされている場合にエラー状態が強制されます。このオプションを設定しなかった場合 (デフォルト)、エラーは単純に無視されます。

## [](#インバウンド変数)インバウンド変数

**Web Session ID (Web セッション ID)**​ Web セッション ID により、クローズする Web セッションが識別されます。

**Force error state if session could not be closed (セッションを閉じられなかった場合にエラー状態を強制)**​ このオプションをアクティブ化すると、Web セッションをオープンできなかった場合やすでにクローズされている場合にエラー状態が強制されます。このオプションを設定しなかった場合 (デフォルト)、エラーは単純に無視されます。

## [](#アウトバウンド変数)アウトバウンド変数

**Web Session closed (Web セッションのクローズ)**​ Web セッションがクローズされたかどうかを示します。