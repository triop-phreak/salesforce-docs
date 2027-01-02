---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29b1195df60ad190fe89e440401ee0e566e4aeda398afa2cb1ed055a1f3c0422
title: Mark Records as Recently Viewed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/do-me/dome-mark-records-as-recently-viewed.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/dome-mark-records-as-recently-viewed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a21d5748231deabda156cae6dc5897635d0da43affeffb62384591e736732cd
products:
  - Salesforce Platform
---

# Mark Records as Recently Viewed

To mark a record as recently viewed using REST API, use the Query resource with a `FOR VIEW` or `FOR REFERENCE` clause. Use SOQL to mark records as recently viewed to ensure that information such as the date and time the record was viewed is correctly set.

Use `FOR VIEW` to notify Salesforce when a record is viewed from a custom interface, such as a mobile application or from a custom page. Use `FOR REFERENCE` when a record is referenced from a custom interface. A record is referenced every time a related record is viewed. For more information, see “FOR VIEW” and “FOR REFERENCE” in the *SOQL and SOSL Reference*.

## Example usage for executing a query that marks one Account record as recently viewed

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/query/?q=SELECT+Name+FROM+Account+LIMIT+1+FOR+VIEW -H "Authorization: Bearer token"
```

## Example request body for executing a query

none required

## Example response body for executing a query

```nolang
{
    "done" : true,
    "totalSize" : 1,
    "records" : 
    [ 
        {  
            "attributes" : 
            {    
                "type" : "Account",    
                "url" : "/services/data/v68.0/sobjects/Account/001D000000IRFmaIAH"  
            },  
            "Name" : "Acme"
        }, 

    ]
}
```

**See Also**  


-   [Query](https://developer.salesforce.com/docs/platform/api-rest/resources/resources-query.md)

