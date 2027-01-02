---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fec2354c6b885d991c61352f48125a168907af49b2ec5d86b32a089c3cedf229
title: form
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/dataweave/latest/dw-multipart-functions-form.md
canonical_url: https://docs.mulesoft.com/dataweave/latest/dw-multipart-functions-form
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d4fb99eda0cbc9fb2222d75d1913f830ebc1979807aeecfd725c013d1bdee20f
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.13"
latest: true
---
---
product: DataWeave
version: 2.13
is-latest-version: true
---

# form

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## form(parts: Array<MultipartPart>): Multipart

Creates a `Multipart` data structure using a specified array of parts.

### Parameters

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>parts</code></p></td><td><div><div><p>An array of parts (<code>MultipartPart</code> data structures).</p></div></div></td></tr></tbody></table>

### Example

This example creates a `Multipart` data structure that contains three parts.

The first part uses the `Multipart::file()` function to import an external file named `orders.xml`.
The file is located in the internal `src/main/resources` folder of the Mule application. See the
[file](https://docs.mulesoft.com/dataweave/latest/dw-multipart-functions-file) function documentation for more details on this example.

The second part uses the `Multipart::field()` function version that accepts field names as input
parameters in the form of an object with key/value pairs, enabling you to pass the keys in any
order. This part also does not specify the optional `fileName` parameter. When specified, `fileName`
is part of the `Content-Distribution` element of the part. The `mime` field is also optional. When
included, the field sets the `Content-Type` element to the `mime` value. In this case the
`Content-Type` is set to `text/plain`.

The third part uses the more compact version of the `Multipart::field()` function which sets the
required and optional parameters, in the correct order, as input parameters. The first three
parameters `name`, `value`, and `mime` are required. The `fileName` parameters is optional, use it
only if the content is read from a file or is written to a file. In this version, the `mime`
parameter is output as the `Content-Type` element, and the `fileName` is output as the `filename`
parameter of the `Content-Distribution` element.

#### Source

```DataWeave
%dw 2.0
import dw::module::Multipart
output multipart/form-data
var myOrders = "./orders.xml"
var fileArgs = { name: "file", path: myOrders, mime: "application/xml", fileName: "myorders.xml"}
var fieldArgs = {name:"userName",value: "Annie Point", mime: "text/plain"}
---
Multipart::form([
  Multipart::file(fileArgs),
  Multipart::field(fieldArgs),
  Multipart::field("myJson", {"user": "Annie Point"}, "application/json", "userInfo.json")
])
```

#### Output

```json
------=_Part_146_143704079.1560394078604
Content-Type: application/xml
Content-Disposition: form-data; name="file"; filename="myorders.xml"
<?xml version='1.0' encoding='UTF-8'?>
<orders>
  <order>
    <item>
      <id>1001</id>
      <qty>1</qty>
      <price>$100</price>
    </item>
    <item>
      <id>2001</id>
      <qty>2</qty>
      <price>$50</price>
    </item>
  </order>
</orders>
------=_Part_146_143704079.1560394078604
Content-Type: text/plain
Content-Disposition: form-data; name="userName"
Annie Point
------=_Part_146_143704079.1560394078604
Content-Type: application/json
Content-Disposition: form-data; name="myJson"; filename="userInfo.json"
{
  "user": "Annie Point"
}
------=_Part_146_143704079.1560394078604--
```

### Example

This example constructs a data structure using DataWeave code that is compatible with the
`multipart/form-data` output format, demonstrating how you can manually construct a data structure
compatible with `multipart/form-data` output, without using the `form` function.

In the following structure, the part keys `part1` and `part2` are stripped out in the
`multipart/form-data` output.

#### Source

```DataWeave
%dw 2.0
import dw::module::Multipart
output multipart/form-data
var firstPart = "content for my first part"
var secondPart = "content for my second part"
---
{
  parts: {
    part1: Multipart::field({name:"myFirstPart",value: firstPart}),
    part2: Multipart::field("mySecondPart", secondPart)
  }
}
```

#### Output

```txt
------=_Part_320_1528378161.1542639222352
Content-Disposition: form-data; name="myFirstPart"

content for my first part
------=_Part_320_1528378161.1542639222352
Content-Disposition: form-data; name="mySecondPart"

content for my second part
------=_Part_320_1528378161.1542639222352--
```
