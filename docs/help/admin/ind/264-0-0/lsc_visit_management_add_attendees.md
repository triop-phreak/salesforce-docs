---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dcfb5cb921d8287349aecef9451a3f8f2adf867a71469ebe11ca60bb8982957
title: Add Attendees to Group Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_add_attendees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_add_attendees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa3941a05569d47bf2a11c3715f2f049321da635fd23a0d11c0ae7927aaa48d2
description: Configure the attendees feature so field users can record group interactions by adding multiple healthcare professionals to a single visit.
products:
  - Life Sciences
release: "264"
---
# Add Attendees to Group Visits

Configure the attendees feature so field users can record group interactions by adding multiple healthcare professionals to a single visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d97537e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97537e71 ">Modify visit page layouts and Lightning record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97537e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

When field users add an attendee, Salesforce creates a child visit record linked to the parent visit. The Attendees sidebar on the Visit Engagement page provides suggestions based on shared addresses and account affiliations. The sidebar shows up to 5 accounts that share the visit location address and up to 5 accounts affiliated with the primary account.

To search for attendees by name, field users select **Search All Attendees**. A window opens where field users can find and select multiple attendees to add to the visit.

To open the Attendee Visit Engagement page, field users select **Attendee Visit** in the Attendees section of the parent visit. Field users select the attendee name buttons at the top of the page to switch between attendees without returning to the parent visit. Selecting another attendee saves the current attendee's visit and opens that attendee's page.

Keep these behaviors in mind when managing attendees:

- Users can't change the account on a child visit after you add the attendee. To change the account, remove the attendee and add a new one.
- Removing an attendee deletes the corresponding visit and provider visit records. After users submit a parent visit, the Attendees section is read-only, and they can't remove attendees. Even on unlocked visits, users can't delete child visits that have signatures, samples, or other activity records.
- On the Attendee Visit Engagement page, Samples is available only when the attendee's primary address matches the parent visit address. The comparison uses street, state, and country. It ignores city, postal code, address name, and address type, and it ignores letter case. The text must otherwise be identical. For example, "St" doesn't match "Street." A matching address that isn't the primary address doesn't count. If the addresses don't match, or the attendee has no primary address, Samples is disabled for that attendee. This applies whether the parent visit is for an HCP or an HCO. Product Details, Direct to Practitioners, and Marketing Items aren't affected.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note If Samples is disabled, open the attendee's account and check the primary address. Compare its street, state, and country with the parent visit address. Correct the primary address, or select the correct address on the parent visit, and then open the attendee visit again.
- On the Life Sciences Cloud mobile app, product detailing is copied from the parent visit to participant child visits only when the visit is submitted, not when it's saved. If a group visit is saved but not submitted, the child visits have no product detailing, and syncing doesn't add any. If a child visit already has product detailing, product detailing isn't copied to that child visit. To copy product detailing to child visits that don't have any, submit the visit and then sync.
- When users delete a parent visit, Salesforce automatically deletes all child visits without showing a warning or confirmation message. Two conditions block parent visit deletion and show an error message:
    - The parent visit has a status of Completed.
    - Any child visit in the group has a signature.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important In Life Sciences Customer Engagement on the desktop site, instruct your field users to add attendees from the Visit Engagement page by using Edit Visit.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Users who open an attendee visit or save a visit on the desktop site need Read access to certain fields on the Product Disbursement and Production Batch objects. Without it, the visit can't be saved. See [Field Access Required to Save a Visit](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_visit_engagement_page.htm&release=264.0.0&type=5).

1. From the object management settings for visits, go to **Page Layouts** and edit the layout for your field users.
2. Add the **Child Visits** related list to the layout.
    
    Adding this related list enables the Attendees sidebar menu on the Visit Engagement page. Keep the Attendees related list for visibility and reference only.
3. From **Setup**, in **Lightning App Builder**, edit the Visit record page.
4. Drag the **Related List - Life Sciences** component to the page.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important Don't configure a **New** button on the **Related List - Life Sciences** Attendees component. Selecting the **New** button can create a generic new record rather than adding an attendee in the context of the current visit.
5. In the component properties, configure the related list to show attendees.

To restrict what field users can enter at the attendee level, turn on the **Capture only samples and marketing items per attendee** setting. See [Configure Visit Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_visit_settings.htm&release=264.0.0&type=5 "To customize the visit user experience at the org, user profile, or individual user level, configure the visit settings in the Admin Console.").