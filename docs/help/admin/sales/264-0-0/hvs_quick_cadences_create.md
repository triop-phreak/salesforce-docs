---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b43a42dc08e56beafa92e1a68fe40982971a0b542b3c305c13ed5106919eee6e
title: Create a Quick Cadence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_quick_cadences_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_quick_cadences_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 813be16533cd0bd590c63f444a9bce316fdf45c9529b0a6a098282d7ad820404
description: Easily remind yourself to reach out to prospects in specific ways with quick cadences. Create a quick cadence to send an email with a specific template or to make a call with a call script. To add the task to your Work Queue and To Do List, assign the quick cadence to a lead, contact, or person account.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Create a Quick Cadence

Easily remind yourself to reach out to prospects in specific ways with quick cadences. Create a quick cadence to send an email with a specific template or to make a call with a call script. To add the task to your Work Queue and To Do List, assign the quick cadence to a lead, contact, or person account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud and included in <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Sales Engagement with Sales Cloud, in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service Cloud and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79952e90">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79952e90 ">To create quick cadences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79952e90 ">
              <p>Sales Engagement User AND Sales Engagement Quick Cadence Creator</p>
              <p>OR</p>
              <p>Sales
                Engagement User Included AND Sales Engagement Quick Cadence Creator</p>
              <p>OR</p>
              <p>Sales
                Engagement Cadence Creator</p>
              <p>OR</p>
              <p>Sales Engagement Cadence Creator
                Included</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Sales Engagement Basic</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Cadences tab of the Sales Engagement app, click **New Cadence**.
2. Under Quick Cadence, select the type of outreach you want to include.
    
    ![The quick cadence creation screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/high_velocity_sales/se_quick_cadence1.png)
3. Provide the details for the outreach. For example, enter a name, description, and optional template for an email.
    
    ![The details screen for an email quick cadence.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/high_velocity_sales/se_quick_cadence2.png)
4. Choose whether to repeat the quick cadence for assigned targets.
    
    Enter how often to repeat and how many times. You can set the quick cadence to stop repeating when a specific engagement occurs. For example, for a phone call, you can stop repeating when a call results in a meaningful connect.
    
    ![The New Quick Cadence screen with repeat options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/high_velocity_sales/se_quick_cadence_repeat_step.png)
5. Click **Save**.
    
    Your quick cadences are saved in your My Private Cadences folder in the Cadences tab of the Sales Engagement app.
6. Optionally, you can also create an automated action to add targets to the new quick cadence.

When you've created a quick cadence, assign prospects to it by selecting **Add to Cadence** from the Action menu on leads, contacts, and person accounts, or from list views and reports. The outreach task appears in your Work Queue and To Do List so you can follow up later.

You can't view the steps or clone quick cadences.

For a video demonstration of creating a quick cadence, see [How Quick Cadences Help Sellers Automate the Mundane](https://youtu.be/B6gdcbDimwg).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If your Salesforce admin adds a required custom field to the Action Cadence object, you can't create quick cadences. If you see this error, ask your admin to create a validation rule for the custom field instead of setting the field as required.