---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77ba159df20208b8068859ceac2d769a4cf7065aa90a7e819225abeb4b2f7d2d
title: Best Practices for Integration Activity Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_tips_for_activity_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_tips_for_activity_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 617d84252fbe28b267dda62a73758e9f547f297e93111f756e7ac2854dc6c2f5
description: Sales and Service Cloud activities follow a similar configuration workflow. Consider these tips during configuration.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Best Practices for Integration Activity Fields

Sales and Service Cloud activities follow a similar configuration workflow. Consider these tips during configuration.

- Some objects include more options based on the type of field selected. For example, fields that support a user or a group include an icon that allows you to choose one of these options.
- To use the output of event objects or records created in the journey, select an ID from journey data. Then, select from a list of these objects.
- To update the field with a Marketing Cloud Engagement attribute value, search for the attribute or locate the Marketing Cloud Engagement attribute field containing that value.
- You can use Engagement Contact or Journey Data attribute values, including the object record ID, to update any field. For text fields, you can combine static text and dynamic content.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example For example, to create a task to follow up with a customer, use a static instruction with a dynamic field, like Full Name. When you map the field, the subject line reads `{{Contact_Attribute.”Event Data”.”Full Name”}}` for a customer who is interested in services.

- You can use Assignment Rules to define conditions for how Sales or Service Cloud cases are processed. If you do, map the Owner ID when configuring a Case Activity to ensure that the journey observes assignment rules.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16967e68">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16967e71">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16967e68 ">Assign to Person in the Journey</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16967e71 ">Select this field to update the record of the person who entered the journey. This
              option is useful when the record type changes after journey activation, such as when leads
              convert to contacts after entering the journey.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16967e68 ">Dates</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16967e71 ">When mapping an object activity in a journey to update or create a Sales or Service
              Cloud object record, select a specific date. Or select <strong class="uicontrol">Date Contact Enters
                Activity</strong> and enter a date adjustment. For example, set a task due date for
              three days after an activity in the journey.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16967e68 ">IDs</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16967e71 ">
              <p>ID fields associate a user with the activity, such as Assigned to ID, Name ID, or
                Related To ID. When mapping any ID field, enter digits or letters to find a field or enter
                %%% for a list of options. Some activities include assignment options: </p>
              <ul>
                <li>Assign to the system user.</li>
                <li>When mapping Contact ID, use an extra option to assign to the person in the journey.
                  This option helps when a record originates as an Engagement Subscriber Key and a
                  corresponding Sales Cloud record is created. If you use synchronized data extensions, this
                  process detects if a lead is converted to a contact. It then ensures that the task is
                  related to the correct record. </li>
                <li>Select an ID from journey data. This ID is assigned to the user who created or last
                  modified the campaign member.</li>
              </ul>
              <p style="margin-bottom:0;">Some ID fields have a dropdown to select Contact or Lead and enter the name to select
                the Contact or Lead field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16967e68 ">Picklist</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16967e71 ">Select from a list of fields or map Marketing Cloud Engagement attributes. This list
              can contain up to 100 values. After the list exceeds 100 values, enter your value into a
              text field.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Journey Builder Sales and Service Cloud Best Practices](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_sales_service_cloud_best_practices.htm&release=264.0.0&type=5 "Review these best practices to prevent a Sales or Service Cloud activity from negatively impacting your account. Adhering to these practices can reduce impact on other journeys in your enterprise and improve processing times.")