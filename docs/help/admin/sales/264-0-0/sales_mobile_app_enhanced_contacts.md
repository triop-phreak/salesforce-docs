---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af3c8698bc9e85356fac3297f47960a960ce66a506c826879ed1cdd2c75c263b
title: Use Enhanced Contacts in Seller-Focused Mobile Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_mobile_app_enhanced_contacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_mobile_app_enhanced_contacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd1bcfc756bef0b72676ac576f87d37bf6cfcd1979e2ff38f2304a54cbd84982
description: Connecting with people is one of the most crucial parts of the job, and Seller-Focused Mobile Experience makes contacting the right person easy when you're on-the-go.
products:
  - Sales Cloud
  - Mobile App
release: "264"
---
# Use Enhanced Contacts in Seller-Focused Mobile Experience

Connecting with people is one of the most crucial parts of the job, and Seller-Focused Mobile Experience makes contacting the right person easy when you're on-the-go.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Mobile App for Android and iOS on phones and tablets in all editions, except <strong>Database.com</strong>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1807e55">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1807e55 ">To use Seller-Focused Mobile Experience</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1807e55 ">Salesforce Mobile App: Native Seller Experience</td>

        </tr>
      </tbody>
    </table>

You are prompted to enable Enhanced Contacts when you log in to the mobile app for the first time.

![The enable Enhanced Contacts dialog box](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_mobile_app-264-0-0-production-enus/8da02f29-7456-4c66-aa4e-a3760c94ff13/sales_mobile_app/images/enhanced_contacts_enable.png)

See just the contacts you want in the Grow Relationships card. To filter the results you see in the card, tap **Recently Viewed**, **My Contacts**, or **My Team’s Contacts**.

![The contact card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_mobile_app-264-0-0-production-enus/8da02f29-7456-4c66-aa4e-a3760c94ff13/sales_mobile_app/images/grow_relationships1.png)

To call a contact or send an email, swipe the contact to the left.

![a contact, swiped, exposing options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_mobile_app-264-0-0-production-enus/8da02f29-7456-4c66-aa4e-a3760c94ff13/sales_mobile_app/images/contact_swipe.png)

Tapping the three dot menu icon gives you more options, like logging a call, or creating a task or event. If you have custom quick actions configured, you see those here, too.

![Available actions when swiping on a contact](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_mobile_app-264-0-0-production-enus/8da02f29-7456-4c66-aa4e-a3760c94ff13/sales_mobile_app/images/15_swipe_more.png)

To see all of your contacts and access other options, tap **View Contacts** on the Grow Relationships card on the home screen.

![all contacts, including lists. Add contact button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_mobile_app-264-0-0-production-enus/8da02f29-7456-4c66-aa4e-a3760c94ff13/sales_mobile_app/images/contact3.png)

Add contacts by tapping the plus icon. Manually add a contact, import contacts from your mobile device, or scan a business card, and follow the prompts.

![The add contact screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_mobile_app-264-0-0-production-enus/8da02f29-7456-4c66-aa4e-a3760c94ff13/sales_mobile_app/images/add_contact.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_mobile_app-264-0-0-production-enus/8da02f29-7456-4c66-aa4e-a3760c94ff13/images/icon_note.png)

Note Importing contacts from your device might require allowing Salesforce the permission to access to your contacts. Follow on-screen instructions if prompted.

**Scan a Business Card**

When you scan a business card in Enhanced Contacts, Salesforce maps the text on the card to standard contact fields.

The business card scanner attempts to populate the following fields:

- First Name
- Last Name
- Email
- Fax
- Phone, Mobile Phone, Home Phone, Other Phone
- Website
- Address: Street, City, State, and Zip/Postal Code

How address fields are populated depends on whether picklists are enabled:

- **Picklists enabled**: The scanner populates the country field first, as this is required to load the available state values, and then fills in the remaining address fields. If the scanner cannot match the country or state, it leaves those fields blank for manual entry and populates only the mailing street field.
- **Picklists disabled**: The scanner attempts to parse and populate Street, City, State, and Zip/Postal Code. If it is unable to, it falls back to placing the full address in the mailing street field.

You can view contact lists. To see the contacts in the list, or to see all of your lists, tap **View All Lists**. Lists are view-only in Seller-Focused Mobile Experience.

You can see a caller's contact information when they call you. To enable Salesforce Caller ID, either follow the instruction when prompted, or enable in your device's call identification settings.

![The caller ID screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_mobile_app-264-0-0-production-enus/8da02f29-7456-4c66-aa4e-a3760c94ff13/sales_mobile_app/images/caller_id.png)

You can stop using Enhanced Contacts by tapping the **Return to Legacy Contacts** toggle at the bottom of the contact tab in the Sales Mobile app (not Seller-Focused Mobile Experience).