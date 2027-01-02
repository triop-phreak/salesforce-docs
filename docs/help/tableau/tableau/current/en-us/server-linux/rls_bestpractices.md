---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ff701c7ce915259a2a22eacaed5773ee923dc771d6c6662197c5208bdda51eb
title: RLS Best Practices for Data Sources and Workbooks
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/rls_bestpractices.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/rls_bestpractices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0936562ce4d9c100893fbd0f0e1caf093f89a6190f8408cdd12bc507dc8d9980
description: Understand best practices for row-level security with entitlement tables.
---
[Skip to main content](#main-content)

# RLS Best Practices for Data Sources and Workbooks

Row-level security (RLS) in Tableau restricts the rows of data a certain user can see in a workbook. This differs from Tableau permissions, which control access to content and feature functionality. For example, permissions control whether a user can comment on or edit a workbook, while row-level security enables two users viewing the same dashboard to see only the data each user has permission to see.

There are several ways to implement RLS in Tableau. For example, you can set RLS at the data source or workbook level, or you can set RLS at the connection level using a virtual connection with a data policy (requires Data Management). See the [Overview of Row-Level Security Options in Tableau](https://help.tableau.com/current/server-linux/en-us/rls_options_overview.htm) for details about alternatives.

**Note**: This topic focuses on RLS best practices for data sources and workbooks. For more in-depth examples of the concepts outlined in this topic, refer to the whitepaper [Best Practices for Row Level Security with Entitlement Tables](https://www.tableau.com/learn/whitepapers/row-level-security-entitlements-tables) or [How to Set Up Your Database for Row Level Security in Tableau](https://tableauandbehold.com/2016/03/07/how-to-set-up-your-database-for-row-level-security-in-tableau/) on the blog _Tableau and Behold_.

## RLS workflow

For live connections and multiple table extracts, the basic RLS workflow is:

1. The user is identified by logging into Tableau Server or Tableau Cloud
    - This requires a distinct username per user and secure single sign-on (SSO)
    - Active Directory, LDAP, or the Tableau REST API can be used to synchronize user names and establish permissions
2. The set of data entitlements for the user is retrieved from all possible data entitlements
    - This requires a data structure that can link entitlements to the Tableau username
3. The data is filtered by the entitlements for that user
    - This often requires using user functions in a calculated field
4. The published, filtered data is used to build content
    - Using a published (rather than embedded) data source with a data source filter ensures the RLS cannot be modified by downloading or web editing the workbook

How the joins, calculated fields, and filters are set up depends on the structure of the data and how users are managed.

## Entitlement tables

Any unique combination of attributes that the data can be filtered on is an entitlement. Most commonly, there are separate tables for specifying the entitlements themselves and mapping those entitlements to users or user roles. Denormalizing is recommended from a performance standpoint because joins are expensive operations.

The entitlements view, consisting of the entitlements mapped to users or roles, is joined with the data. A user-based data source filter is then applied, acting as a WHERE clause that brings in only the entitlements—and therefore the appropriate data rows—for the relevant user. (Query optimization should ensure the filtering occurs before joining when the query is processed to minimize data duplication. For more information, see [Performance and processing order of operations](#Performa).)

### Entitlement table models

Generally, there are two models for representing entitlements:

**Full mapping to the deepest level of granularity**

- Entitlements are defined fully for every column.
- There is one row in the mapping table for every possible entitlement the user has.
- This model requires fewer join clauses.

**Sparse entitlements**

- Entitlements are defined for every level of hierarchy, with NULL used to represent an “all” state.
- There is a single row in the mapping table for a particular level in the entitlement hierarchy, which vastly reduces the number of entitlement rows for users at high levels in a hierarchy.
- This model requires more complex joins and filters.

### Users and roles

Combinations of entitlements are commonly represented as _roles_, which are then linked to users in a many-to-many mapping table. This allows for easily changing or removing a user from the role, while still maintaining a record of the role and its entitlements.

Alternatively, a many-to-many mapping table can be created that instead assigns users directly to entitlements as opposed to going through joining a role table. It requires managing the values more directly in the table but does eliminate a join.

**Note**: The user values associated with a role or entitlement need to match the username or full name on the Tableau site in order to take advantage of the user functions in Tableau Desktop.

### Joins

Regardless of the model used to represent the entitlements, it is advisable to join all entitlements and mapping tables together into a single denormalized entitlements view. While at first this causes a “blowup” (highly duplicative) version of the entitlements, the data source filter on the user reduces it back down. You also want this view if you plan to use an extract.

The deepest granularity method can have a performance benefit when everything is hierarchical—you only need to do a single join on the deepest level of the hierarchy. This only works if all of the attributes at the lowest level are distinct. If there is a chance for duplication (for example, a Central sub-region in more than one region), then you’ll need to join on all the columns to achieve the effect of a distinct key value.

The actual details and their performance characteristics depend on the data system and require testing. For example, using a single key could potentially improve the performance because the join is then only executing on one column, but correctly indexing all of the columns may give equal performance when other factors are taken into consideration.

## Implement row-level security

### Deepest granularity

After the denormalized view of mapped entitlements is created, an inner join is set up between the view and the data in the Tableau data connection dialog. The data can remain in a traditional star schema. Alternatively, the dimension and fact tables can be materialized together into two views. Multiple table extracts can build extract tables to match the joins, so creating the two views simplifies the resulting extract. The SQL follows this basic pattern:

SELECT \* 
FROM data d INNER JOIN entitlements e ON
d.attribute\_a = e.attribute\_a AND 
d.attribute\_b = e.attribute\_b AND ... 
WHERE e.username = USERNAME()

### Sparse entitlements

If your entitlements more closely resemble the sparse entitlements model, then the custom SQL to join the data to the entitlements would be a little more complex because of the NULL values. Conceptually, it would look like the following: 

SELECT \*
FROM data d 
INNER JOIN entitlements e ON
(e.region\_id = d.region\_id OR ISNULL(e.region\_id) AND
(e.sub\_region\_id = d.sub\_region\_id OR ISNULL(e.sub\_region\_id) AND
(e.country\_id = d.country\_id OR ISNULL(e.country\_id)

Without using custom SQL, this can be done with a cross join and additional filters in Tableau Desktop. Create a join calculation on both sides of the join dialog that simply consists of the integer 1 and set them equal. This joins every row from the data table with every row in the entitlements table.

Then you need a calculation (or individual calculations) to account for the levels in the hierarchy. For example, you could have several calculations that follow this format: `[region_id] = [region_id (Entitlements View)] OR ISNULL([region_id (Entitlements View)]`

Or you could have a combined calculation for all levels in one:

(\[region\_id\] = \[region\_id (Entitlements View)\] OR ISNULL(\[region\_id (Entitlements View)\])
AND
(\[sub\_region\_id\] = \[sub\_region\_id (Entitlements View)\] OR ISNULL(\[sub\_region\_id (Entitlements View)\])
AND
(\[country\_id\] = \[country\_id (Entitlements View)\] OR ISNULL(\[country\_id (Entitlements View)\])

The ISNULL function matches any entitlement column to all items in the other column. As always with RLS, these calculations should be added as data source filters.

### Data source filter

For both approaches, once the entitlements are correctly joined with the data, a filter needs to be set up to limit the data for a specific user. A calculated field should be created with a user function. For example, a simple Boolean comparison of whether the user listed in the Username field is the same as the username of the person logged into the Tableau site: `[Username] = USERNAME()`

This calculation should be used as a data source filter (with TRUE selected).

If the data source is embedded and a user has permissions to web edit or download the workbook, then the RLS is nonexistent since the filters enforcing it can be easily removed. The Tableau data source should be published separately as opposed to being left embedded in the workbook.

### All access with deepest granularity

There is also a common scenario in which there are two access levels within the organization: people who can see everything (“all access”) or people with some reasonably definable subset of entitlements. This is most commonly seen for embedded applications—the organization hosting the data can see everything, but each client can only see their own data. In this case, you need a way to return the full data for the “all access” users, while maintaining the deepest granularity joins for all other users.

For this technique, you will use Tableau groups to create an override using a calculation in the join condition.

1. Create a group for users who should see all the data (here called "All Access")
2. From the fact view, create a **left join** with two join conditions
    - The first join condition should be on the column that represents the deepest level of granularity
    - The second join condition should be two calculations:
        - On the left side (the fact view), for the calculation, enter `USERNAME()`
        - On the right side (the entitlements view), use the \[Username\] field.
    - The third join condiiton should be two calculations:
        - On the left side (the fact view), for the calculation, enter `IF ISMEMBEROF('All Access')`
        - On the right side (the entitlements view), the calculation should be: `False`
3. On a sheet, create a calculation structured as: `ISMEMBEROF('All Access') OR NOT(ISNULL([country_id (Entitlements View)])))`
4. Create a data source filter on the username calculation

Some of these settings might seem redundant, but they are important for performance. To review how they work:

This scenario is joining using the deepest granularity and matching the current user. You're using a left join, which keeps the rows from the left side. For the rows without a match on the right side, the fields from the right side have a NULL value. If we want to only keep rows available to the current user, we need to keep rows where a field from the right side is not NULL. This is where the `NOT(ISNULL(...))` part of the calculation comes from.

To make users from the “All Access” group see all records, the `ISMEMBEROF('All Access')` portion of the calculation is added with an OR condition. These users, ideally, should bypass the join with the third join condition. When the user is from that group, the join condition becomes false. Based on that, Tableau optimizations are able to remove the right side of the join and provide better performance for “All Access” users.

### Regional membership access with deepest granularity

Another common scenario is to have Regional access within the organization: people who can see Region A records, or Region B records, etc. Regional access is determined by group membership. Furthermore, regional access can also be combined with explicit record access, which can enable certain persons (like managers or directors) to get access to records outside of their region.

For this technique, you use Tableau groups.

1. Create a group for users for each of the regions. In this example, there are three: `AMER_users, APAC_users, EMEA_users`
2. Create a **left join** with two join conditions from the fact view
    1. The first join condition should be on the column that represents the deepest level of granularity
    2. The second join condition should be:
        - On the left side (the fact view), for the calculation, enter `USERNAME()`
        - On the right side (the entitlement view), use the `[Username]` field
3. Create two calculations:
    1. `[Is Entitled By Membership?]`
        
        ```
         (ISMEMBEROF('AMER_users') AND [Region] = 'AMER') OR
        (ISMEMBEROF('APAC_users') AND [Region] = 'APAC') OR
        (ISMEMBEROF('EMEA_users') AND [Region] = 'EMEA')
        						
        ```
    2. `[Is Entitled?]`
        
        ```
        [Is Entitled By Membership?] OR NOT(ISNULL([country_id (Entitlements View)]))
        ```
        
        Field `[country_id (Entitlements View)]` represents the field with the deepest level of granularity from step 2.1. The `NOT(ISNULL(...))` part only returns true if a match with the entitlement table was successful (if the user has explicit access to the record). In other words, if user is entitled by membership OR is entitled to the record explicitly.
4. Create a data source filter on the `[Is Entitled?]` calculation

If a user has access to one of the regions, and the record is from that region, `[Is Entitled By Membership?]` becomes true. That makes `[Is Entitled?]` true, and the user can see the record.

If a user doesn't have access to any of the regions, `[Is Entitled By Membership?]` is always false, and the match on the entitlement table determines access.

There is also the case where a user has access to a region, but a record is from a different region. For that record, `[Is Entitled By Membership?]` is false, and the match on the entitlement table determines access.

### Performance and processing order of operations

When a visualization is viewed in Tableau Desktop, Tableau Server, or Tableau Cloud, Tableau sends an optimized query to the RDBMS which then processes the query and sends results back to Tableau to render the visualization with the resulting data. The order of operations for when joins, calculations, and filters are carried out depends on the query optimizer and how the query is executed.

#### Live connections

When using a live connection to a data source in Tableau, the performance of the query execution is dependent on the query optimizer which translates the incoming SQL into an efficient plan for retrieving the data.

There are two ways the query can be processed:

1. Filter the entitlement rows to the user then join to the fact table
2. Join the entitlements to the fact table then filter to the user’s rows

In an ideal situation, the query optimizer ensures the database processes the query by _filtering then joining_. If a user is entitled to everything, this means the maximum number of rows processed will be the number of rows in the data table.

If the database processes the query by _joining then filtering_, there may be duplication of data. The maximum number of rows processed will be the number of users entitled to see that particular row times each row in the data table.

It will be clear if this second scenario happens: your queries take a long time to finish, you get errors, or there is an indication of performance issues in the database. Your total data volume expands exponentially, which could cause inordinate system strain on the backend.

#### Extracts

When the data source in Tableau is a live connection, Tableau sends every query that is necessary to render a particular viz or dashboard to the RDBMS. When the data source is an extract, the process of querying data from the underlying data source only happens at extract creation and refresh. All of the individual queries for visualizations are answered by the extract engine from the extract file.

The same order of operations issue is present when building single table extracts. However, the “blowup” happens both on the underlying data source and within the resulting extract itself.

## Considerations with extracts

Starting in Tableau 2018.3, the data engine can create a multiple table extract and RLS can be implemented as described above. Using multiple table extracts reduces the time it takes to generate an extract with many-to-many relationships by not materializing the join.

The extract should be built with a _data object_ and an _entitlements object_. This is the simplest storage in the extract and results in the best performance.

- The _data object_ is the table, view, or custom SQL query that represents the denormalized combination of the fact and necessary dimension tables
- The _entitlements object_ is a denormalized table, view, or custom SQL query of whatever entitlements are necessary to filter the data at the most granular level, which requires:
    - A column for username matching the exact usernames in Tableau Server or Tableau Cloud
    - A row for each of the most granular entitlements to the data object

This format is laid out in the deepest granularity method above. Multiple table extracts use the same method, with the caveat that only two data objects are being joined and any field-specific filtering is already applied within the object.

Because multiple table extracts have extract filters disabled, you can filter either in the views or tables you connect to in the data source, or define the filters in custom SQL objects in the Tableau data connection dialog.

**Note**: As with live connections, if the data source is embedded and a user has permissions to web edit or download the workbook, then the RLS is nonexistent since the filters enforcing it can be easily removed. The extract should be published separately as opposed to being left embedded in the workbook.

### Sorting in an entitlement table

The order of records in the extracted entitlement table can be important for performance.

The objective is finding rows for a given username (in particular the current username) as fast as possible. Because of this, sort the entitlement table on the username column. This makes the search constrained and much more efficient in the extract engine.

Use Custom SQL to do the sorting. Instead of using the raw entitlement table from the database, you can add Custom SQL to sort by the username field (sorting on the other fields is optional). For example:

```
SELECT username, attribute_a, attribute_b, ...
        FROM entitlements
        ORDER BY username ASC, attribute_a ASC, attribute_b ASC, ...
```

### Single table extracts

The following method is only recommended when using a version of Tableau prior to 2018.3—multiple table extracts are preferable if available.

Single table extracts materialize any joins you build when constructing the Tableau data source and store everything as a single table through one query, the results of which are transformed in a single table in the extract file. This denormalization carries the risk of causing massive data duplication, as every row that was allocated to more than one entitlement or user would be duplicated as a result of the many-to-many relationship.

To prevent this duplication:

1. Create a Security Users Field that contains the usernames for that entitlement
    - for example, a value may be “bhowell|mosterheld|rdugger”
2. Use the CONTAINS() function within Tableau to correctly identify individual users
    - For example, `CONTAINS([Security Users Field], USERNAME())`

This method obviously has some caveats. It requires that you go from your entitlements in rows to a single column separated correctly using SQL, and that column can only contain so many characters. Partial matches can be trouble, and you need to use separators that won't be valid in the IDs themselves. Although it is performant within the Tableau Data Engine, as a string calculation is very slow for most databases. This limits your ability to switch back to a live connection.

Alternatively, you can take different extracts per “role” or entitlement level, so that only the data appropriate to that person or level is contained within the extract, but this requires processes to appropriately permission and leverage template publication within Tableau Server, generally via the APIs.

## Use built-in row-level security in a database

Many databases have mechanisms for RLS built in. If your organization has already put effort into building row-level security in a database, you might be able to take advantage of your existing RLS. It's not necessarily easier or better to implement a built-in RLS model vs. building it with Tableau in mind; these techniques are generally leveraged when an organization has already invested in these technologies and they want to take advantage of the investment. The main benefit of using built-in RLS is that administrators can implement and control their data security policy in one place: their databases. For more information, see [Row-Level Security in the Database](https://help.tableau.com/current/server-linux/en-us/rls_datasource.htm).