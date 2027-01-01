---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9453f9e249cf6204e1a2010b1a3f02f86bbf9748a0dc16f1d2a1cb3eca35fc3e
title: Set Up Provider Search with AI Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_setup_provider_search_with_ai_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_setup_provider_search_with_ai_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16869f99421bc8d3e48cfb58834df78df36ecaae232709a59594529522ba0741
description: Configure Provider Search in Health Cloud through a conversation with an AI coding assistant. The assistant verifies the Health Cloud foundation, enables Data Pipelines, prepares provider data, and configures search mappings and criteria-based search.
products:
  - Health
release: "264"
---
# Set Up Provider Search with AI Skills

Configure Provider Search in Health Cloud through a conversation with an AI coding assistant. The assistant verifies the Health Cloud foundation, enables Data Pipelines, prepares provider data, and configures search mappings and criteria-based search.

Configure Provider Search in Health Cloud by using a conversational setup assistant. The assistant verifies the Health Cloud foundation, enables Data Pipelines, prepares provider data, and configures search mappings and criteria-based search. You can extend the internal provider directory to a public Experience Cloud site when the required licenses are available. The assistant can turn on the licenses that an AI-powered patient and member services agent needs. Building and activating that agent isn't part of this setup.

Provider Search helps patients, members, care coordinators, and service agents find healthcare providers and facilities. The core setup creates an internal provider directory with criteria-based filtering and searchable provider data. Optional capabilities provide public search.

