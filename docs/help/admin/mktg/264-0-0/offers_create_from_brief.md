---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec25e15f895ca94facd10a0d5c11bfbe4a139e336a649d70dc3cdbd328fa759b
title: Create a Promotion or Offer from a Brief with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/offers_create_from_brief.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.offers_create_from_brief.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de538f8ea64dfc914ec8275119dcfa020b2033ef16e6dca109b84cfa7a9dc01b
description: Instead of building a promotion or offer from scratch in the Offer Console, marketing managers can capture their goals, eligibility criteria, and reward details in a promotion brief or offer brief, and then use Agentforce to turn that brief into a live promotion or offer.
products:
  - Marketing
release: "264"
---
# Create a Promotion or Offer from a Brief with Agentforce

Instead of building a promotion or offer from scratch in the Offer Console, marketing managers can capture their goals, eligibility criteria, and reward details in a promotion brief or offer brief, and then use Agentforce to turn that brief into a live promotion or offer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Agentforce, Real-Time Offer Management, and Data Cloud.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d3681e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3681e69 ">To view and create briefs</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3681e69 ">Access Brief</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3681e69 ">To edit briefs</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3681e69 ">Access Brief AND Manage Briefs</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3681e69 ">To create promotions and offers from a brief</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3681e69 ">Promotion Designer or Offer Designer</td>

          </tr>
        </tbody>
      </table>

Before marketing managers can use this workflow, admins must complete the setup in [Set Up Agentforce for Real-Time Offer Management](https://help.salesforce.com/s/articleView?id=mktg.rtom_set_up_agentforce.htm&language=en_US) and assign the permission sets in [Assign Permission Sets to Work with Agentforce in Real-Time Offer Management](https://help.salesforce.com/s/articleView?id=mktg.rtom_assign_agentforce_permission_sets.htm&language=en_US).

In Agent Builder, admins must add the Brief Preview, Offer Management: Brief Generation, Offer Save, Promotion With Buy X Rule, and Promotion With Spend X Rule topics to the agent. The agent can recognize the prompts in this workflow and run the appropriate actions only after these topics are added.

A brief's Status field changes from Draft to Converted after you create a promotion or offer from it.

1. From the Real-Time Offer Management console app, open the Planning tab and click **Briefs**.
2. Click **New** and set the brief's usage type to **Promotion** or **Offer**.
    
    If you already have a promotion brief or offer brief, open it instead of creating a new one.
3. Fill in the brief details, such as the name, description, promotion or offer name, start and end dates, eligibility criteria, and reward, then save the brief.
    
    If this brief is derived from another brief, use the Related Brief field to link it. If the promotion or offer should be based on an existing record, add it as a reference record on the brief.
    
    To change a saved brief, edit its fields directly, or launch Agentforce from the brief and describe the change. For example, enter Update this brief; give 10% off instead of 20%. The agent proposes the revised brief. To apply the changes, click **Update Brief** or enter Update the brief. If details are missing, the agent asks you for them first. See [Agent Topics for Promotion and Offer Briefs](https://help.salesforce.com/s/articleView?id=mktg.offers_agent_topic_promotion_offer_brief.htm&release=264.0.0&type=5 "Use the Brief Preview, Offer Management: Brief Generation, and Offer Save topics to draft and edit briefs, preview promotions and offers, and create offers from approved previews.").
4. From the brief record, launch Agentforce.
5. Ask the agent to generate a preview from the brief.
    
    For example, enter Draft a promotion from this brief or Draft an offer preview from this brief. See [Agent Topics for Promotion and Offer Briefs](https://help.salesforce.com/s/articleView?id=mktg.offers_agent_topic_promotion_offer_brief.htm&release=264.0.0&type=5 "Use the Brief Preview, Offer Management: Brief Generation, and Offer Save topics to draft and edit briefs, preview promotions and offers, and create offers from approved previews.") for more example utterances.
    
    The agent drafts a promotion or offer based on the details in the brief and displays it on the Deliverable Preview tab of the brief record.
6. Review the generated preview, and ask the agent to make changes if necessary.
7. Click the save button in the preview screen to save the promotion or offer preview.
8. The new promotion or offer is linked back to the brief as a reference record and appears in the Related tab of the brief record. The brief's status changes to Converted.

Open the new promotion or offer from the brief's related list to configure any remaining details, such as approval settings, that aren't captured on the brief.