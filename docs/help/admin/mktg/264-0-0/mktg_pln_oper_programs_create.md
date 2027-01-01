---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59c9542cf0e7d8bd9a8b1cdd9c1505080029b3a3348eed1d9dfa763e68a9a58c
title: Create a Marketing Program in Marketing Planning and Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_pln_oper_programs_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_programs_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d446e0c3c34d5f3c80494ea98bcc2a4d6c5cd7e393bc21b4a0650a7cd5fcbed5
description: Company and marketing leaders such as CEOs, CMOs, VPs, and directors create a marketing program to align efforts with business targets across the marketing hierarchy.
products:
  - Marketing
release: "264"
---
# Create a Marketing Program in Marketing Planning and Operations

Company and marketing leaders such as CEOs, CMOs, VPs, and directors create a marketing program to align efforts with business targets across the marketing hierarchy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm&amp;release=264.0.0&amp;type=5" title="Marketing Planning and Operations requires specific Salesforce editions and licenses. Learn about the editions, licenses, and add-ons that provide access, including the add-on for planning agents.">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d59210e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59210e67 ">To create and edit a marketing program:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59210e67 "><span>Marketing Planning and Operations</span> Leader permission set group</td>

          </tr>
        </tbody>
      </table>

Keep these key aspects in mind when creating a marketing program:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59210e104">Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59210e107">Things to Keep in Mind</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d59210e104 ">Program basics and time frame</td>

            <td data-label="Things to Keep in Mind" class="slds-cell-wrap" style="vertical-align:top;" headers="d59210e107 ">The program's name identifies it, and its start and end dates define when it
              runs.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d59210e104 ">Marketing planning hierarchy alignment and access</td>

            <td data-label="Things to Keep in Mind" class="slds-cell-wrap" style="vertical-align:top;" headers="d59210e107 ">
              <p>Every program belongs to a marketing hierarchy and sits at a specific node
                within it.</p>
              <p style="margin-bottom:0;">Your Salesforce admin has set up and activated the marketing planning
                hierarchies for your company and added the relevant nodes for each hierarchy. If
                you can't create a program at a specific node, your Salesforce admin hasn't given you access to create programs at that node.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d59210e104 ">Parent program rollup</td>

            <td data-label="Things to Keep in Mind" class="slds-cell-wrap" style="vertical-align:top;" headers="d59210e107 ">A program can roll up to a parent program. When it does, the program's dates
              fall within the parent program's dates.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d59210e104 ">Business unit</td>

            <td data-label="Things to Keep in Mind" class="slds-cell-wrap" style="vertical-align:top;" headers="d59210e107 ">A business unit represents the brand, region, or team that the program is part
              of. A business unit is optional.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d59210e104 ">AI grounding</td>

            <td data-label="Things to Keep in Mind" class="slds-cell-wrap" style="vertical-align:top;" headers="d59210e107 ">
              <p>The AI grounding fields hold the strategic and branding information about the
                program.</p>
              <p style="margin-bottom:0;">AI agents create the program's related resources, such as briefs,
                content, and media. They use this information to keep everything they generate on
                message and on brand. The context set on the program flows down to its campaigns
                and tactics. The work in those campaigns and tactics then stays aligned with the
                program.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the home page of the Marketing Planning & Operations app, click **Create Marketing Program**.
    
    The Marketing Programs list view opens.
2. Click **New**.
3. Enter the program's details and select its current stage.
4. Save the program.

#### See Also

- [_Salesforce Help:_ Understand How Planning Hierarchies Work](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_hierarchy_understand.htm&release=264.0.0&type=5 "A marketing planning hierarchy is the cascading structure that connects company objectives to the marketing work that supports them. Each level represents a different scope of ownership and responsibility, from CEO-level objectives down to the plans that marketers work on.")