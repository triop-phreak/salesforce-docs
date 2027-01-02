---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf8ef1f4bdac8506b62ec7e1fd5b56101de74f8382db8d84338ac9a99b845560
title: Upsert an Account and Create a Contact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/do-me/dome-composite-upsert-example.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/dome-composite-upsert-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7b1c81c429c5e43eb057e14fe2ad0841a0bf363488328c2480bb7bfbb84a0c5
products:
  - Salesforce Platform
---

# Upsert an Account and Create a Contact

The following example uses the Composite resource to upsert an account and create a contact that is linked to the account. All these requests are executed in a single call. The composite.json file contains the composite request and subrequest data.

## Upsert an account and create a contact

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/composite/ -H "Authorization: Bearer token -H "Content-Type: application/json" -d "@composite.json"
```

## Request body composite.json file

```nolang
{
    "allOrNone" : true,
    "compositeRequest": [{
        "method": "PATCH",
        "url": "/services/data/v68.0/sobjects/Account/ExternalAcctId__c/ID12345",
        "referenceId": "NewAccount",
        "body": {
            "Name": "Acme"
        }
    },{
        "method" : "POST",
        "url" : "/services/data/v68.0/sobjects/Contact",
        "referenceId" : "newContact",
        "body" : {
            "LastName" : "Harrison",
            "AccountId" : "@{NewAccount.id}"
        }
    }]
}
```

## Response body after successfully executing the composite request

```nolang
{
    "compositeResponse" : [{
        "body" : {
            "id" : "0016g00000Wqu1EAAR",
            "success" : true,
            "errors" : [ ],
            "created" : true
        },
        "httpHeaders" : {
            "Location" : "/services/data/v68.0/sobjects/Account/0016g00000Wqu1EAAR"
        },
        "httpStatusCode" : 201,
        "referenceId" : "NewAccount"
    },{
        "body" : {
            "id" : "0036g00000WKnfLAAT",
            "success" : true,
            "errors" : [ ]
        },
        "httpHeaders" : {
            "Location" : "/services/data/v68.0/sobjects/Contact/0036g00000WKnfLAAT"
        },
        "httpStatusCode" : 201,
        "referenceId" : "newContact"
    }]
}
```

**See Also**  


-   [sObject Rows by External ID](https://developer.salesforce.com/docs/platform/api-rest/resources/resources-sobject-upsert.md)

