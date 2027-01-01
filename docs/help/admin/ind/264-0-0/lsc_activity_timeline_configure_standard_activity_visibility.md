---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52cca0945ed82c0a53f2e980fa8210863eddbc48799b48f0af1bd0dd34a824c3
title: Configure Standard Activity Visibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_configure_standard_activity_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_configure_standard_activity_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10235cda8958ae9c0e07f89a54dbfbb72f02f1d9a225c59f06e801438ec9c3bc
description: Ensure users can view and interact with supported engagement activities in the Activity Timeline based on your existing sharing rules and territory configurations.
products:
  - Life Sciences
release: "264"
---
# Configure Standard Activity Visibility

Ensure users can view and interact with supported engagement activities in the Activity Timeline based on your existing sharing rules and territory configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d135626e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135626e68 ">To set up sharing rules and territory configurations</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135626e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Use standard Salesforce sharing when your organization’s security model allows users to access the original activity records. This approach is ideal for teams that collaborate on the same accounts and where data sensitivity can be managed through standard Field-Level Security (FLS).

When you use standard sharing, the Activity Timeline acts as a window into your existing database. Any update to a record, such as a Visit or a Survey Response, is reflected immediately in the timeline.

1. Grant users access to Visits and related records.
    1. From Setup, use the Quick Find box to find and select **Profiles**.
    2. Edit the profiles associated with your users.
    3. Configure the sharing of visit records. For instructions, see [Enable Visit Sharing](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_enable_visit_sharing.htm&type=5&language=en_US).
    4. Grant users access to Visit detail information.
    5. Under Standard Object Permissions, provide View All access to: Product Disbursements and Provider Visits Product Detailings
    6. Alternatively, configure sharing settings for: Product Disbursements and Provider Visits Product Detailings
    7. Save your changes.
2. Ensure Inquiry records are shared across all territories. For instructions, see [Define Sharing Settings for Medical Inquiries](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_define_sharing_settings.htm&type=5&language=en_US).
3. Enable Assessment Task visibility.
    1. Assign users the Life Sciences Key Account Management permission set.
    2. Alternatively, add users or user groups as participants in the related Account Plan.
    3. Ensure automation handlers are enabled so sharing rules apply correctly.
4. Configure Survey Response access.
    1. Grant users Edit access to the associated Survey Invitation record.
    2. For external participants, enable the AllowParticipantViewResponses setting.
5. Enable Life Sciences Email visibility.
    1. Ensure users have access to the Life Sciences Email and the required sharing permissions.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_example.png)

Example A sales rep and a service agent both work on the same Acme Corp account. The Sales Rep records a Visit. Because both users have View access to the Visit object and the specific record, the service agent sees the visit in their timeline and can click into the record to see detailed meeting notes.