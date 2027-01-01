---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 269d7c96028a278e9b6e2e4876df1ddd3dc2e12087339dd96addea2365fd69dd
title: Metadata-Driven Agent UI in Headless Experiences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/metadata_driven_agent_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.metadata_driven_agent_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97e3d7b3227b666812fca9385ccc7e13265a45152cad6414b89199fd16e9c6e3
description: With metadata-driven agent UI, AI agents respect the same data validations and controls that users work with in Lightning Experience.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Metadata-Driven Agent UI in Headless Experiences

With metadata-driven agent UI, AI agents respect the same data validations and controls that users work with in Lightning Experience.

Metadata-driven agent UI transforms your existing Salesforce UI customizations into a surface-independent context for AI agents, which pulls metadata from several areas, including page layouts, Dynamic Forms, Dynamic Actions, field validations, and visibility rules. Agents use this context to show record and field content to users. The record and field content appears in a user-friendly format that enforces the same permissions and UI rules as Lightning Experience.

For example, when an agent shows an object, record, or related list to a user, the agent only shows the user what they have access to see.

In addition, when a user creates or updates a record via an agent, metadata-driven agent UI makes sure that the record save adheres to the same required-field and read-only-field validation rules enforced for that user in Lightning Experience. Saving a record is prevented only when the same save would be blocked for the user if they were editing directly in Lightning.

Metadata-driven agent UI is on by default wherever it's enabled, including in the Salesforce MCP server and the Headless 360 MCP server (beta).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Before you begin, [prepare your org](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&language=en_US) and [register your agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm&language=en_US) in the Headless Toolkit App. The Headless Toolkit App helps you manage the third-party agents that connect to your Salesforce org. When you register a third-party agent, the app sets up an external client app (ECA) for you. You also get Agentic Security, which helps you identify, scope, and review that agent’s activity. Registration also gives the agent access to Salesforce tools, such as the Salesforce MCP Server and Metadata Grounding MCP, that it needs to work in your org.

## Validation, Permissions, and Behavior

When evaluating record save:

- If a required field is missing, the request returns a required-field validation error.
- If a user without the appropriate permission attempts to change a read-only field, the request returns a read-only validation error.
- Relationship-path fields are ignored if they don't represent a directly editable field on the record.
- If the submitted fields are valid for the user in Lightning Experience, the save proceeds.

For bulk operations, validation is performed per record. Errors are returned for the individual records that don't meet their applicable UI rules.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Some users need agents to write records with standard API behavior instead of UI rules. Assign those users the Allow Direct Agentic Write Mode user permission. When a user with this permission works in a developer client such as Claude Code, or tells the agent they’re doing admin or development work, the agent writes with standard API behavior. Otherwise, agentic validation still applies.

## Supported Objects and Operations

Agents that use metadata-driven agent UI can create and update records for most standard Salesforce objects, and all custom objects, with these parameters:

- Records must use page layouts or Dynamic Forms.
- Objects that use Lightning web component overrides or Visualforce action overrides aren't supported.

Record deletion isn't supported. To delete a record, users must do so directly in Salesforce.

Unsupported standard objects are read-only for agents. Agents can read those records but can’t create or edit them. If a user tries to create or update an unsupported object, the system returns an error message that an agent can then summarize or rephrase for the user in clearer language.

For a complete list of standard objects that agents can read but can’t create or update, see [Metadata-Driven Agent UI Read-Only Objects](https://help.salesforce.com/s/articleView?id=platform.metadata_driven_agent_ui_objects.htm&release=264.0.0&type=5 "Some standard Salesforce objects are read-only for agents that use metadata-driven agent UI. This includes agents that use the Salesforce MCP server and the Headless 360 MCP server (beta). Agents can read these records but can’t create or update them.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note

If a user has the Customize Application user permission and their user type is set to `"Builder"` or their `writeMode` setting is set to `"direct"`, these object and UI restrictions don't apply. Instead, the user has standard Salesforce access to create and update records based on their assigned profile, permission sets, and sharing settings.

- **[Metadata-Driven Agent UI Read-Only Objects](https://help.salesforce.com/s/articleView?id=platform.metadata_driven_agent_ui_objects.htm&release=264.0.0&type=5)**  
    Some standard Salesforce objects are read-only for agents that use metadata-driven agent UI. This includes agents that use the Salesforce MCP server and the Headless 360 MCP server (beta). Agents can read these records but can’t create or update them.

#### See Also

- [Break Up Your Record Details with Dynamic Forms](https://help.salesforce.com/s/articleView?id=platform.dynamic_forms_overview.htm&release=264.0.0&type=5 "The more fields that there are on your page layout, the more that the Record Detail component becomes a monolithic block of fields that you can’t customize. With Dynamic Forms, you can migrate the fields and sections from your page layout to individual components in Lightning App Builder. Then you can configure them the same way as the other components on the page - spreading them out across multiple columns and tabs, and dynamically showing and hiding them based on record data, user details, and device type, so that your users get only the fields and sections that they want.")
- [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&release=264.0.0&type=5 "Page layouts control the layout and organization of buttons, fields, s-controls, Visualforce, custom links, and related lists on object record pages. They also help determine which fields are visible, read only, and required. Use page layouts to customize the content of record pages for your users.")
- [Validation Rules](https://help.salesforce.com/s/articleView?id=platform.fields_about_field_validation.htm&release=264.0.0&type=5 "Improve the quality of your data using validation rules. Validation rules verify that the data a user enters in a record meets the standards you specify before the user can save the record.")