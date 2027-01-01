---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaed96a4ee36b8c01986a6d9b56686157a491e540efce5c6566786088a0c2486
title: Create a Small Group Quote in the Group Benefits App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_group_benefits_app_small_group_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_group_benefits_app_small_group_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 499a24993bc40d408cbef3a33b0410fbeb7ea95a52f73b49a7cac387fb944f5c
description: Walk through the steps to upload census data for a small group plan, create a quote, and generate a quote document.
products:
  - Health
release: "264"
---
# Create a Small Group Quote in the Group Benefits App

Walk through the steps to upload census data for a small group plan, create a quote, and generate a quote document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, the Insurance managed package, and the Insurance Industries Extension managed package</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d190392e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190392e66 ">To use the Group Benefits workflows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190392e66 ">Industries Group Benefits User permission set</td>

          </tr>
        </tbody>
      </table>

Your Salesforce admin customizes the Group Benefits app to suit your business requirements, so your small group quote workflow can vary from what we describe.

1. Click the small group quote action in the Action Launcher on the Group Benefits app home page, or from a record page such as an account or opportunity.
    
    Or start the Small Group Quote workflow from a tab on a record page such as an account or opportunity.
    
    Your Salesforce admin can set up the small group workflow on different pages and tabs.
2. Enter a broker related to the quote.
3. Enter the business account that represents the employer offering group insurance. You can select an existing account or create an account.
4. Enter group census information for quoting.
    
    You can enter summary information about the group or you can upload a group census in .csv format.
    
    If you haven’t formatted census data for uploading, click the **Download Template** action to download a spreadsheet template to use for census data uploads.
    
    ![Upload Census step with Download Template action highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_group_benefits_upload_census.png)
    
    After you upload a census, browse through details about group members, dependents, and plan selections. Add, edit, or delete participant data as needed.
    
    ![Upload Census step with uploaded census members](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_group_benefits_census_members.png)
5. Select insurance plans.
    1. Apply filters to narrow the list of plans by type and subtype.
    2. Configure attributes for each plan.
    3. Add or remove plans from your cart.
6. Review selected plans.
7. After the quote is created, select options to generate a quote document, view the account record, or view the quote record.
    
    Find the quote document in .pdf and .docx format in the quote record, in the Files related list.