---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8db4888d43667538a2d2cb1a2a41043f2563734b143e48d2cec75217a5bc0a0
title: Update the URL Path Name
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_update_the_url_path_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_update_the_url_path_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 510fa37f896aec770ebe3a9fec7651e348c8aea0c99262f622e49414e72c42e8
description: Add the URL Path Name of your Experience Cloud portal in the Service Requests component to give your portal users access to view the details of their service requests.
products:
  - Financial Services
release: "264"
---
# Update the URL Path Name

Add the URL Path Name of your Experience Cloud portal in the Service Requests component to give your portal users access to view the details of their service requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, and Unlimited editions where Financial Services Cloud license is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d190667e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190667e54 ">To customize a Financial Services Client Portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190667e54 ">
              <p>Be a member of the portal AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the portal AND View Setup and Configuration AND an Experience Cloud admin,
                publisher, or builder in that portal</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Next to your Experience Cloud portal, click **Builder**.
3. Click **Service Requests**.
4. In the Service Requests dialog, for URL Path Name, enter the URL name that you entered when configuring the Financial Services Client Portal. For example, MyBank.
5. Confirm that the Community Page Name is **my-requests**.
6. Click **Preview**.
7. Click the **My Requests** page.
8. Click **Back to Builder**.
9. Under My Requests, click **Service Requests** and enter the URL Path Name.
10. Confirm that the Community Page Name is **my-requests**.
11. Preview and publish your changes.