---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cca8f61b38b56a6a9f21852c900cc51e4c5ff43d86a0eff0cfe7dd4ac69c494a
title: Create a Mobile Signature Lightning Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_task_admin_create_signature_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_task_admin_create_signature_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d25ad9b0cc1481b05059b7fcb6dc349e66da8cfcbefd676fc1ce3141766b41f3
description: Create a Signature Task record page for inspectors to use to capture a signature on a mobile device at the end of an inspection visit.
products:
  - Public Sector
release: "264"
---
# Create a Mobile Signature Lightning Record Page

Create a Signature Task record page for inspectors to use to capture a signature on a mobile device at the end of an inspection visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36608e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36608e60 ">To create Lightning pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36608e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. Click **New**, select **Record Page**, and then click **Next**.
3. Enter a descriptive label. For example, enter Inspector Signature Task Page.
4. For Object, search for and select **Signature Task**.
5. Click **Next**.
6. Select a page template that’s supported on phone and tablet. For example, select **Header and One Region**.
7. Click **Done**.
8. Drag the **Record Signature** component to the page canvas.
9. In the properties pane, for Acknowledgment Text, enter the text that the signer affirms with their signature.
10. Optionally, show the date, time, and signer name on the page.
11. Save and activate the page.