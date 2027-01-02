---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b8fc797cfe512f4f73394ae4907de54ddc7d5a45c2a75d008826c9f50e74ba2
title: Context Pack Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/context-packs/ace-context-pack-best-practices.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-context-pack-best-practices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db9ac3fe85641e924c6f661f4314f5c7c0b45fb1ed2858411228499c4b15b053
products:
  - Data 360
---
# Context Pack Best Practices

Help Data 360 match each data need in a context pack to the right data, so your agents get accurate context. Create context packs with an AI client that reads your org's data, or write data needs that name the objects, fields, and relationships that the agent needs. Prepare your data space before you check the data catalog.

## Create Context Packs with AI

To get data needs that match the data in your org, create context packs with an AI client instead of writing them by hand. Connect the client to the Data 360 MCP server so that it can read your data, and then ask it to create the context pack for your agent. See [Set Up Agent Memory with the Data 360 MCP Server](https://developer.salesforce.com/docs/data/agentic-memory-context/ace-set-up-with-data-360-mcp.md).



## Name the Audience in the Purpose

Each context pack serves one audience, employees or customers, and Data 360 sets the audience from the purpose. Name the audience in the purpose so that the context pack works with the right type of agent. Create a separate context pack for each audience. One context pack can't serve both employees and customers. See [Context Pack Audience](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-context-pack.md#context-pack-audience).

Use these terms in the purpose.

| Audience  | Use Terms Such As                      | Example                                                                 |
| --------- | -------------------------------------- | ----------------------------------------------------------------------- |
| Customers | customer, member, consumer, or patient | "This context pack helps customers with questions about their orders."  |
| Employees | employee                               | "The current user is an employee in a sales role, not an end customer." |

To set the audience to employees, use the word employee. A purpose that only describes an internal role, such as "This context pack helps sales reps prepare for calls," doesn't always set the audience to employees.

## Write Data Needs

- Describe one object in each data need. For example, write customer info and recent orders as two data needs, not one. A data need that combines two objects matches both weakly. Separate data needs also keep Agent Memory from fetching the same data more than once and adding it to the context repeatedly.
- Name the objects directly, such as Account or Order.

  In Data 360, a contact is an account contact, and its email address and phone number are in separate contact point objects. Use the Data 360 names in your data needs.

  | Instead of                    | Write                                     |
  | ----------------------------- | ----------------------------------------- |
  | contact                       | account contact                           |
  | contact's email               | the account contact's contact point email |
  | contact's phone               | the account contact's contact point phone |
  | customer, in an employee pack | the account that the employee owns        |

- Name the fields that the agent needs. For example, "Account industry and annual revenue" matches better than "Account details."
- State how the data relates to other data, such as "orders for this account." Data 360 uses the relationships between data model objects to find the data, so define those relationships first.
- Mark the parameter that identifies the person with `{profile}`, and limit each data need about that person to the parameter. For example: "Include only orders for :customer_id." Agent Memory fills the `{profile}` parameter only in the starter context pack. In other context packs, add `{profile}` so that Agent Memory retrieves data across all of the person's linked records through Unified Individual, and pass the value in the context request. See [Context Pack Annotations](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-context-pack.md#context-pack-annotations).
- Keep the number of data needs as small as the task allows.

## Prepare Your Data

- Create the context pack in the data space that holds the data.
- Turn on Salesforce Catalog.
- Add semantic enrichments manually.
- Check your data stream mappings to make sure that the data appears in the data catalog.



## See Also

- [Context Packs](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-context-pack.md)
- [Create a Context Pack](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-create-context-pack.md)
- [Set Up Agent Memory with the Data 360 MCP Server](https://developer.salesforce.com/docs/data/agentic-memory-context/ace-set-up-with-data-360-mcp.md)
