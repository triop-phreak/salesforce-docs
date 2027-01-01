---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da1822f530290518572ae449eaea450ee8c01e8f660121e349ba9fe8bbe7edc2
title: ApexGuru Antipatterns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/apexguru_antipatterns.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipatterns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec175512fa73d0297db52e57cfe9649a85b7000097fa070d6fd93a8d1e3a3298
description: The antipatterns highlighted in ApexGuru help you detect avoidable inefficiencies in your Apex code. Where practical, we also share recommendations for revising your approach to improve the efficiency of your code.
products:
  - Cross Cloud
release: "264"
---
# ApexGuru Antipatterns

The antipatterns highlighted in ApexGuru help you detect avoidable inefficiencies in your Apex code. Where practical, we also share recommendations for revising your approach to improve the efficiency of your code.

- **[ApexGuru Antipattern: Aggregating Records in Apex](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_aggregating_in_apex.htm&release=264.0.0&type=5)**  
    SOQL queries that manually compute aggregate functions in Apex are inefficient and lead to performance issues. This approach wastes CPU resources and results in bloated, less readable code that's harder to maintain. Instead, use SOQL’s built-in aggregate functions like SUM(), AVG(), COUNT(), and COUNT\_DISTINCT() to perform the work at the database level.
- **[ApexGuru Antipattern: Busy Loop Delay](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_busy_loop_delay.htm&release=264.0.0&type=5)**  
    Busy loops that introduce a delay aren’t efficient and lead to performance issues. They waste CPU resources due to continuous loop execution. Governor limit breaches cause transaction failures. For delayed execution, use Salesforce alternatives like scheduling systems in Apex. If the delay is due to an async job, use System.enqueueJob with a delay parameter.
- **[ApexGuru Antipattern: Copying List or Set Elements Using a For Loop](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_copying_elements_with_for_loop.htm&release=264.0.0&type=5)**  
    Using a For loop to copy parts of a list or set takes more CPU time and can cause governor limit breaches, especially with large datasets. Instead, Apex provides the addAll() method to copy elements efficiently in a single operation, improving both performance and code clarity.
- **[ApexGuru Antipattern: DML in a Loop](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_dml_in_loop.htm&release=264.0.0&type=5)**  
    Executing DML operations (insert, update, and delete) inside loops causes excessive resource consumption and can hit governor limits. Instead, batch DML operations by storing records in a list and performing the DML operation one time outside of the loop.
- **[ApexGuru Antipattern: Expensive Debug Statements](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_expensive_debug_statements.htm&release=264.0.0&type=5)**  
    Overusing System.debug() slows down execution, especially in production environments. Writing large amounts of data to logs increases the execution time and affects performance. Plus, the logs fill, making it harder to identify important issues.
- **[ApexGuru Antipattern: Expensive Methods](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_expensive_methods.htm&release=264.0.0&type=5)**  
    Hot methods that consume over 5% of CPU time can cause performance bottlenecks, breach governor limits, and decrease system performance. Expensive methods consume more than 2% but less than 5% of CPU time. Critically expensive methods consume more than 5% of CPU time. To reduce CPU consumption, refactor expensive methods.
- **[ApexGuru Antipattern: Expensive String Comparison](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_expensive_string_comparison.htm&release=264.0.0&type=5)**  
    The == operator for string comparison invokes java.text.Collator.compare(), which is slower than using String.equals() or String.equalsIgnoreCase(). Longer strings and larger loops increase overhead.
- **[ApexGuru Antipattern: Limits.getHeapsize() Methods](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_limits_getheapsize_methods.htm&release=264.0.0&type=5)**  
    The Limits.getHeapSize() method monitors memory consumption during execution. This operation increases resource consumption, especially when used in production environments. When used in debug statements or logs, this method is evaluated even if the logs aren’t printed in production and this causes more performance degradation.
- **[ApexGuru Antipattern: Redundant SOQL](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_redundant_soql.htm&release=264.0.0&type=5)**  
    Executing multiple SOQL queries on the same sObject with identical or nearly identical filter conditions creates inefficiencies. This practice wastes governor limits and increases transaction time because it requires more database round-trips. Processing separate query responses wastes CPU time and heap space.
- **[ApexGuru Antipattern: Schema.getGlobalDescribe() Called Multiple Times Within a Class](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_schema_getglobaldescribe_called_multiple_times.htm&release=264.0.0&type=5)**  
    Multiple calls to Schema.getGlobalDescribe() in a class cause performance issues and are computationally expensive. Calling this method multiple times within the same method results in redundant schema retrieval. Increased CPU usage can cause you to go over your governor limits.
