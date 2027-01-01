---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 992494864d03d98e958bc829e696f4ce7adb823c829621d0267c2a5d9c2d54f7
title: "Interface: Org"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforce-functions/functions/guide/nodesdk/interfaces/org.md
canonical_url: https://developer.salesforce.com/docs/platform/functions/guide/org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95ad4253e9ee2ab474c5f07d9710e17be457e46de8a28fb6029762601f2325f3
products:
  - Salesforce Platform
---
[sf-fx-runtime-nodejs](https://developer.salesforce.com/docs/platform/functions/NODE_README.md) / [Exports](https://developer.salesforce.com/docs/platform/functions/modules.md) / Org

# Interface: Org

Holds information about the invoking Salesforce organization and user.

## Properties

### apiVersion

The API version the Salesforce organization is currently using.

• `Readonly` **apiVersion**: _string_


---

### baseUrl

The base URL of the Salesforce organization.

• `Readonly` **baseUrl**: _string_


---

### dataApi

An initialized data API client instance.

• `Readonly` **dataApi**: [_DataApi_](https://developer.salesforce.com/docs/platform/functions/guide/dataapi.md)


---

### domainUrl

The domain URL of the Salesforce organization.

• `Readonly` **domainUrl**: _string_


---

### id

The Salesforce organization ID.

• `Readonly` **id**: _string_


---

### user

The currently logged in user

• `Readonly` **user**: [_User_](https://developer.salesforce.com/docs/platform/functions/guide/user.md)

