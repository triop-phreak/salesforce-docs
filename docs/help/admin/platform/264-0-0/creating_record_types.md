---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df5a6f98f528ee1897500c5326cfb4098c71687e8c5173e001cfa24532c9a09f
title: Create Record Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/creating_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b32bcc8d78eaf9ff0f771648f5e62010c315f3b8a45197cadd3411c797871601
description: Before creating record types, include all of the possible record type values in your master list of picklists. The master picklist is a complete list of picklist values that can be used in any record type.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create Record Types

Before creating record types, include all of the possible record type values in your master list of picklists. The master picklist is a complete list of picklist values that can be used in any record type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions, and in <strong>Professional</strong> Edition with the Record Types add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86435e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86435e75 ">To create or change record types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86435e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Record Types isn't part of the base Professional Edition entitlement. To use Record Types in a Professional Edition org, add the Record Types add-on license.

1. From the management settings for the appropriate object, go to Record Types.
2. Click **New**.
3. Select **Master** from the Existing Record Type dropdown list to copy all available picklist values, or choose an existing record type to clone its picklist values.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note When you create a record type without cloning an existing one, the new record type automatically includes the master picklist values for both standard and custom picklists. You can then customize the picklist values for the record type.
4. Enter a Record Type Label that's unique within the object.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)
    
    Important Don’t name your record type Master because it’s reserved for record types.
5. Enter a Record Type Name. The Record Type Name refers to the component when using Metadata API and prevents naming conflicts on package installation in managed packages.
6. For opportunity, case, lead, and solution record types, select a business process to associate with the record type.
7. Enter a description.
8. Select **Active** to activate the record type.
9. Select **Make Available** next to a profile to make the record type available to users with that profile. Select the checkbox in the header row to make it available for all profiles.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)
    
    Tip If each profile is associated with a single record type, users will never be prompted to select a record type when creating records. Users assigned to a record type can still view and edit records associated with record types not enabled for their profiles.
10. For selected profiles, select **Make Default** next to a profile to make it the default record type for users of that profile. Select the checkbox in the header row to make it the default for all profiles.
11. Click **Next**.
12. Choose a page layout option to determine what page layout displays for records with this record type:
    - To apply a single page layout for all profiles, select **Apply one layout to all profiles** and choose the page layout from the dropdown list.
    - To apply different page layouts based on user profiles, select **Apply a different layout for each profile** and choose a page layout for each profile.
13. Click **Save** to edit the values of the standard and custom picklists available for the record type, or click **Save and New** to create another record type.

#### See Also

- [Tailor Business Processes to Different Record Types Users](https://help.salesforce.com/s/articleView?id=platform.customize_recordtype.htm&release=264.0.0&type=5 "Record types let you offer different business processes, picklist values, and page layouts to different users. You can create record types to differentiate your regular sales deals from your professional services engagements, offering different picklist values for each. Or you can display different page layouts for your customer support cases versus your billing cases.")
- [Considerations for Creating and Updating Record Types and Picklists](https://help.salesforce.com/s/articleView?id=platform.customize_recordtype_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with record types and business process picklists.")
- [Limitations for Creating and Updating Record Types and Picklists](https://help.salesforce.com/s/articleView?id=platform.recordtypes_picklists_limitations.htm&release=264.0.0&type=5 "Keep these limitations in mind when working with record types and business process picklists.")