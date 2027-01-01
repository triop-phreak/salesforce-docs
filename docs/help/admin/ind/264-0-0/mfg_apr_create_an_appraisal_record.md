---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e618a8e8f0fc6b3cd6e5483b5e44a018d81ea5cca706c558bd4380873bddc42
title: Create Appraisals in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_apr_create_an_appraisal_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_apr_create_an_appraisal_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2feda6878f0c4a2cf3a945f8d3b810c114c025ac167904b2e31e4923da8e957b
description: Sales reps can quickly capture high-level details for asset appraisals to streamline the trade-in process and improve quote accuracy. Create appraisal records to store valuation details for assets, such as vehicles or equipment. You can create an appraisal record from a related Lead, Opportunity, Account, or Case.
products:
  - Manufacturing
release: "264"
---
# Create Appraisals in Manufacturing Cloud

Sales reps can quickly capture high-level details for asset appraisals to streamline the trade-in process and improve quote accuracy. Create appraisal records to store valuation details for assets, such as vehicles or equipment. You can create an appraisal record from a related Lead, Opportunity, Account, or Case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d62070e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62070e75 ">To create Appraisal records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62070e75 ">Manage Appraisals and Valuations</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Appraisals**.
    
    To create an appraisal for a specific customer or deal, navigate to a **Lead**, **Opportunity**, **Account**, or **Case** record, and then click the **Related** tab.
2. On the **Appraisals** related list, click **New**.
3. Specify these details to create an appraisal record:
    
    - Select the **Purpose Type** (for example, Trade-In or Sale).
    - Set the **Validity End Date**.
    - Search for and select the user in the **Appraised By** field.
4. Save your changes.
5. On the Appraisals record page, verify the valuation details are accurate before adding Appraisal Items.