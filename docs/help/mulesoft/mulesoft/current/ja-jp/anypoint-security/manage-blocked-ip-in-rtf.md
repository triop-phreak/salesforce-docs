---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7bdab1343cd9eab1e1195a4d6c2f347956b04b935fc2541188b49aa60b486ccf
title: Runtime Fabric でのブロックされている IP アドレスの管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-security/manage-blocked-ip-in-rtf.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-security/manage-blocked-ip-in-rtf
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 155e355e9854e75a6369caa0ae28fc301fdeb6f49aaea4803a36bf8ff7f6391c
description: MuleSoft Documentation Site
products:
  - セキュリティ
latest: true
---
# Runtime Fabric でのブロックされている IP アドレスの管理

Anypoint Security が有効になっている Runtime Fabric では、IP アドレスのブロックを解除したり、ブロックされている IP アドレスのリスト (Runtime Fabric ログで参照できる) を生成したりできます。

## [](#前提条件)前提条件

Runtime Fabric でのブロックされている IP アドレスを管理するには、次の要件を満たしている必要があります。

- Runtime Fabric が実行されている
- [DoS ポリシーが設定](https://docs.mulesoft.com/jp/anypoint-security/dos-policy)​されていて、Runtime Fabric にデプロイされている

## [](#ブロックされている-ip-アドレスを管理する)ブロックされている IP アドレスを管理する

1. Anypoint Platform で、​**\[Management Center\] > \[Runtime Manager\]**​ に移動します。
2. 左側のナビゲーションメニューで ​**\[Runtime Fabric\]**​ をクリックします。
3. ブロックされている IP アドレスを管理する Runtime Fabric を選択します。
4. **\[Inbound Traffic (インバウンドトラフィック)\]**​ タブを選択します。
5. **\[Security Policies (セキュリティポリシー)\]**​ セクションで、​**\[Manage blocked IPs (ブロックされている IP を管理)\]**​ をクリックします。
6. **\[Manage blocked IPs (ブロックされている IP を管理)\]**​ ダイアログボックスで、ブロックされている IP アドレスのリストをログファイルにダウンロードしたり、IP アドレスのブロックを解除したりできます。

## [](#ip-アドレスのブロックを解除する)IP アドレスのブロックを解除する

1. **\[Manage blocked IPs (ブロックされている IP を管理)\]**​ ダイアログで、IP アドレスまたは IP アドレスの範囲のブロックを解除するには、​**\[Unblock an IP Address (IP アドレスのブロックを解除)\]**​ 項目に IP アドレスと CIDR を入力します。  
    たとえば、1 つの IP アドレスのブロックを解除するには、​`192.0.2.0/32`​ と入力します。  
    IP アドレスの範囲のブロックを解除するには、​`192.0.2.0/24`​ と入力します。
2. **\[Done (完了)\]**​ をクリックします。  
    IP アドレスのブロックが正常に解除されると、​`Unblocked`​ メッセージが表示されます。

## [](#ブロックされている-ip-アドレスを記録する)ブロックされている IP アドレスを記録する

1. ブロックされている IP アドレスのリストを生成するには、​**\[Log blocked IPs (ブロックされている IP を記録)\]**​ をクリックします。  
    ブロックされている IP アドレスが正常に記録されると、​`Logged`​ メッセージが表示されます。
2. ログを表示するには、​[「ログの表示および設定」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/runtime-fabric-logs)​の手順に従ってログ転送を設定します。  
    ログは次のようになります。

```json
{
	"body": [{
		"action": "BlockForever",
		"ip": "172.31.104.239",
		"category": "RoutingError"
	}, {
		"action": "BlockForever",
		"ip": "172.31.104.240",
		"category": "RoutingError"
	}, {
		"action": "BlockForever",
		"ip": "172.31.106.88",
		"category": "RoutingError"
	}, {
		"action": "BlockForever",
		"ip": "172.31.106.89",
		"category": "RoutingError"
	}, {
		"action": "BlockForever",
		"ip": "172.31.106.90",
		"category": "RoutingError"
	}, {
		"action": "BlockForever",
		"ip": "172.31.106.91",
		"category": "RoutingError"
	}, {
		"action": "BlockForever",
		"ip": "172.31.106.92",
		"category": "RoutingError"
	}, {
		"action": "BlockForever",
		"ip": "172.31.106.107",
		"category": "RoutingError"
	}],
	"hdr": {
		"logType": "EdgeJSON",
		"name": "doSActionsView",
		"time:": "2019-03-29 18:38:48"
	}
}
```

## [](#関連情報)関連情報

- [1.5@gateway::policies-included-ip-allowlist.adoc](#1.5@gateway::policies-included-ip-allowlist.adoc)
- [HTTP 制限ポリシー](https://docs.mulesoft.com/jp/anypoint-security/cap-policy)
- [サービス拒否ポリシー](https://docs.mulesoft.com/jp/anypoint-security/dos-policy)
- [Runtime Fabric でのログの表示と設定](https://docs.mulesoft.com/jp/runtime-fabric/1.13/runtime-fabric-logs)