For the setup steps, see [Configure Provider Search with AI Skills](https://help.salesforce.com/s/articleView?id=ind.hc_configure_provider_search_with_ai_skills.htm&release=264.0.0&type=5 "Use an AI coding assistant to enable Data Pipelines, map provider data, and turn on criteria-based search. Optionally add public search when the community license is available.").

## Scenario

Maya is a Health Cloud admin at Cedar Valley Health, a fictional healthcare provider, whose organization has completed Health Cloud Basic Setup and wants care coordinators and service agents to find providers by criteria such as location and available services. To get there, Maya must enable Data Pipelines, create provider and facility data, map custom fields to searchable fields, and configure search filters, because provider records don't appear in search results until those dependencies and mappings are in place. She asks an AI coding assistant to set up Provider Search. The assistant verifies Health Cloud Basic Setup, enables Data Pipelines, prepares sample provider and facility records, guides her through organization-specific search mappings, turns on criteria-based search, and places the Provider Search component on a record page. Maya can also configure public access through Experience Cloud. Care coordinators and service agents can then search an internal provider directory by provider name, facility name, specialty, and distance, and an unauthenticated visitor on the public site can run the same kind of search.

## Requirements

**Core Products and Features**

The core internal Provider Search configuration requires:

- Health Cloud
- Health Cloud Basic Setup
- Person Accounts
- Health Cloud Foundation
- Data Pipelines
- Data Processing Engine
- Healthcare Provider object
- Healthcare Practitioner Facility object
- Care Provider Searchable Field object
- Care Provider Search Config
- Care Provider Affiliation Role Config
- A connected Headless 360 MCP server

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Headless 360 MCP Server is a beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this beta service is at the Customer's sole discretion.

Complete Health Cloud Basic Setup before configuring Provider Search. Person Accounts and Health Cloud Foundation must be enabled. The Headless 360 MCP server requires API version 67.0 or later.

Assign the Data Pipelines Base User permission set before you enable Data Pipelines. Data Processing Engine uses the standard Provider Search definition to transform provider and facility records into Care Provider Searchable Field records. Provider data doesn't appear in search results without this processing. The sync fills Care Provider Searchable Field. Admins don't create those records directly.

Data Pipelines is available for an extra cost. Confirm that the org has a Data Pipelines license before you enable it.

**Optional Products and Features**

Criteria-Based Search and Filter, as this workflow configures it, provides filters for provider name, facility name, specialty, and distance. Distance search needs a geocoded facility address. The accepting-new-patients filter needs a Panel Open record. This workflow doesn't configure an OmniStudio FlexCard.

Public Provider Search requires Experience Cloud, an Experience Cloud site, guest-user access, and the Health Cloud Customer Community or Health Cloud Customer Community Plus license.

Enabling the AI prerequisites requires Einstein for Health Cloud and Context Service. Building and activating the Patient and Member Services Agent needs a separate entitlement and isn't automated.

OmniStudio isn't required for the core directory. Published Provider Search guidance uses an OmniStudio FlexCard when you select card view for criteria-based results. That card configuration isn't part of this assistant workflow.

**Data Requirements**

Provider Search uses these records and configuration:

- Healthcare facilities
- Healthcare practitioners
- Provider-to-facility affiliations
- Search mappings, when you index fields beyond the standard set
- Affiliation-role mappings

The setup assistant can create sample facility and practitioner records for testing. Create and validate real provider data in a sandbox before deploying the configuration to production.

Standard fields are indexed without a Care Provider Search Config record. Create a search config only when you map additional fields. Before the config can point at a target, create a custom Text or Text Area field on Care Provider Searchable Field. Care Provider Affiliation Role Config accepts only one record with the affiliation type HospitalAffiliation. Update that record instead of adding another.

**Permissions and Licenses**

- Customize Application user permission.
- Data Pipelines Base User permission set, assigned before Data Pipelines is enabled.
- Health Cloud Foundation permission set.
- Health Cloud Provider Search permission set.
- The Health Cloud Customer Community or Health Cloud Customer Community Plus license, for public guest-user search.
- Einstein for Health Cloud, when you enable the AI prerequisites. Agent setup needs a separate entitlement.

After the assistant enables Provider Search, read the setting again. If the org isn't entitled to Provider Search, enablement can appear to succeed and then show as turned off.

**Editions**

Available in: Lightning Experience.

Available in: Enterprise and Unlimited Editions with Health Cloud or Life Sciences Cloud.

**Setup Scope**

This workflow is intended for an org with freshly completed Health Cloud Basic Setup and no existing Provider Search configuration. Enabling Provider Search turns off the legacy provider-search sync, and that change can't be undone. Provider Search implementations from before Winter '23 that still need the legacy implementation are outside this workflow's scope.

The setup doesn't create record types. Provider Search uses existing Health Cloud objects. This workflow creates only the standard Provider Search Data Processing Engine definition. It doesn't create a custom definition or turn standard synchronization off as a separate action.

The admin can skip a step and return to it later. The intended workflow checks existing metadata, resumes at the appropriate point, and avoids duplicating completed configuration. Indexing takes a few minutes, up to about 15 minutes on a new org, and runs asynchronously.

**Suggested Technology and Experience**

Use an MCP-capable assistant to inspect the org, propose a configuration plan, perform supported setup actions, and verify the resulting Provider Search configuration. This walkthrough demonstrates Claude. The Headless 360 server doesn't require a particular assistant.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215765e244">
              <p style="margin-bottom:0;"><strong>Technology</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215765e251">
              <p style="margin-bottom:0;"><strong>Purpose</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215765e258">
              <p style="margin-bottom:0;"><strong>Availability</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215765e265">
              <p style="margin-bottom:0;"><strong>Required</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e244 ">Claude</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e251 ">Guides the admin through Provider Search setup and performs
              supported configuration actions. Claude Code inherits the Claude
              connection.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e258 ">Available from Anthropic (Claude.ai, Claude Desktop, Claude
              Code). Other MCP clients documented by Salesforce include Cursor,
              ChatGPT, Postman, and Agentforce Vibes.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e265 ">One MCP-capable assistant. Claude is the assistant this
              walkthrough demonstrates.</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e244 ">Salesforce CLI</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e251 ">Optional local tool. The Headless 360 connection guides don't
              require it, and this Provider Search workflow has no step that
              requires it.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e258 ">Publicly available</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e265 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e244 ">Health Cloud Basic Setup</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e251 ">Provides Person Accounts and the Health Cloud Foundation.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e258 ">Available with applicable Health Cloud licensing</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e265 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e244 ">Data Pipelines</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e251 ">Provides the data-processing foundation for standard Provider
              Search.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e258 ">Available for an extra cost</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e265 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e244 ">Data Processing Engine</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e251 ">Converts provider and facility records into searchable data by
              using the standard Provider Search definition.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e258 ">Available with Data Pipelines</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e265 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e244 ">Experience Cloud</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e251 ">Provides a public-facing provider directory for unauthenticated
              visitors.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e258 ">Requires the Health Cloud Customer Community or Health Cloud
              Customer Community Plus license</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e265 ">Optional</td>

          </tr>
          <tr class="">
            <td data-label="Technology" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e244 ">Einstein for Health Cloud and Context Service</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e251 ">Licenses the assistant can turn on. Building the Patient and
              Member Services Agent isn't automated.</td>

            <td data-label="Availability" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e258 ">Requires applicable licensing and a separate agent
              entitlement</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e265 ">Optional</td>

          </tr>
        </tbody>
      </table>

No plugin, local skills package, assistant version, or model is required. The server provides the recipes. This workflow is intended for a Health Cloud admin who understands provider-directory data and the organization's search requirements. Guest access and production deployment require advanced Salesforce configuration experience.

## What the Setup Recipes Enable

