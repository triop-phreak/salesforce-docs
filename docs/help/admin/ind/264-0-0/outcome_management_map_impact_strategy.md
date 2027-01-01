---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a253942e2d617905973394949261057f5a4317337b943c4b604c4f3b052c3553
title: Map Your Impact Strategy to Outcome Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/outcome_management_map_impact_strategy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.outcome_management_map_impact_strategy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 915b6eef7fca521b464d20023c08abfe6e5356c28d0f78500405e11997f1a9a5
description: Outcome Management defines, measures, and evaluates an organization’s outcome strategy in one place. Learn how to make a measurable and actionable impact strategy with Outcome Management.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Map Your Impact Strategy to Outcome Management

Outcome Management defines, measures, and evaluates an organization’s outcome strategy in one place. Learn how to make a measurable and actionable impact strategy with Outcome Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Energy and Utilities Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

Organizations of all types—including nonprofits, grant funders, government agencies, and companies—are eager to track the change they’re making in the world as outcomes. They can be measuring outcomes such as:

- Increase academic performance.
- Decrease carbon emissions.
- Increase family stability.
- Decrease childhood hunger.
- Improve diversity, equity, and inclusion.

After defining their strategy for making change, organizations often struggle to make their strategy actionable and data-driven. Outcome Management fills that gap by making it easier to define your strategy, collect your data, track progress in one place, and evaluate the effectiveness of your programs.

## Logic Models, Theories of Change, and Outcome Management

Learn how common methodologies to promote social change map to Outcome Management.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:40%">
            <col style="width:60%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d495e113">Typical Logic Model/Theory of Change Category</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d495e116">How It’s Represented in Outcome Management</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Typical Logic Model/Theory of Change Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d495e113 ">Inputs: What you need in order to deliver what you do.</td>

              <td data-label="How It’s Represented in Outcome Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d495e116 ">Tracked outside of Outcome Management. For example, budgets, staff time, and
                facilities.</td>

            </tr>
            <tr class="">
              <td data-label="Typical Logic Model/Theory of Change Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d495e113 ">Activities: What you do or plan to do to achieve your desired outcomes.</td>

              <td data-label="How It’s Represented in Outcome Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d495e116 ">Outcome activities connect outcomes to things you’re doing that drive the outcome
                forward. For example, connect programs or benefits to outcomes using outcome
                activities.</td>

            </tr>
            <tr class="">
              <td data-label="Typical Logic Model/Theory of Change Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d495e113 ">Outputs: The amount of product or service that’s delivered if you accomplish your
                planned activities as intended.</td>

              <td data-label="How It’s Represented in Outcome Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d495e116 ">
                <p>Indicator definitions and indicator assignments represent outputs when linked to
                  programs. Set an indicator assignment’s Type as Program to show that it’s measuring
                  Program performance.</p>
                <p>Example outputs:</p>
                <ul>
                  <li>Number of participants enrolled.</li>
                  <li>Count of benefits disbursed.</li>
                  <li>Number of sessions completed.</li>
                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Typical Logic Model/Theory of Change Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d495e113 ">Outcomes: The changes expected for participants or stakeholders as a result of
                your organization’s activities defined at the strategic level.</td>

              <td data-label="How It’s Represented in Outcome Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d495e116 ">
                <p>Outcome records represent outcomes.</p>
                <p>It’s easy to get confused between outputs
                  and outcomes. Outputs refer to the immediate and typically tangible things you can
                  measure as part of delivering your programs. Some example outputs are pounds of food
                  distributed or the number of participants served.</p>
                <p style="margin-bottom:0;">Outcomes are often less
                  tangible and harder to measure. Outcomes refer to the changes that participants
                  experience as a result of your programs. Some example outcomes are increased food
                  security or increased self-confidence.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Typical Logic Model/Theory of Change Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d495e113 ">Impact: The sustainable, long-term change that’s a result of achieving your
                desired outcomes over a period.</td>

              <td data-label="How It’s Represented in Outcome Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d495e116 ">Tracked outside of Outcome Management.</td>

            </tr>
            <tr class="">
              <td data-label="Typical Logic Model/Theory of Change Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d495e113 ">Logic Model/Theory of Change</td>

              <td data-label="How It’s Represented in Outcome Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d495e116 ">Impact strategies group outcomes and represent a logic model, theory of change or
                other strategy.</td>

            </tr>
          </tbody>
        </table>

Outcome Management introduces additional objects to pick up where your logic model left off. For example, most logic model templates don’t ask you to define how your outcomes are measured. In Outcome Management, indicator definitions and indicator assignments make measuring your progress clearer.

Logic models also don’t hold you accountable to progress. In Outcome Management, indicator performance periods let you set time-bound target and baseline values, making it easier than ever to monitor your strategy. 

#### See Also

- [Nonprofit Cloud Use Case for Outcome Management](https://help.salesforce.com/s/articleView?id=ind.npc_outcome_management_example.htm&release=264.0.0&type=5 "Review a Nonprofit Cloud example use case to learn how a workforce development organization maps their logic model to Outcome Management and layers on Indicators to measure their outcomes. ")
- [Outcome Management Data Model](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/outcome_management_data_model.htm)