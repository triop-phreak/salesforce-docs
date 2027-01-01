---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eca39debc38b511a09dabf3d685ba91d874072e03e716185510c75abc6255638
title: Add a Merge Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_point_decision_add_merge_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_point_decision_add_merge_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f3cffe6acf4e0eca3b7598a018c8e91f2b8d5daa23efb836f50f0371a6917e4
description: To include profile data in personalization decision text, use merge fields.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Add a Merge Field

To include profile data in personalization decision text, use merge fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21544e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21544e38 ">To add merge fields to personalization decisions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21544e38 ">
              <p>Create and Edit <span>Personalization Points</span></p>
              <p style="margin-bottom:0;">Create and Edit Personalization Decisions</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, search for and select **Personalization Points**.
2. Open a personalization point.
3. Create or select a personalization decision.
4. On the Decision Configuration tab, click **Add Merge Field** next to a personalization attribute text field.
5. Select an attribute that you want to add as a merge field.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21544e121">Attribute</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21544e124">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d21544e121 ">Direct Attributes</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21544e124 ">Attributes that are defined on the root data model object (DMO) of your
                  profile data graph. The direct attribute that you select relates to a single
                  value.</td>

              </tr>
              <tr class="">
                <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d21544e121 ">Related Attributes</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21544e124 ">
                  <p>Attributes from a related object on the profile data graph. </p>
                  <p style="margin-bottom:0;">Note: One related attribute relates to multiple values. Therefore, when you
                    configure a related attribute, add a sort criteria to determine the values to
                    return.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d21544e121 ">Calculated Insights (CI)</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21544e124 ">
                  <p>Attributes from a calculated insight. </p>
                  <p style="margin-bottom:0;">Note: One calculated insight relates to multiple values. Therefore, when you
                    configure a calculated insight, add a sort criteria to determine the values to
                    return.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d21544e121 ">Segment Memberships</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21544e124 ">
                  <p>List of segment IDs that an individual is a member of. </p>
                  <p style="margin-bottom:0;">Note: If you want the segments to be selectable, add the segment memberships
                    object to your profile data graph and select the segment ID field on the data
                    graph definition.</p>
                </td>

              </tr>
            </tbody>
          </table>
6. Enter an API name for the merge field. The API name is auto-generated for a direct attribute, however you can edit the name if you prefer. Segment memberships have a per-defined API name.
7. Enter the default text that you want to appear in place of the merge field when no attribute value is found.
    
    For example, If you provide “Valued Customer” as a default text for first name, Salesforce Personalization replaces “Dear {first\_name}” with “Dear Valued Customer” if no value is found for the first name. If you don't want any text to appear or if you want to use the available reference template to render segment memberships, leave this field blank.
8. Click **Save**.

- **[Display Segment Membership in Merge Fields (Example)](https://help.salesforce.com/s/articleView?id=mktg.persnl_point_decision_display_seg_membership_in_merge_fields.htm&release=264.0.0&type=5)**  
    To deliver Data 360 segment membership IDs on your website, use merge fields. In this example, we show you how to personalize customer experience by displaying Data 360 segment membership information on your website.