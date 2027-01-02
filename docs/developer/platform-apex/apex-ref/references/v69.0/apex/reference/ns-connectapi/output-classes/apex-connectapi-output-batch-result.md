---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c334ed9e93d905a01679193823bd37da17554fab58b2db580f36fdbf6b3ddad
title: ConnectApi.BatchResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-batch-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-batch-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe50e6c6293a9a3ba9f7d4f70a14184b5fd4076fc480ff54faf632fcb63a2144
products:
  - Salesforce Platform
---

# ConnectApi.BatchResult

The result of an operation returned by a batch method.

## Usage

Calls to batch methods return a list of `BatchResult` objects. Each element in the `BatchResult` list corresponds to the strings in the list parameter passed to the batch method. The first element in the `BatchResult` list matches the first string passed in the list parameter, the second element corresponds with the second string, and so on. If only one string is passed, the `BatchResult` list contains a single element.

## Example

The following example shows how to obtain and iterate through the returned `ConnectApi.BatchResult` objects. The code adds two group IDs to a list. One of group IDs is incorrect, which causes a failure when the code calls the batch method. After it calls the batch method, it iterates through the results to determine whether the operation was successful or not for each group ID in the list. The code writes the ID of every group that was processed successfully to the debug log. The code writes an error message for every failed group.

This example generates one successful operation and one failure.


```apex
List<String> myList = new List<String>();
// Add one correct group ID.
myList.add('0F9D00000000oOT'); 
// Add one incorrect group ID.
myList.add('0F9D00000000izf');

ConnectApi.BatchResult[] batchResults = ConnectApi.ChatterGroups.getGroupBatch(null, myList);

// Iterate through each returned result.
for (ConnectApi.BatchResult batchResult : batchResults) {
    if (batchResult.isSuccess()) {
        // Operation was successful. 
        // Print the group ID.
        ConnectApi.ChatterGroupSummary groupSummary;
        if(batchResult.getResult() instanceof ConnectApi.ChatterGroupSummary) {
           groupSummary = (ConnectApi.ChatterGroupSummary) batchResult.getResult();
        }
        System.debug('SUCCESS');
        System.debug(groupSummary.id);
    }
    else {
        // Operation failed. Print errors.
        System.debug('FAILURE');
        System.debug(batchResult.getErrorMessage());
    }
}
```

-   **[BatchResult Methods](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-batch-result-methods.md)**  


    These are instance methods for `BatchResult`.


**See Also**  


-   [getCommentBatch(communityId, commentIds)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getcommentbatchcommunityid-commentids)
-   [getFeedElementBatch(communityId, feedElementIds)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#getfeedelementbatchcommunityid-feedelementids)
-   [updateFeedElementReadByCapabilityBatch(communityId, feedElementIds, readBy)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#updatefeedelementreadbycapabilitybatchcommunityid-feedelementids-readby)
-   [postFeedElementBatch(communityId, feedElements)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#postfeedelementbatchcommunityid-feedelements)
-   [updateFeedElementReadByCapabilityBatch(communityId, feedElementIds, isReadByMe)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfeeds-static-methods.md#updatefeedelementreadbycapabilitybatchcommunityid-feedelementids-isreadbyme)
-   [getMembershipBatch(communityId, membershipIds)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chattergroups-static-methods.md#getmembershipbatchcommunityid-membershipids)
-   [getGroupBatch(communityId, groupIds)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chattergroups-static-methods.md#getgroupbatchcommunityid-groupids)
-   [getUserBatch(communityId, userIds)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterusers-static-methods.md#getuserbatchcommunityid-userids)
-   [addItemsToCart(webstoreId, effectiveAccountId, activeCartOrId, cartItems, currencyIsoCode)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercecart-static-methods.md#additemstocartwebstoreid-effectiveaccountid-activecartorid-cartitems-currencyisocode)
-   [addItemsToCart(webstoreId, effectiveAccountId, activeCartOrId, cartItems)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercecart-static-methods.md#additemstocartwebstoreid-effectiveaccountid-activecartorid-cartitems)
-   [getAudienceBatch(communityId, audienceIds)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-personalization-static-methods.md#getaudiencebatchcommunityid-audienceids)
-   [getTargetBatch(communityId, targetIds)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-personalization-static-methods.md#gettargetbatchcommunityid-targetids)
-   [getMotifBatch(communityId, idOrPrefixList)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-records-static-methods.md#getmotifbatchcommunityid-idorprefixlist)

