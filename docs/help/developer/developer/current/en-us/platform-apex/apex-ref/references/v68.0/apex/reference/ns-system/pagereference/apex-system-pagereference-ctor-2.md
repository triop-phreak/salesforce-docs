---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cf59157c6fbd24bd96ffb942f7b9ec59f7b287dbb6d4f1785dd629a3837dcf4
title: PageReference(partialURL)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/pagereference/apex-system-pagereference-ctor-2.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-system-pagereference-ctor-2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a8c81796cf0321a779119ac3b271af1811a4b660b92896319df26c587840784
products:
  - Salesforce Platform
---

# PageReference(partialURL)

Creates a new instance of the `PageReference` class using the specified URL.

## Signature

`public PageReference(String partialURL)`



## Parameters

-   **_partialURL_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md) The partial URL of a page hosted on the Lightning Platform or a full external URL. The following are some examples of the _partialURL_ parameter values:

    -   `/apex/HelloWorld`: refers to the Visualforce page located at `http://MyDomainName-PackageName.vf.force.com/apex/HelloWorld`, where *MyDomainName* and *PackageName* are placeholder values.
    -   `/recordID`: refers to the detail page of a specified record, where *recordId* is a placeholder value.
    -   `http://www.google.com`: refers to an external URL.

