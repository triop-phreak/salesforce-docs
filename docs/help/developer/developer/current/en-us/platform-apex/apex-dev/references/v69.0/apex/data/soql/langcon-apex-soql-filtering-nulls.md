---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fb7f7fb985c4771dde98e5b832fb882fe6fb3159c23e4932105191cdd7bf15a
title: Improve Performance by Avoiding Null Values
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/data/soql/langcon-apex-soql-filtering-nulls.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-soql-filtering-nulls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c21059407763ca465d8ac36c3ea660d51b9704e3d4994a688e61f1aa11294217
products:
  - Salesforce Platform
---

# Improve Performance by Avoiding Null Values

In your SOQL and SOSL queries, explicitly filtering out null values in the WHERE clause allows Salesforce to improve query performance. In the following example, any records where the `Thread__c` value is null are eliminated from the search.



```apex
global with sharing class TagWS {

/* getThreadTags
*
* a quick method to pull tags not in the existing list
*
*/
   webservice static List<String>
   getThreadTags(String threadId, List<String> tags) {

      System.debug(LoggingLevel.Debug,tags);

      List<String> retVals = new List<String>();
      Set<String> tagSet = new Set<String>();
      Set<String> origTagSet = new Set<String>();
      origTagSet.addAll(tags);

// Note WHERE clause optimizes search where Thread__c is not null

      for(CSO_CaseThread_Tag__c t :
         [SELECT Name FROM CSO_CaseThread_Tag__c
         WHERE Thread__c = :threadId AND
         Thread__c != null
         WITH USER_MODE])

      {
         tagSet.add(t.Name);
      }
      for(String x : origTagSet) {
   // return a minus version of it so the UI knows to clear it
         if(!tagSet.contains(x)) retVals.add('-' + x);
      }
      for(String x : tagSet) {
   // return a plus version so the UI knows it's new
         if(!origTagSet.contains(x)) retvals.add('+' + x);
      }

      return retVals;
   }
}
```
