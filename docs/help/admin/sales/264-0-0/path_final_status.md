---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 801265d0f312af595d16af9b40bc7874f6f1bd66158883c53d64fe2eb5a08066
title: Finalize the Path
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/path_final_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.path_final_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1551943fbb3ed9d4d603cd5efa4b5d6a2ddbd50bd87673d5c4e4ccb3cc7a0424
description: Choose the final path step, following the order of the picklist values that the path is based on. Then, add the path to the related record pages.
products:
  - Sales Cloud
release: "264"
---
# Finalize the Path

Choose the final path step, following the order of the picklist values that the path is based on. Then, add the path to the related record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61830e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61830e80 ">To customize the last step of a path:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61830e80 ">
              <p>Modify All Data</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

## Configure the Last Path Step

1. From the Object Manager, go to the management settings for the object that your path is based on and select **Fields and Relationships**.
2. Select the field your path is based on.
3. Find the list of picklist values for the field. For each picklist value that represents completion of the path, verify that the field attribute indicates a closed or completed status.
    
    For most objects, the last step represents a closed stage or status. The field attributes indicating closed or completed status vary by object and field. Here are some examples.
    
      
    | Object | Field | Action |
    | --- | --- | --- |
    | Opportunity | Stage | Select a Type of Closed/Won or Closed/Lost. |
    | Case | Status | Select the Closed option. |
    | Work Order or Work Order Line Item | Status | Select a Status Category of Canceled, Cannot Complete, Completed, or Closed. |
4. Click **Save**.

## Add the Path to the Lightning Record Page

1. Go to a record for the object your path is based on.
2. From Setup, select **Edit Page**.
3. In the search box, enter Path.
4. Drag the Path component onto the record page.
5. Click **Save**.
6. To activate the page, click **Activate**, and then click **Close**.

#### See Also

- [Considerations and Guidelines for Creating Paths](https://help.salesforce.com/s/articleView?id=sales.path_considerations.htm&release=264.0.0&type=5 "Before creating paths for your users, review the considerations and guidelines for paths.")
- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US)