---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33e1b0a02104a4fb01e42cb533dfb7e190951ded6e83275c804dfa9848826119
title: When to Use a Multi-fact Relationship Model
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/datasource_mfr_when_to_use.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/datasource_mfr_when_to_use.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1ae2b595b0a60f8fb0bf1230cb1e9bb73bc4a2a0a4cebbeedaa14143c27dd3e
description: Understand when to use a multi-fact relationship model to combine unrelated tables by context.
products:
  - Tableau Public
  - Tableau Desktop
---
[Skip to main content](#main-content)

# When to Use a Multi-fact Relationship Model

A multi-fact relationship model is a data model that lets you add unrelated tables in a single data source and then uses related fields during visual analysis to essentially stitch the tables together based on the context. Unlike blending, the data exists within a single data source—the concepts of primary and secondary data sources don't apply and no data is dropped from left joins. Unlike a single table data model, multiple base tables maintain their own context regarding tables shared between them. A multi-fact relationship data model gives you more options for performing multi-fact analysis in Tableau.

Imagine you want to analyze how weather and ice cream sales trend together. Weather and ice cream sales both happen at specific times and specific places, but there's no direct connection between ice cream sales and weather. These are unrelated pieces of data that both relate to the shared concepts of date and location.

This question lends itself to creating a multi-fact relationship model. Ice Cream Sales and Weather each can be added as a base table and related on Date and Location, which are shared tables.

![a multiple base table data model with two base tables and two shared tables](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_icw_.png)

A multiple base table data model, with two unrelated tables (Ice Cream Sales and Weather) and two shared tables (Date and Location). There is an intermediate table, Parlor Info, between Ice Cream Sales and Location.

### Why did we build the capability to model unrelated tables?

Analysis often involves bringing together tables of data that don't even have a direct relationship to each other but that both relate to the same, common information (such as date or location). A multi-fact relationship model supports loose semantic coupling by introducing the concept of degrees of relatedness and the ability to build a data model with multiple, unrelated base tables.

- Semantic coupling is a term used to describe how tightly combined data is. A _join_ or a _union_ is a tight semantic coupling; they bring multiple tables together into a new physical table that then acts as a single table. A _relationship_ is a looser coupling between tables that ties tables together logically, maintaining their distinct status as separate tables. Even further along the semantic coupling spectrum is _data blending_, where results from separate data sources are visually combined based on elements shared between both them. A _multi-fact relationship model_ is closer to the blending end of the spectrum, but within a single data source instead of across data sources.

A multi-fact relationship model—a data model with multiple base tables—permits unrelated tables in the model as long as shared tables exist in the model, too. During analysis, fields from a shared table "stitch" together otherwise unrelated tables of data based on the shared dimensions they have in common (such as happening in the same place or at the same time). All the benefits of relationships are maintained, including the retention of each table's grain, or native level of detail.

Similar to a single base table data model, Tableau determines the best join type to use behind the scenes based on the structure of the viz. But in a multi-fact relationship model, the join options are expanded to include outer and cross joins to handle different levels of relatedness. For more information, see [About Multi-fact Relationship Data Models](https://help.tableau.com/current/public/desktop/en-us/datasource_mfr_multiple_base_tables.htm).

### Where did the name come from?

Multi-fact relationships get their name from multi-fact analysis. In a data warehouse model, data is stored in a central fact table surrounded by dimension tables. In this context, _fact_ refers to measurements or metrics, which are numeric fields of data that capture facts about the data—Tableau's measures. Dimension tables contain attributes about these facts.

Schemas based on fact tables are often structured as a star or snowflake, depending on how the dimension tables are organized. When analysis needs to be performed across fact tables, this is called multi-fact analysis. Analysis is done in the context of the common dimension tables, known as shared dimensions or conformed dimensions. In Tableau you build these data models using relationships, so we've named this suite of capabilities multi-fact relationships.

## When to use multi-fact relationship data models

If your data consists of tables that are all related to each other, you can stick with single base table data sources built with relationships. A multi-fact relationship model is called for when your data spans different concepts, either in the form of multiple fact tables, or different unrelated contexts.

Whenever possible, build your data sources with a single base table. In a single base table data model every table is related and there is no need to consider degrees of relatedness. Only use multi-fact relationships when that data model structure is called for.

### Multi-fact analysis

Multi-fact analysis is a core use case for multi-fact relationships in Tableau. In this example, Fact A and Fact B share a table Date.

![a multi-fact data model](/tableau/current/en-us/public/desktop/en-us/Img/mfr_use_mfa_model.png)

To model this in Tableau, the fact tables become base tables and multiple incoming relationships are established for their shared dimension table.

![a multi-fact relationship data model](/tableau/current/en-us/public/desktop/en-us/Img/mfr_use_mfr_model.png)

### Other scenarios

Multi-fact relationship data models aren't just for multi-fact analysis, however. Tableau doesn't require a strict definition of fact or dimension tables. Any table can be a base table (although it should suit the [characteristics of base tables](https://help.tableau.com/current/pro/desktop/en-us/datasource_mfr_when_to_use.htm#characteristics)). Some scenarios that indicate a multiple base table data source might be helpful include: 

- **Moving through stages**, such as base tables for applications, transcripts, and alumni events for a shared student table.
- **Different contexts for the same events**, such as base tables for the events of medical appointments and billing invoices, with shared tables to set the context to doctors or patients.
- **Different domains that may correlate,** such as scenarios that would previously be best handled with data blending, like ice cream sales and weather correlated through the shared tables of date and location.

Learn more about when multi-fact relationships are useful in this Tableau blog post: [When and How to Use Multi-fact Relationships in Tableau](https://www.tableau.com/blog/when-how-use-multi-fact-relationships-tableau).

## Identify the base tables

In a multi-fact relationship model, directionality matters. That is to say, which tables are the base tables along the left side of the model and which tables are shared downstream impacts how the relationships are evaluated to return the analytical results.

Consider a conceptual bow tie of invoices, appointments, doctors, and patients:

![a bowtie data model with invoices and appointments on the outside and doctors and patients in the middle](/tableau/current/en-us/public/desktop/en-us/Img/mfr_bowtie1.png)

The correct way to build the data model in Tableau is with Invoices and Appointments as the base tables, and with Doctors and Patients as the shared tables (not with Doctors and Patients as the base tables).

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 50%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p><b>Correct</b>: Invoices and Appointments as the base tables</p>
                            </td>
                            <td>
                                <p><b>Incorrect</b>: Doctors and Patients as the base tables</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_bowtie2.png" alt="a multiple base table data model with invoices and appointments as bases and doctors and patients as downstream shared tables">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_bowtie3_wrong.png" alt="a multiple base table data model with doctors and patients as base tables and invoices and appointments as downstream shared tables">
                            </td>
                        </tr>
                    </tbody>
                </table>

Conceptually, a patient (or doctor) is the entity that stitches together the event of an appointment and the event of an invoice.

If your data model is backwards (such as with Doctors and Patients as the base tables instead of Appointments and Invoices), the [outer join stitching behavior](https://help.tableau.com/current/pro/desktop/en-us/datasource_mfr_multiple_base_tables.htm#Stitched) won't be as useful. Your analysis might show a lot of table scoped measures and ambiguity. If you find yourself with ambiguously related fields that you weren't expecting , reevaluate the tables you are using as base tables and see if your data model needs to be reversed.

### Characteristics of base tables and shared tables

If you're performing multi-fact analysis, the fact tables become the base tables and any shared dimension tables are shared tables. Tableau doesn't require a strict adherence to fact and dimension table characteristics. However, there are certain attributes that can help you identify which tables should be base tables and which should be shared tables.

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 50%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p style="font-weight: bold;">Base table</p>
                            </td>
                            <td>
                                <p><b>Shared table</b>
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Fact tables in a data warehouse schema</p>
                            </td>
                            <td>
                                <p>Shared or conformed dimension tables in a data warehouse schema</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Specific to the context or analysis</p>
                                <p>(flight information, energy usage)</p>
                            </td>
                            <td>
                                <p>Consistent concept across various contexts</p>
                                <p>(date, location)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Measure heavy</p>
                            </td>
                            <td>
                                <p>Primarily dimensions</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>More frequently updated/transactional</p>
                                <p>(medical appointments, prescriptions, vitals)</p>
                            </td>
                            <td>
                                <p>More stable/durable</p>
                                <p>(doctor, patient)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Has foreign key fields</p>
                            </td>
                            <td>
                                <p>Has primary key fields</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Event based</p>
                                <p>(class schedule, grade on an assignment)</p>
                            </td>
                            <td>
                                <p>Entity based</p>
                                <p>(student, classroom)</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

Note that if there are intermediate tables between a base table and a shared table, you can [swap which one is the base table](https://help.tableau.com/current/pro/desktop/en-us/datasource_mfr_build.htm#swap) without fundamentally altering the data model. (Such as Parlor Info and Ice Cream Sales in the first example.) What matters is which tables are upstream of the shared tables and which are shared.

### Try an additional base table instead

There are various scenarios that may indicate you should build a multi-fact relationship model with multiple base tables rather than a single base table data source:

- If you're trying to build a data source with a cycle, the downstream table should be another base table instead.
- If you have a series of tables that are related on the same sets of relationship clauses (such as date and location), those dimensions should be pulled out and made into shared tables instead.
    - This is especially useful because multiple relationship clauses must all be true (logically, an AND) for the tables to be related for those records.
    - If, instead, you want to analyze records where one may be true at a time (a contextual OR), this flexibility is provided by setting up a data model with shared dimension tables instead.
- If you're using a blend but want to have an equivalent blend without primary and secondary data sources, build a data model which combines the data sources from the blend with their linking fields in a shared table or tables.