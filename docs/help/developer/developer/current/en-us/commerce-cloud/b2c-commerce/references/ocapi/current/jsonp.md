---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8789651577935e4bb87e8686e4982a19eaa46ac0d9417c15135556b4139cb41
title: OCAPI JSONP
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/jsonp.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/jsonp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a5b1f4a44c702889ceca9987aa41e5700b74fefb39e9bbb93050cde76b8649c
products:
  - B2C Commerce
---
# OCAPI JSONP

JSONP (JSON with padding) allows a browser page to request data from a server in a different domain. Normally, a Web API request returns a plain JSON document, which requires the client to parse the JSON document. There are some Browser JavaScript cases where it’s much more efficient to respond with JavaScript code instead of with a JSON document. The response is directly evaluated by the JavaScript interpreter and isn’t parsed by a JSONParser. The response, in these cases, is merely a JSON document with a JavaScript function call wrapped around it.

The Open Commerce API offers the URL request parameter `callback`. The value of this parameter is the name of the JavaScript function that is wrapped around the JSON document.

```txt

REQUEST:
GET /dw/shop/v24_5/products/99225?client_id=[your_own_client_id]&pretty_print=true&callback=parseResponse HTTP/1.1
Host: example.com

RESPONSE:
HTTP/1.1 200 OK
Content-Length: 351
Content-Type: text/javascript;charset=UTF-8
X-Content-Type-Options: nosniff

/**/parseResponse({
  "_v" : "24.5",
  "brand" : "Apparelstore",
  "id" : "99225",
  "name" : "Boot Sauce™ Brown Cream"
})

```
