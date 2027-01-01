---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf56a1dba688ba28b0c1efe86b0fbfaedb9110b48cad764d36995b7b9562a79f
title: Create Custom Labels for Activity Timeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_create_custom_labels_for_timeline_text.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_create_custom_labels_for_timeline_text.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 961161fc9e2c98f2cb72d6baaddc04ed28b2fdb11c1d885419ddc56bbbf090a9
description: Create custom labels to define the text displayed in activity headers, prefixes, and links across the Activity Timeline and Calendar views.
products:
  - Life Sciences
release: "264"
---
# Create Custom Labels for Activity Timeline

Create custom labels to define the text displayed in activity headers, prefixes, and links across the Activity Timeline and Calendar views.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40083e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40083e66 ">To create custom labels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40083e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Custom Labels**.
2. Click **New Custom Label**.
3. Enter a short description, name, and value for the custom label.
4. Save your changes.
5. Repeat steps 1 to 4 for each custom label listed in the table below.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40083e139">task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40083e142">related admin console setting</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="task" class="slds-cell-wrap" style="vertical-align:top;" headers="d40083e139 ">
              <p dir="ltr">Create a custom label to include the text for the header of each activity. </p>
              <p style="margin-bottom:0;" dir="ltr">For example, The visit was planned.</p>
            </td>

            <td data-label="related admin console setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d40083e142 ">Activity Header Custom Label<a name="lsc_activity_timeline_create_custom_labels_for_timeline_text__image_mjd_vwv_lgc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:300px;margin-bottom:0;" id="lsc_activity_timeline_create_custom_labels_for_timeline_text__image_mjd_vwv_lgc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_activity_timeline_header.png" alt="The activity header custom label."></span></td>

          </tr>
          <tr class="">
            <td data-label="task" class="slds-cell-wrap" style="vertical-align:top;" headers="d40083e139 ">
              <p dir="ltr">Create a custom label to include the prefix text for the body of the
                activity.</p>
              <p style="margin-bottom:0;" dir="ltr">For example, Don’t forget to.</p>
            </td>

            <td data-label="related admin console setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d40083e142 ">Prefix Text for Body<a name="lsc_activity_timeline_create_custom_labels_for_timeline_text__image_sjy_3ps_mgc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:300px;margin-bottom:0;" id="lsc_activity_timeline_create_custom_labels_for_timeline_text__image_sjy_3ps_mgc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_activity_timeline_body.png" alt="The prefix text for body."></span></td>

          </tr>
          <tr class="">
            <td data-label="task" class="slds-cell-wrap" style="vertical-align:top;" headers="d40083e139 ">
              <p dir="ltr">Create a custom label to include the link text for the body. This text
                generates a clickable URL link to the corresponding activity record.</p>
              <p style="margin-bottom:0;" dir="ltr">For example, Go To Visit.</p>
            </td>

            <td data-label="related admin console setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d40083e142 ">Link Text for Body<a name="lsc_activity_timeline_create_custom_labels_for_timeline_text__image_udc_jps_mgc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:300px;margin-bottom:0;" id="lsc_activity_timeline_create_custom_labels_for_timeline_text__image_udc_jps_mgc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_activity_timeline_linktext.png" alt="The link text for body."></span></td>

          </tr>
          <tr class="">
            <td data-label="task" class="slds-cell-wrap" style="vertical-align:top;" headers="d40083e139 ">Create a custom label to include the text for the header of each rolled-up
              activity.</td>

            <td data-label="related admin console setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d40083e142 ">Rolled-Up Activity Header Custom Label</td>

          </tr>
        </tbody>
      </table>