- **[ApexGuru Antipattern: Schema.getGlobalDescribe() In a Loop](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_schema_getglobaldescribe_in_loop.htm&release=264.0.0&type=5)**  
    The Schema.getGlobalDescribe() method collects schema information on all SObjects, which is computationally expensive. Using Schema.getGlobalDescribe() inside a loop can lead to performance issues, including breaking governor limits.
- **[ApexGuru Antipattern: Schema.getGlobalDescribe() Not Efficient](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_schema_getglobaldescribe_not_efficient.htm&release=264.0.0&type=5)**  
    Using Schema.getGlobalDescribe() to retrieve metadata for a single known SObject isn’t efficient. This method causes unnecessary overhead, decreases performance, and increases the latency of the associated entry point.
- **[ApexGuru Antipattern: SObject Map in a For Loop](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_sobject_map_in_for_loop.htm&release=264.0.0&type=5)**  
    Building Map<Id, sObject> in a For loop inserts one record at a time. This query fetches all Custom Object\_\_c records without filtering, which causes extra CPU usage. Filtering later in Apex boosts memory use, risks overflow, and slows performance. Instead, use Apex's map constructor or putAll().
- **[ApexGuru Antipattern: SOQL in a Loop](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_soql_in_loop.htm&release=264.0.0&type=5)**  
    Executing SOQL queries inside loops can quickly exhaust the governor limits and decrease system performance. Salesforce enforces a limit on the number of queries per transaction. Instead, batch SOQL queries outside of loops.
- **[ApexGuru Antipattern: SOQL in a Loop (One Hop)](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_soql_in_loop_one_hop.htm&release=264.0.0&type=5)**  
    The SOQL query is placed in a method in one class and the loop that invokes this method is in a different class. This structure leads to excessive SOQL queries, potentially hitting governor limits. Repeated query execution across class boundaries causes performance bottlenecks. Refactor the code to batch SOQL queries outside the loop, even if they’re spread across multiple classes.
- **[ApexGuru Antipattern: SOQL with Apex Filter](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_soql_with_apex_filter.htm&release=264.0.0&type=5)**  
    Executing SOQL queries without a WHERE clause or LIMIT statement and filtering them in Apex retrieves unnecessary data. This process increases memory and CPU usage and can lead to overall system performance and governor limit issues.
- **[ApexGuru Antipattern: SOQL with Negative Expressions](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_soql_with_negative_expressions.htm&release=264.0.0&type=5)**  
    SOQL queries that use negative expressions such as NOT IN or != don't index effectively, leading to full-table scans. Less-efficient database operations increase query time and CPU usage. Avoid negative expressions. Use positive expressions wherever possible.
- **[ApexGuru Antipattern: SOQL with Unused Fields](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_soql_with_unused_fields.htm&release=264.0.0&type=5)**  
    Retrieving unused fields in SOQL queries increases overhead, resource consumption, and query execution time. It also increases heap size and causes governor limits to be exceeded, especially with large datasets or complex objects. Only include fields directly required by your logic. Regularly review and improve SOQL queries to remove unused fields.
- **[ApexGuru Antipattern: SOQL with Wildcard Filter](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_soql_with_wildcard_filter.htm&release=264.0.0&type=5)**  
    Using a wildcard such as LIKE '%term in SOQL queries prevents the use of indexes and causes full-table scans. Full-table scans increase query execution time and CPU usage. Use indexed fields for filtering and optimized search strategies.
- **[ApexGuru Antipattern: SOQL Without a WHERE Clause or LIMIT Statement](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_soql_without_where_clause_or_limit_statement.htm&release=264.0.0&type=5)**  
    Executing SOQL queries without a WHERE clause or LIMIT statement can retrieve too many records, leading to governor-limit breaches for the number of rows returned. To restrict the amount of data returned, include a WHERE clause or LIMIT statement in SOQL queries.
- **[ApexGuru Antipattern: SOQL Without Platform Cache](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_soql_without_platform_cache.htm&release=264.0.0&type=5)**  
    Running the same SOQL query repeatedly during a transaction or across requests can slow down performance and put an unnecessary load on the database. Instead, use Platform Cache to eliminate the need for custom settings or persistent storage.
- **[ApexGuru Antipattern: Sorting in Apex](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_sorting_in_apex.htm&release=264.0.0&type=5)**  
    Sorting records in Apex code uses more central processing unit (CPU) time and can exceed governor limits. This is especially true for large datasets. Using Apex to sort can also lead to heap-size overflows and degraded query performance.
- **[ApexGuru Antipattern: Unused Methods](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_antipattern_unused_classes_and_methods.htm&release=264.0.0&type=5)**  
    Unused Apex methods contribute to code bloat and increase the cognitive load for developers. These pieces of code make it harder to maintain the system and can also increase the size of the deployment package, making it more difficult to stay within the Salesforce Apex code size limits. Identify and remove unused methods to improve code clarity and performance.