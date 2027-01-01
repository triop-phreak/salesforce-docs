---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7c15a118b33c8a8affd3fe09420fa3e5b7329ecdce827804dfa6c3e0695e5c7
title: Add a Custom Displaying Picklist Topic with Existing Fields (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_a_custom_displaying_picklist_topic_with_existing_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_a_custom_displaying_picklist_topic_with_existing_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cd59a27fe25ba2cbd858208c35fad7f1e88ddca07ff95eeecef9542309734b8
description: Associate existing fields in the Location and Subscriber tables with new or additional Displaying picklist topics.
products:
  - Communications
release: "264"
---
# Add a Custom Displaying Picklist Topic with Existing Fields (Managed Package)

Associate existing fields in the Location and Subscriber tables with new or additional Displaying picklist topics.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90099e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90099e81 ">To add topics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90099e81 ">Communications Cloud Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Procedures, and then select **Integration Procedures**.
2. Open the active version of the relevant integration procedure.
    
    For example, ESM\_CustomViewSetup or ESM\_CustomViewSetupForOrder.
3. Go to the step that defines the field mappings for Location and Subscriber.
    - For Classic journey: Go to the CustomQMFieldMapper step.
    - For Guided journey: Go to the GuidedCustomQMFieldMapper step.
4. Within this step's configuration, locate the JSON definition for the field that you want to associate a new topic to.
5. Add your new topic label as a string to the existing topic array for that field definition.
    
    Example: adding Another Topic to the Street Address field's topic array.
    
    ```json
    
          {
          "label": "Street Address",
          "name": "vlocity_cmt_StreetAddress_c",
          "topic": [
          "Serviceability",
          "Address Validation",
          "Another Topic" // Newly added topic association
          ]
          }
    ```
6. Save and activate the integration procedure.