During setup, the agent enables and configures Provider Search in dependency order.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215765e410">
              <p style="margin-bottom:0;"><strong>Recipe</strong></p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215765e417">
              <p style="margin-bottom:0;"><strong>What the recipe does</strong></p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e410 ">Enable provider data processing</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e417 ">Verifies Health Cloud Basic Setup and enables Data Pipelines so
              the standard definition can transform provider records into
              searchable data.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e410 ">Prepare provider data and mappings</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e417 ">Creates sample facility and practitioner records. Maps additional
              provider and affiliation data when you supply the field
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e410 ">Configure criteria-based search</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e417 ">Turns on criteria-based search, assigns the permission set, and
              places the Provider Search component on a record page.</td>

          </tr>
          <tr class="">
            <td data-label="Recipe" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e410 ">Extend search for public access</td>

            <td data-label="What the recipe does" class="slds-cell-wrap" style="vertical-align:top;" headers="d215765e417 ">Guides you through optional guest search when Experience Cloud
              and the community license are available. Can also turn on Einstein
              for Health Cloud and Context Service.</td>

          </tr>
        </tbody>
      </table>

## Set Up the Tools

**Install an MCP client**

This walkthrough uses Claude Code. Follow the instructions in Install Claude Code.

Verify the installation:

```
claude --version
```

**Install Salesforce CLI**

Salesforce CLI is optional for this Provider Search workflow. If you install it, follow the Salesforce CLI installation instructions. If it's already installed, update it:

```
sf update
```

**Connect to the Headless 360 MCP server**

The server is off by default. For the connection steps, see the Headless 360 MCP server guide. The connection has these requirements.

- Create an External Client App with the mcp\_api scope and the refresh\_token scope. Use JWT-based access tokens for named users. The app can take up to 30 minutes to become available.
- In Setup, under MCP Servers, activate headless-360. Activation can take up to 2 minutes.
- Production endpoint: `api.salesforce.com/platform/mcp/v1/platform/headless-360`. Sandboxes use the sandbox path on that host.
- The server tools are Discover, Describe, Dispatch for read and write, and Dispatch read-only, which can only make GET requests. Every action runs as the signed-in user, so that user's permissions apply.

Configure the client to require approval before a tool changes org configuration or alters or deletes data.

## Agentic Tips

- **Recommended prompt:** “Set up Provider Search.”
- **Alternative prompt:** “How do I search for providers?”
- **Interaction pattern:** Ask the assistant to inspect the org first. Review its prerequisite findings and configuration plan before approving changes. Provide organization-specific mappings when requested, and then let the assistant configure and verify supported capabilities.
- **Approvals:** Configure the client to require approval before tools that change org configuration or alter or delete data. Treat irreversible or access-widening actions as admin decisions. Those actions include enabling Digital Experiences and creating guest sharing rules. The assistant enables Data Pipelines without a separate pause. Person Accounts, when already enabled, can't be turned off.
- **Context to provide:** Explain which provider and facility fields users search, which affiliation roles appear in results, which filters are required, and whether search is internal or public.
- **Production data:** Use sample provider data for initial testing. Create and validate real provider data in a sandbox before production deployment.
- **Credentials:** Never include passwords, security tokens, or other credentials in a prompt.
- **Optional phases:** Skip guest access when Experience Cloud or the community license isn't available. Skip the AI prerequisites when Einstein for Health Cloud isn't available.
- **Resume behavior:** If you skip a step, ask the assistant to inspect the org before resuming so that it doesn't duplicate completed configuration.

## Design Considerations

- Complete Health Cloud Basic Setup before starting Provider Search configuration.
- Assign the Data Pipelines Base User permission set, and then enable Data Pipelines, before you expect provider records in search results.
- After you enable Provider Search, read the setting again. Without the Provider Search entitlement, enablement can appear to succeed and then show as turned off.
- This workflow uses the standard Data Processing Engine definition. It doesn't create a custom definition.
- Enabling Provider Search turns off the legacy provider-search sync, and that change can't be undone.
- Enabling Digital Experiences can't be undone.
- Indexing takes a few minutes, up to about 15 minutes on a new org, and runs asynchronously. Specialty and accepting-new-patients values are filled on the daily run, so search on the first day can look incomplete.
- Provide organization-specific values for Care Provider Search Config only when you map fields beyond the standard set. Create the target Text or Text Area field on Care Provider Searchable Field first.
- Update the existing Care Provider Affiliation Role Config record whose affiliation type is HospitalAffiliation instead of creating a second one.
- Create and validate real provider data in a sandbox before deploying to production.
- Turn on criteria-based search only after provider data has been processed.
- Save the index owner before the sync when you provide guest-user access. Guest results stay empty unless each searched object has a guest sharing rule, guest-profile read access, that saved owner, and an active specialty with its type set.
- Use Experience Cloud for a public provider directory.
- Don't create record types for Provider Search. The setup uses existing Health Cloud objects.
- Don't use this workflow when you still need legacy Provider Search from before Winter '23.
- Treat an org that already has Provider Search configured as a separate setup path.

- **[Configure Provider Search with AI Skills](https://help.salesforce.com/s/articleView?id=ind.hc_configure_provider_search_with_ai_skills.htm&release=264.0.0&type=5)**  
    Use an AI coding assistant to enable Data Pipelines, map provider data, and turn on criteria-based search. Optionally add public search when the community license is available.