---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88ea3d3ad6782521df83ff5ef12ff7c93796a519d4374942492ffd7fe1736478
title: Add Complaint Summary Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_add_complaint_summary_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_complaint_summary_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5152c61879aace061fd34bffa4085422ee98ab318ab36b2d6e1477e302ef9b66
description: Customize the Public Complaint page layout by adding the Complaint Summary field to the details section. Add the fields that are required for complaint summary.
products:
  - Financial Services
release: "264"
---
# Add Complaint Summary Field

Customize the Public Complaint page layout by adding the Complaint Summary field to the details section. Add the fields that are required for complaint summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience.</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions where Financial Services
                Cloud and FSC Service Einstein Add-On are enabled.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131692e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131692e66 ">To create and edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131692e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. In the Quick Find box, search for Public Complaint, and then select **Public Complaint**.
3. In the Page Layouts section, click **Public Complaint Layout**.
4. From the Public Complaint Layout menu, select **Fields**.
5. Drag **Complaint Summary** to the Public Complaint Detail section.
6. Save your changes.