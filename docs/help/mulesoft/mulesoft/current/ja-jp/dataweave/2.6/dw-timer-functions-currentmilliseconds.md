---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2d03f045b3c52645be20520059fcc75fefcd2ca04bb989b64b2dcea008b1abac
title: currentMilliseconds
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.6/dw-timer-functions-currentmilliseconds.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.6/dw-timer-functions-currentmilliseconds
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a502550c13bc7e61a943373b7a106d75e13e89b71a049a89304cafac613dd1ec
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.6"
latest: false
---
# currentMilliseconds

## [](#currentmilliseconds1)currentMilliseconds(): Number

現在の時刻をミリ秒単位で返します。

### [](#例)例

次の例では、この関数が実行された時刻をミリ秒単位で表示します。

#### [](#ソース)ソース

```Dataweave
%dw 2.0
import * from dw::util::Timer
output application/json
---
{ "currentMilliseconds" : currentMilliseconds() }
```

#### [](#出力)出力

```XML
{ "currentMilliseconds": 1532923168900 }
```