---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a418413259a7208cf152dd94fb83317caab4c5d464c013fda8cb0bbf234d924f
title: Disable Updates to the Primary Contact Field on Accounts in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_disable_primary_contact_id.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_disable_primary_contact_id.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f648ea182ad48949474156d4b399ed8a6c62a196c7a7d5106b1afff66cf5e35d
description: Use the Disable Primary Contact ID setting to remove the use of the Primary Contact field in Financial Services Cloud orgs.
products:
  - Financial Services
release: "264"
---
# Disable Updates to the Primary Contact Field on Accounts in Financial Services Cloud

Use the Disable Primary Contact ID setting to remove the use of the Primary Contact field in Financial Services Cloud orgs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d288105e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d288105e78 ">To manage, create, edit, and delete custom settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d288105e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Primary Contact is a custom field used in Financial Services Cloud’s older individual model to connect an account and a contact record. Financial Services Cloud’s newer person account model uses the Person Contact field. However, some UI components and all triggers related to the concept of a client—such as account, contact, opportunity, and lead triggers—still reference Primary Contact. Removing these dependencies can cause these results:

- Slower data conversion speed for large volumes of data due to the trigger logic execution.
- Slower data upload speed due to Primary Contact set in the trigger.
- Slower system updates because Primary Contact is updated in asynchronous mode. Apex waits for the asynchronous transaction to complete before it executes any Primary Contact-based custom logic.
- Slower creation of records with lookups to accounts in Financial Services Cloud because the lookup causes Primary Contact to refresh in an asynchronous job.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important

If your business logic, page layouts, or trigger code refer to PrimaryContact\_\_c, don’t use the Disable Primary Contact ID setting.

To avoid data inconsistencies in the PrimaryContact\_\_c field, don’t deselect Disable Primary Contact ID after you’ve selected it.

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. In the Custom Settings list, click **Manage** next to Industries Settings.
3. Click **Edit** next to Disable Primary Contact ID.
4. To stop updating Primary Contact ID, select **Disable**.
5. Save your changes.