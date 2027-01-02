---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40d6d9f109bad5f2694a83e2e01f72d369a8776d00a2e012709c17d30c625077
title: Records Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-records-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-records-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d37b4e89a38f78f4b9f1fb1bf396158157566760b426db5db6c9283fb2ae523d
products:
  - Salesforce Platform
---

# Records Class

Access information about record motifs, which are small icons used to distinguish record types in the Salesforce UI.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Records Methods

These methods are for `Records`. All methods are static.

-   **[getMotif(communityId, idOrPrefix)](#getmotifcommunityid-idorprefix)**  


    Get a motif that contains the URLs for a set of small, medium, and large motif icons for a record. It can also contain a base color for the record.

-   **[getMotifBatch(communityId, idOrPrefixList)](#getmotifbatchcommunityid-idorprefixlist)**  


    Get a motif for a list of objects.


### `getMotif(communityId, idOrPrefix)`

Get a motif that contains the URLs for a set of small, medium, and large motif icons for a record. It can also contain a base color for the record.

#### API Version

28.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Motif getMotif(String communityId, String idOrPrefix)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _idOrPrefix_

    - : Type: String

      An ID or key prefix.

#### Return Value

Type: [`ConnectApi.​Motif`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-motif.md)

#### Usage

Each Salesforce record type has its own set of motif icons.

### `getMotifBatch(communityId, idOrPrefixList)`

Get a motif for a list of objects.

#### API Version

31.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.BatchResult[] getMotifBatch(String communityId, List<String> idOrPrefixList)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _idOrPrefixList_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      A list of object IDs or prefixes.

#### Return Value

Type: [`ConnectApi.BatchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-batch-result.md)[]

The `ConnectApi.BatchResult.getResult()` method returns a `ConnectApi.Motif` object and errors for motifs that didn’t load.

#### Example


```apex
String communityId = null;
List<String> prefixIds = new List<String> { '001', '01Z', '069' };

// Get info about the motifs of all records in the list.
ConnectApi.BatchResult[] batchResults = ConnectApi.Records.getMotifBatch(communityId, prefixIds);
    
for (ConnectApi.BatchResult batchResult : batchResults) {
    if (batchResult.isSuccess()) {
        // Operation was successful. 
        // Print the color of each motif.
        ConnectApi.Motif motif;
        if(batchResult.getResult() instanceof ConnectApi.Motif) {
            motif = (ConnectApi.Motif) batchResult.getResult();
        }
        System.debug('SUCCESS');
        System.debug(motif.color);
    }
    else {
        // Operation failed. Print errors.
        System.debug('FAILURE');
        System.debug(batchResult.getErrorMessage());
    }
}
```

