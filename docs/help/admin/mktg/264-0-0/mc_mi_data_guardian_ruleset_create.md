---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 974c930a14d0bea06e2090634fc09730226e823cfd6db4b5e0105ba23636265c
title: Configure a Ruleset in Data Guardian (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_data_guardian_ruleset_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_data_guardian_ruleset_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1302798c558837d4606f8004a48627bee064caab0deef3f12ca1a158e733ad1
description: Define a ruleset with structure and position rules so Data Guardian can validate naming conventions in a data space and source dimension. Configure the ruleset yourself, or use Agentforce to draft it from your existing data.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Configure a Ruleset in Data Guardian (Beta)

Define a ruleset with structure and position rules so Data Guardian can validate naming conventions in a data space and source dimension. Configure the ruleset yourself, or use Agentforce to draft it from your existing data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3165e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3165e66 ">To configure a ruleset:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3165e66 ">Marketing Intelligence Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)

Note Data Guardian Agent is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Before you create a ruleset, confirm these prerequisites.

- Data Guardian is turned on in Feature Manager in Marketing Intelligence Setup. See [Enable Marketing Intelligence Features](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_feature_manager.htm&release=264.0.0&type=5 "You can enable Marketing Intelligence features using the Feature Manager. This screen is visible only when there are one or more features to enable or disable.").
- The data space and source dimension you want to validate contain ingested data.
- Einstein generative AI is turned on to draft rules or fix violations with Agentforce. See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US) and [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US).

Keep these limits in mind when you use Data Guardian.

- A source dimension can have up to 5,000 values.
- A data space can have up to 30 rulesets.
- A ruleset can have up to 30 positions.
- A position can have up to four validations.
- Data Guardian shows up to 20 violations per value, in priority order.
- An **Allowed Values** list can have up to 1,000 values.

1. In Marketing Intelligence, on the Data Management tab, select **Data Guardian Agent**.
2. On the **Rulesets** tab, click **New Ruleset**.
3. Select a data space and a source dimension, and then enter a ruleset name. Optionally enter a description.
4. Select a **Ruleset Definition Method**.
    
    - To have Agentforce draft a ruleset from your existing data, select **Use Agentforce**, click **Draft with Agentforce**, and then review the suggestions.
    - To build the ruleset yourself, select **Configure Manually**. Review or edit the naming convention, and then set the structure and position rules.
5. On the **Structure Rules** tab, select one option.
    
    - **Structure Compliance**: Validates the overall format, including the number of positions and the placement of delimiters.
    - **Position Count and Delimiter**: Validates the minimum and maximum number of positions and allowed delimiter values.
6. On the **Position Rules** tab, for each position, select **Required Value**, **Allowed Values**, and **Blocked Characters** as needed.
    
    You can select more than one. If you select **Allowed Values** or **Blocked Characters**, enter at least one value.
7. Click **Activate**.
    
    If you aren't ready to activate the ruleset, click **Save as Draft**. Saved drafts appear on the **Rulesets** tab with a Draft status.