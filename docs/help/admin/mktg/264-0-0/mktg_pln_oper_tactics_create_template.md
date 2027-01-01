---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9bc0b6d2401f50605e90d2a28cb32bf81553b93ec221a7a32ff374f04e360ef
title: Create a Marketing Tactic Template in Marketing Planning and Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_pln_oper_tactics_create_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_tactics_create_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91ada6f0e8fdd3aafa1b49b54125e53a2cc787aa39918adfccdcc3b2d24f3802
description: Campaign and marketing managers turn a proven tactic into a reusable template so recurring program and campaign work starts from the same tested setup.
products:
  - Marketing
release: "264"
---
# Create a Marketing Tactic Template in Marketing Planning and Operations

Campaign and marketing managers turn a proven tactic into a reusable template so recurring program and campaign work starts from the same tested setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm&amp;release=264.0.0&amp;type=5" title="Marketing Planning and Operations requires specific Salesforce editions and licenses. Learn about the editions, licenses, and add-ons that provide access, including the add-on for planning agents.">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d37585e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37585e67 ">To create a tactic template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37585e67 ">
              <p><span>Marketing Planning and Operations</span> Leader permission set group</p>
              <p>OR</p>
              <p style="margin-bottom:0;"><span>Marketing Planning and Operations</span> Specialist permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you create a template, make sure that the tactic is active and has at least one linked content item.

The template captures the tactic's setup and linked content as a fixed snapshot. Later edits to the original tactic don't change it. It also carries the tactic's compliance controls as definitions, but not related records such as tasks.

1. From the navigation menu of the Marketing Planning & Operations app, click **Marketing Tactics**.
    
    The ability to create a template from a tactic is only available within the Marketing Planning & Operations app.
2. Open the tactic that you want to reuse.
3. On the highlights panel, click **Create Tactic Template**.
4. Click **Create**.

This action creates and activates the template.

#### See Also

- [_Salesforce Help:_ Reuse Marketing Tactics with Templates](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_tactics_templates.htm&release=264.0.0&type=5 "A marketing tactic template is a reusable snapshot of a proven tactic. Teams publish a tactic as a template and build new tactics from it, so recurring work stays fast and consistent.")