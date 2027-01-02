---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: faba4fef1dbdbc2f01137a637b6647f96d405c2cb3062a2d960730b2c4834a97
title: Interest Tags (DELETE, GET, POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/interest-tagging/resources/interest-tagging/connect-resources-delete-get-create-tags.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-delete-get-create-tags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b4d349e89339b1f5e18bfcc46d824cda2813ed4afe01e81d147a0d640219352
products:
  - Industry Solutions
---

# Interest Tags (DELETE, GET, POST)

Create an Interest Tag. Delete Interest Tags by the tag IDs. Retrieve a list of Interest Tags by a category ID.

## Resource



```nolang
/connect/interest-tags/tags
```

## Example for DELETE



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect
/interest-tags/tags?tagId=0qOxx0000004C94EAE,0qOxx0000004C92EAE
```

{yourInstance} is the domain name of your Salesforce instance.

## Example for GET



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect
/interest-tags/tags?categoryId=0qRxx0000000001EAA
```

## Example for POST



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect
/interest-tags/tags
```

## Available Version

54.0

## Requires Chatter

No

## HTTP Methods

DELETE, GET, POST
