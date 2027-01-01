---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: fa92f53936712898132be422a7ec64ee6897b536b93bc823cdd48020bea21379
title: Improve Performance by Avoiding Null Values
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/langCon_apex_SOQL_filtering_nulls.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_SOQL_filtering_nulls.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 080fa445afd797c2c4d8ffb727ce5fc82e275f17ef900c9e1b1513889c77e098
---
# Improve Performance by Avoiding Null Values

In your SOQL and SOSL queries, explicitly filtering out null values in the WHERE clause allows Salesforce to improve query performance. In the following example, any records where the Thread\_\_c value is null are eliminated from the search.

global with sharing class TagWS {

/\* getThreadTags
\*
\* a quick method to pull tags not in the existing list
\*
\*/
   webservice static List<String\> 
   getThreadTags(String threadId, List<String\> tags) {

      System.debug(LoggingLevel.Debug,tags);

      List<String\> retVals = new List<String\>();
      Set<String\> tagSet = new Set<String\>();
      Set<String\> origTagSet = new Set<String\>();
      origTagSet.addAll(tags);

// Note WHERE clause optimizes search where Thread\_\_c is not null

      for(CSO\_CaseThread\_Tag\_\_c t : 
         \[SELECT Name FROM CSO\_CaseThread\_Tag\_\_c 
         WHERE Thread\_\_c = :threadId AND
         Thread\_\_c != null 
         WITH USER\_MODE\]) 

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

- [← Previous](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_SOQL_single_row.htm "Using SOQL Queries That Return One Record")
- [Next →](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_SOQL_polymorphic_relationships.htm "Working with Polymorphic Relationships in SOQL Queries")