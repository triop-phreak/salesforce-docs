---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72f015c9a325412241e64836aa78dc138041c6f2f3d445454c5904427413bddc
title: How to Answer Service Analytics Custom Wizard Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_service_analytics_wizard_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_analytics_wizard_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33f114079bf28cc4931e5a897d00a689d181fa7beed1e32d0e7300cf1bc8244f
description: After you add features to Service Analytics, the custom version of the configuration wizard asks you a series of questions about your data. Follow these general guidelines, and the specifics that follow, to get the best result.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# How to Answer Service Analytics Custom Wizard Questions

After you add features to Service Analytics, the custom version of the configuration wizard asks you a series of questions about your data. Follow these general guidelines, and the specifics that follow, to get the best result.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d203311e34">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d203311e34 ">To create and manage CRM Analytics apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d203311e34 ">Manage CRM Analytics Templated Apps</td>


        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d203311e34 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d203311e34 ">Edit CRM Analytics Dataflows</td>

        </tr>
      </tbody>
    </table>

- Most questions provide answers in pick lists of fields from Salesforce objects. The lists include standard Salesforce fields and custom fields you’ve set up on an object. Answer these questions by selecting from the fields shown. Most questions of this type let you choose only one field, and some let you choose multiple fields.
- You can choose a field from an object only one time. After you select a field, it’s no longer available as an answer to other questions.
- Other questions are yes/no (Boolean), provide a set of options, or require you to enter text.
- Questions marked with an asterisk (\*) require answers.
- Default answers result in a useful set of dashboards. If you’re not sure what to select, use the answer that’s preselected. Some questions do not have preselected answers. In those cases, Service Analytics reminds you to make a selection.
- You can only control parts of the app with wizard settings, such as filters and widgets. We built the app to provide immediate value without much work on your part.
- Only some answers make sense given the question’s context. The questions often contain many fields, but only some make sense for your app. For example, it’s unlikely that you filter Accounts data by Photo URL, even though the Accounts object includes a Photo URL field.

## Case Metrics Questions, Service Analytics Custom Wizard Step 4 of 6

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note This page is labeled _Step 4 of 6_, even though it’s the first page of questions you see after you select custom create. This step is the fourth of six for creating Service Analytics with the custom option.

- Question 1, optional: Asks you to indicate the primary field you use in Salesforce to track case duration, if any. If you don’t track case duration, Service Analytics uses its own formula to calculate case duration based on the date a case was opened and closed. If the case is still open, it uses today’s date as part of the calculation. Allows only a single selection. If you add business hours to the app, Service Analytics includes a business hours case duration calculation. See [Use the Service Analytics Wizard Custom Create Option.](https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_analytics_wizard_custom.htm&release=264.0.0&type=5 "Custom app creation gives you fine-grained control over Service Analytics features and data.")
- Question 2, optional: Asks if you use other (secondary) fields related to case duration. You can select multiple fields, for example, **Duration with customer** and **Duration with agent**.
- Question 3, optional: Asks you to select the field you use to track SLA compliance. Typically, you track SLA compliance with a custom formula field on the Cases object or the standard Milestone Status field. (Milestone Status field values include compliant, open violation, and closed Violation). If you track SLA compliance using a Boolean custom formula field, you can’t select that field from the wizard. In that case, do the following: Select any field and then manually edit the dataflow to include the Boolean field. Then, find and replace the field name in Service Analytics dashboard JSON (see [Analytics Dashboard JSON Reference](https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/)).
- Question 4, optional: Asks you to select the field you use to record that a case is resolved on first contact. You typically track first contact resolution using a Boolean custom formula field on the Cases object or the standard Closed when Created (IsClosedOnCreate) field.
- Question 5, optional: Asks if you want to include other Cases object metrics in your app. Choose a numeric field.