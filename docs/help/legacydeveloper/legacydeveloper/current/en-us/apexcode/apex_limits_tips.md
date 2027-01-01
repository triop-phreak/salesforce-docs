---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 2c124243cb59f7b0e117036c8c3e20f226aee99b0487bbb89939447087cba559
title: Running Apex within Governor Execution Limits
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/apex_limits_tips.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_limits_tips.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c8cf464ca40131aac37ad5a1ac98141d027d644f7126e0ed24d521ce814ec61
description: When you develop software in a multitenant cloud environment such as the Lightning platform, you don’t have to scale your code, because the Lightning platform does it for you. Because resources are shared in a multitenant platform, the Apex runtime engine enforces some limits to ensure that no one transaction monopolizes shared resources.
---
# Running Apex within Governor Execution Limits

When you develop software in a multitenant cloud environment such as the Lightning platform, you don’t have to scale your code, because the Lightning platform does it for you. Because resources are shared in a multitenant platform, the Apex runtime engine enforces some limits to ensure that no one transaction monopolizes shared resources.

Your Apex code must execute within these predefined execution limits. If a governor limit is exceeded, a run-time exception that can’t be handled is thrown. By following best practices in your code, you can avoid hitting these limits. Imagine you had to wash 100 T-shirts. Would you wash them one by one—one per load of laundry, or would you group them in batches for just a few loads? The benefit of coding in the cloud is that you learn how to write more efficient code and waste fewer resources.

The governor execution limits are per transaction. For example, one transaction can issue up to 100 SOQL queries and up to 150 DML statements. There are some other limits that aren’t transaction bound, such as the number of batch jobs that can be queued or active at one time.

The following are some best practices for writing code that doesn’t exceed certain governor limits.

## Bulkifying DML Calls

Making DML calls on lists of sObjects instead of each individual sObject makes it less likely to reach the DML statements limit. The following is an example that doesn’t bulkify DML operations, and the next example shows the recommended way of calling DML statements.

**Example:** DML calls on single sObjects

The for loop iterates over line items contained in the liList List variable. For each line item, it sets a new value for the Description\_\_c field and then updates the line item. If the list contains more than 150 items, the 151st update call returns a run-time exception for exceeding the DML statement limit of 150. How do we fix this? Check the second example for a simple solution.

for(Line\_Item\_\_c li : liList) {
    if (li.Units\_Sold\_\_c > 10) {
        li.Description\_\_c = 'New description';
    }
    // Not a good practice since governor limits might be hit.
    update as user li;
}

**Recommended Alternative:** DML calls on sObject lists

This enhanced version of the DML call performs the update on an entire list that contains the updated line items. It starts by creating a new list and then, inside the loop, adds every update line item to the new list. It then performs a bulk update on the new list.

List<Line\_Item\_\_c> updatedList = new List<Line\_Item\_\_c>();

for(Line\_Item\_\_c li : liList) {
    if (li.Units\_Sold\_\_c > 10) {
        li.Description\_\_c = 'New description';
        updatedList.add(li);
    }
}

// Once DML call for the entire list of line items
update as user updatedList;

## More Efficient SOQL Queries

Placing SOQL queries inside for loop blocks isn’t a good practice because the SOQL query executes once for each iteration and may surpass the 100 SOQL queries limit per transaction. The following is an example that runs a SOQL query for every item in Trigger.new, which isn’t efficient. An alternative example is given with a modified query that retrieves child items using only one SOQL query.

**Example:** Inefficient querying of child items

The for loop in this example iterates over all invoice statements that are in Trigger.new. The SOQL query performed inside the loop retrieves the child line items of each invoice statement. If more than 100 invoice statements were inserted or updated, and thus contained in Trigger.new, this results in a run-time exception because of reaching the SOQL limit. The second example solves this problem by creating another SOQL query that can be called only once.

trigger LimitExample on Invoice\_Statement\_\_c (before insert, before update) {
    for(Invoice\_Statement\_\_c inv : Trigger.new) {
        // This SOQL query executes once for each item in Trigger.new.
        // It gets the line items for each invoice statement.
        List<Line\_Item\_\_c> liList = \[SELECT Id,Units\_Sold\_\_c,Merchandise\_\_c 
                                     FROM Line\_Item\_\_c 
                                     WHERE Invoice\_Statement\_\_c = :inv.Id WITH USER\_MODE\];
        for(Line\_Item\_\_c li : liList) {
            // Do something
        }
    }
}

**Recommended Alternative:** Querying of child items with one SOQL query

This example bypasses the problem of having the SOQL query called for each item. It has a modified SOQL query that retrieves all invoice statements that are part of Trigger.new and also gets their line items through the nested query. In this way, only one SOQL query is performed and we’re still within our limits.

trigger EnhancedLimitExample on Invoice\_Statement\_\_c (before insert, before update) {
    // Perform SOQL query outside of the for loop.
    // This SOQL query runs once for all items in Trigger.new.
    List<Invoice\_Statement\_\_c> invoicesWithLineItems = 
        \[SELECT Id,Description\_\_c,(SELECT Id,Units\_Sold\_\_c,Merchandise\_\_c from Line\_Items\_\_r)
         FROM Invoice\_Statement\_\_c WHERE Id IN :Trigger.newMap.KeySet() WITH USER\_MODE\];
    
    for(Invoice\_Statement\_\_c inv : invoicesWithLineItems) {
        for(Line\_Item\_\_c li : inv.Line\_Items\_\_r) {
            // Do something
        }
    }
}

## SOQL For Loops

Use SOQL for loops to operate on records in batches of 200. This helps avoid the heap size limit of 6 MB. Note that this limit is for code running synchronously and it is higher for asynchronous code execution.

**Example:** Query without a for loop

The following is an example of a SOQL query that retrieves all merchandise items and stores them in a List variable. If the returned merchandise items are large in size and a large number of them was returned, the heap size limit might be hit.

List<Merchandise\_\_c> ml = \[SELECT Id,Name FROM Merchandise\_\_c WITH USER\_MODE\];

**Recommended Alternative:** Query within a for loop

To prevent this from happening, this second version uses a SOQL for loop, which iterates over the returned results in batches of 200 records. This reduces the size of the ml list variable which now holds 200 items instead of all items in the query results, and gets recreated for every batch.

for (List<Merchandise\_\_c> ml : \[SELECT Id,Name FROM Merchandise\_\_c WITH USER\_MODE\]){
    // Do something.
}