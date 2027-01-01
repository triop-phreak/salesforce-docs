---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36b2d384df8f5ca0fc8e13d1b522e214f4388334f792238c7effc4bd6455211d
title: Use Record Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/recordtypes_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.recordtypes_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb19e8da083d7c7e5357abdc68cf8ca461b23ccb8c4a92ede1f10d74825414f1
description: Here’s an example of how record types can work in your org. Let’s say you have two sales divisions, Hardware and Consulting, and only your Consulting division receives leads through seminars. You can choose to display the Seminar contact lead source for the Consulting division only.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Use Record Types

Here’s an example of how record types can work in your org. Let’s say you have two sales divisions, Hardware and Consulting, and only your Consulting division receives leads through seminars. You can choose to display the Seminar contact lead source for the Consulting division only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62297e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62297e75 ">To create or change record types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62297e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Manage your master picklists.
    
    Define a list of contact Lead Source picklist values that contains all the values used by both the Hardware and Consulting divisions, including Seminar.
2. Create record types.
    
    Create two contact record types: one called Hardware and another called Consulting. This step includes adding master picklist values to the record types.
3. Add record types to profiles.
    
    Add the Hardware record type to the profiles for all users in the Hardware sales division. Add the Consulting record type to the profiles of all users in the Consulting sales division.
4. Set personal options for the record types.
    
    Let users of both the Hardware and Consulting sales divisions bypass the prompt that asks them to select a record type when creating a contact. If you have users that create contact records for both sales divisions, they can customize their personal settings to always prompt them to select a record type.

#### See Also

- [Considerations for Creating and Updating Record Types and Picklists](https://help.salesforce.com/s/articleView?id=platform.customize_recordtype_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with record types and business process picklists.")
- [Tailor Business Processes to Different Record Types Users](https://help.salesforce.com/s/articleView?id=platform.customize_recordtype.htm&release=264.0.0&type=5 "Record types let you offer different business processes, picklist values, and page layouts to different users. You can create record types to differentiate your regular sales deals from your professional services engagements, offering different picklist values for each. Or you can display different page layouts for your customer support cases versus your billing cases.")