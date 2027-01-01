---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dc2f65e2e710eafb373183db8ed06bbc4497523ff3c30c76d38cdb15890600c
title: Identify and Resolve Duplicate Public Health Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_disease_surveillance_resolve_duplicate_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_disease_surveillance_resolve_duplicate_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef6f2642b2bbdacd3e38489f8c5d7b05f2db3351c52af01b504e3962e0a72473
description: Compare the details of potential duplicates of a case record using a table and mark records as duplicates to close the case.
products:
  - Health
release: "264"
---
# Identify and Resolve Duplicate Public Health Cases

Compare the details of potential duplicates of a case record using a table and mark records as duplicates to close the case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                and Data 360</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89645e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89645e68 ">To access Data Model Object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89645e68 ">Data Cloud User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89645e68 ">To access Health Cloud objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89645e68 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Disease Surveillance**.
2. Open a case record page and navigate to the Related tab.
3. Expand the Potential Duplicates section and compare the potential duplicate records identified for the case.
4. To display all the fields, including the fields with similar values across the records, click **Show All Fields** at the bottom of the comparison table.
5. To display only the fields with different values across the records, click **Show Only Differing Fields** at the bottom of the comparison table.
6. Select **Mark as Duplicate** for the case records that you've identified as a duplicate records.
7. Click **Done**.
    
    The status of the case records you marked as duplicate are updated to Closed.