---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e78d0217aa8dcc047e7c8b40d3e008311bf83b357fea17db3151b58d448eebd
title: Configure History Timelines with Insurance History LWC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_history_timelines_with_insurance_history_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_history_timelines_with_insurance_history_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08bb2005bce384e24db03970f68e9b08c729ac1a0f771723b987c4849e541986
description: You can configure the Insurance History Lightning web component (LWC) to display a timeline of quote, claim, or policy activity in a single, chronological feed that's easy to scan and drill into. See essential activity at a glance and expand content like notes and emails to dive into more detail.
products:
  - Insurance
release: "264"
---
# Configure History Timelines with Insurance History LWC

You can configure the Insurance History Lightning web component (LWC) to display a timeline of quote, claim, or policy activity in a single, chronological feed that's easy to scan and drill into. See essential activity at a glance and expand content like notes and emails to dive into more detail.

With a compact History timeline, you can:

- Simplify daily CSR tasks or support detailed file reviews and audits.
- Easily access quote, claim, or policy content including emails and approvals, with deeper details and related work tasks just a click away.
- Gain an understanding of the quote, claim, or policy lifecycle with readily available information on key events such as assignments, payments, status changes, and more.

![Claim History timeline example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_history.png)

1. Click buttons to expand or collapse details ![The expand or collapse icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_icon_expandcollapse.png), refresh data ![The refresh icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_icon_refresh.png), and filter for activity that interests you most ![The filter icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_icon_filter.png).
2. Click related records to drill into them.
3. See who did what, when. The most recent activity appears first.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Your org includes a [DataPack for building a History tab for claims](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_insurance_history_with_claim_history_lwc_datapack_620180.htm&release=264.0.0&type=5 "You can configure the Insurance History Lightning web component to create a cohesive view of all things happening with a claim. A DataPack included with your org gets you started. It has story object configuration that brings essential content into a Claim History tab out of the box."). But you can use the Insurance History LWC for other objects in a Salesforce managed package extension, and then incorporate a History tab into records such as policies and quotes.

## How to Configure a History Timeline

Your History timeline configuration can reference objects such as tasks, emails, and events directly through the Insurance History story object. You can also reference an Apex class for more complex objects like notes, documents (different versions of content), and approvals (process instance steps).

Here's an example of a story object setting that references an email object directly.

![The Story Object Configuration Detail UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_storyobjconfigdetail_claimemail.png)

Here's an example that references an Apex class.

![The Apex Class reference.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_storyobjconfigdetail_note2_800.png)

Story object settings define these fields on the Insurance History LWC.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d211218e152">
              <p style="margin-bottom:0;">Field</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d211218e158">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d211218e152 ">
              <p style="margin-bottom:0;">
                <kbd>Title</kbd>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d211218e158 ">
              <p>Required</p>
              <p>The first line in the History item. If Title
                returns a record ID, it appears as a link so that you can drill into record
                details.</p>
              <p style="margin-bottom:0;">If Title isn't defined or if it returns a null value,
                History shows the object name as the Title (for example, simply
                <strong class="uicontrol">Task</strong>).
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d211218e152 ">
              <p style="margin-bottom:0;">
                <kbd>Title_Highlight</kbd>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d211218e158 ">
              <p style="margin-bottom:0;">A short text field that appears right after Title. You can use it to
                provide context or guidance (for example, "For your approval"). It remains
                visible even in collapsed view.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d211218e152 ">
              <p style="margin-bottom:0;">
                <kbd>Subtitle</kbd>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d211218e158 ">
              <p>A long, untrimmed, richly formatted text field. It's used for comments
                and descriptions.</p>
              <p style="margin-bottom:0;">Use <kbd>Subtitle</kbd> or
                <kbd>Detail</kbd> in a story object setting, not both.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d211218e152 ">
              <p style="margin-bottom:0;">
                <kbd>Detail</kbd>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d211218e158 ">
              <p>A long, trimmed, richly formatted text field. It's for data that can be
                truncated within a History line item.</p>
              <p style="margin-bottom:0;" id="insurance_configure_history_timelines_with_insurance_history_lwc__uuid-6d5f779b-46b1-d1af-0173-dd9cb0d214ff_para-idm3303247554252794"><a name="insurance_configure_history_timelines_with_insurance_history_lwc__uuid-6d5f779b-46b1-d1af-0173-dd9cb0d214ff_para-idm3303247554252794"><!-- --></a>Use <kbd>Detail</kbd> or <kbd>Subtitle</kbd> in a
                story object setting, not both. </p>
            </td>

          </tr>
        </tbody>
      </table>

Here's how Title (1), Subtitle or Detail (2), and Title\_Highlight (3) appear on a History tab. Use Subtitle to show complete content (recommended), or Detail to truncate content.

![Illustrates how fields in story object settings map to a Claim History timeline](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_historyexpanded.png)

After you decide what to include in your history timeline:

1. [Configure the Story Object for a History Timeline](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_story_object_for_a_history_timeline.htm&release=264.0.0&type=5 "You configure your History timeline by configuring settings on the story object. You can add a new set of data to the story object configuration, or edit an existing one.")
2. [Configure History Tracking Entries](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_history_tracking_entries.htm&release=264.0.0&type=5 "You can track granular details as the quote, claim, or policy evolves through its lifecycle by writing records to the Vlocity Tracking Entry object. Then you can configure this Tracking Entry object in the story object to return results to the History timeline.")
3. [Add the History Tab to Records](https://help.salesforce.com/s/articleView?id=ind.insurance_add_the_history_tab_to_records.htm&release=264.0.0&type=5 "Add the History tab to records to make it available to users.")

- **[Configure the Story Object for a History Timeline](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_story_object_for_a_history_timeline.htm&release=264.0.0&type=5)**  
    You configure your History timeline by configuring settings on the story object. You can add a new set of data to the story object configuration, or edit an existing one.
- **[Configure History Tracking Entries](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_history_tracking_entries.htm&release=264.0.0&type=5)**  
    You can track granular details as the quote, claim, or policy evolves through its lifecycle by writing records to the Vlocity Tracking Entry object. Then you can configure this Tracking Entry object in the story object to return results to the History timeline.
- **[Add the History Tab to Records](https://help.salesforce.com/s/articleView?id=ind.insurance_add_the_history_tab_to_records.htm&release=264.0.0&type=5)**  
    Add the History tab to records to make it available to users.