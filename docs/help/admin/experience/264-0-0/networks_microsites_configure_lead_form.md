---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80f84be8624f9e36f8e49fa04c206d0fb50df8b945cbb989a86eda005fbdbffe
title: Capture Visitor Information with the Lead Form Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_microsites_configure_lead_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_microsites_configure_lead_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a23e00176dbe92cbc03f246fb06e15886301337ff652951c801f1d50d60a36ae
description: After you finish setting up your Guest User profile and configuring the correct object access, navigate to Experience Builder to configure the Lead Form component.
products:
  - Experiences
release: "264"
---
# Capture Visitor Information with the Lead Form Component

After you finish setting up your Guest User profile and configuring the correct object access, navigate to Experience Builder to configure the Lead Form component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16204e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16204e64 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16204e64 ">
              <ul>
                <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member
                  of the site<p>OR</p>
                </li>

                <li>View Setup and Configuration AND be a member of the site AND have appropriate
                  <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From your Experience Builder canvas, select the Lead Form component.
2. Decide which fields you want displayed on your form.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note
    
    There are several required fields on the Lead object, including Last Name and Company. If you don’t want to display these fields on your form, uncheck **Show field** and enter a default value.
3. Choose to display standard fields, like Last Name, and add other Lead fields using the Custom Field sections.
4. To gather information from the form without displaying the field, use a custom field and under **Select an Input Type**, choose **Hidden**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note We strongly recommend that you avoid collecting and storing sensitive information in a hidden field. It’s possible for users to intercept and potentially change field information during data transfer.

**Limitations and Behavior**

- Keep in mind the possible scale of your use case. Microsites have an upper limit of 12,000 concurrent lead form submissions per minute. If you’re worried about exceeding this limit, reach out to your account executive.
- The **Show Field** option determines whether a field displays on, and collects information from, the form. In contrast, hidden fields allow you to hide a field but still capture data. If you select **Hidden**, the form ignores **Show field** and hides the field.
- Hidden fields capture the default value, unless you map to a standard field that exists on the form, such as Email. If you map to an existing field with a hidden field and another standard field, the visitor entered data is collected and the default value is ignored.
- If multiple custom fields map to the same field on the Lead object, the last field collected is the field that is stored in the record. To avoid confusion, we recommend mapping each custom field to a unique field on the Lead object.
- Certain default values require specific formatting. If you plan to map a custom field to a date, dateTime, multiple picklists, or reference field, use these formatting instructions.
    - Date: 2020-09-07
    - DateTime: 2020-09-07T00:00:00Z
    - MultiplePicklist: A;B;C
    - Reference: Valid ID