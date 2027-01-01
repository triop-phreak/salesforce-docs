---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55d7129860eb76a634d1371ed9885570b98ceda6a39dc6ea91b55dc3c547c05e
title: Resolve Overlapping Data Definitions with Similar Meanings (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_sdm_similarities.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_similarities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 416bc1c085ef3773b9be2ce0b310c6ac8b415a76ae692abf5e72deff43b613ef
description: Improve model clarity by proactively resolving similar definitions that confuse AI agents. The Similar Meanings (Beta) feature uses AI to detect synonyms, acronyms, and semantic overlaps to prevent ambiguity. By analyzing field labels, descriptions, and parent object semantics, the tool identifies when a model contains "two names for one thing" or "the same name for different things"—concepts that often lead to inaccurate agent reasoning. This deep scan allows you to distinguish between closely related fields, helping agents correctly interpret your data and provide more reliable answers.
products:
  - Tableau Next
release: "264"
---
# Resolve Overlapping Data Definitions with Similar Meanings (Beta)

Improve model clarity by proactively resolving similar definitions that confuse AI agents. The Similar Meanings (Beta) feature uses AI to detect synonyms, acronyms, and semantic overlaps to prevent ambiguity. By analyzing field labels, descriptions, and parent object semantics, the tool identifies when a model contains "two names for one thing" or "the same name for different things"—concepts that often lead to inaccurate agent reasoning. This deep scan allows you to distinguish between closely related fields, helping agents correctly interpret your data and provide more reliable answers.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note

Generate a Semantic Model is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

Interact with the Optimize Model panel to manage identified overlaps and improve your model's AI-readiness strength.

## Run an Initial Scan

1. From the assets list, select your semantic model.
2. On the Model tab, click **AI Optimization** and then **Optimize Model**.
3. Follow the UI guidance and click the scan button to begin the analysis.
4. View the **Similar Meanings** card to see the initial summary of the AI scan results.

## Resolve Similar Meanings

1. On the **Similar Meanings** card, click **Review** to see the list of identified similar meanings.
2. Review each identified similar pair.
    
    - Examine the flagged fields to determine if they represent "two names for one thing" (such as ARR vs. Annual Recurring Revenue) or "the same name for different things".
    - Review the **Classification Labels** and **Reason** on each list item for further details on the identified similarity and why the system identified the pair as similar.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_tip.png)
    
    Tip Use the provided reason as an indicator for potential issues and their resolutions.
3. Distinguish the fields by taking one of these actions.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d31347e170-option" id="d31347e174">Clarify Field Label</th><td style="vertical-align:top;" headers="d31347e170-desc d31347e174">Provide a unique and clear display name.</td></tr><tr class=""><th style="vertical-align:top;" headers="d31347e170-option" id="d31347e183">Clarify Field Description</th><td style="vertical-align:top;" headers="d31347e170-desc d31347e183">Provide a distinguishing description, or use the Description Generation feature.</td></tr><tr class=""><th style="vertical-align:top;" headers="d31347e170-option" id="d31347e192">Hide Field</th><td style="vertical-align:top;" headers="d31347e170-desc d31347e192">Set <strong class="uicontrol">Field Visibility</strong> to False to hide the field from analytics dashboards and AI agents.</td></tr><tr class=""><th style="vertical-align:top;" headers="d31347e170-option" id="d31347e204">Remove Field</th><td style="vertical-align:top;" headers="d31347e170-desc d31347e204">Navigate to the full builder properties view to remove the field or update the table definition.</td></tr></tbody></table>
4. Manage your progress by updating the **Status** of each item. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <tbody><tr class="">
              <th style="vertical-align:top;" headers="d31347e221-option" id="d31347e225">Unresolved</th>

              <td style="vertical-align:top;" headers="d31347e221-desc d31347e225">Pairings you haven’t resolved.<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-tip"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_tip.png" alt="Tip"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Tip</span> Filter for unresolved items to focus on pending similar meanings instead of the full
                      list.</div>
                  </div>
                </div>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d31347e221-option" id="d31347e236">Pending Evaluation</th>

              <td style="vertical-align:top;" headers="d31347e221-desc d31347e236">Pairings you have taken action on.</td>

            </tr>
          </tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note We recommend completing the review of all identified similar meanings before initiating another scan.

Limitations

Keep these considerations in mind when using the Similar Meanings feature.

Supported Metadata

- **Field and Object Metadata:** Scans are limited to field and object Display Names and Descriptions. While other properties provide context, the identification process focuses on these two properties due to their significant weight in search algorithms.
- **Logical View Definitions:** System logic does not evaluate implementation details within logical views. The system treats a logical view as a flat object, analyzing only its display name, description, and field definitions.
- **Parameters:** These semantic definitions are not currently scanned for similar meanings.

Model Compatibility

- **PDS-Based Models:** The tool scans PDS-based models for similar meanings, but users can only edit the Description and Field Visibility to distinguish between fields.
- **Extended Models:** Similar meanings are not supported for extended models. Neither base nor extended objects are included in the scan.

Results and Reasoning

- **Clusters:** If more than two fields are similar, the system may surface multiple pairs of similar meanings within the same cluster.
- **Hierarchies:** Fields representing a hierarchy (such as Category Level 1 and Category Level 2) can sometimes be flagged as similar meanings. To help the agent distinguish between these levels, provide clear descriptions, including examples of the values each level represents.