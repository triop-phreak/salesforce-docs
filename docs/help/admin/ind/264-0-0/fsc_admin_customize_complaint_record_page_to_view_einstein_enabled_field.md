---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a90c48b748321c6d25e261eed3621fbc24f7ac023594859546851a9c20705eba
title: Customize Complaint Record Page to View Einstein-Enabled Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_customize_complaint_record_page_to_view_einstein_enabled_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_customize_complaint_record_page_to_view_einstein_enabled_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27814c29bb59c0ecc721e4a61c3d6d0651e23e19c9c8e7f32f4b8e9047277fc9
description: To store the AI-powered summary of the complaint, add the Complaint Summary field to the Complaint record page using the Lightning App Builder.
products:
  - Financial Services
release: "264"
---
# Customize Complaint Record Page to View Einstein-Enabled Field

To store the AI-powered summary of the complaint, add the Complaint Summary field to the Complaint record page using the Lightning App Builder.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d233072e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233072e66 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233072e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. To create a record page for Lightning Experience, from Setup on a record page, select **Edit Page**.
    
    The Lightning App Builder opens.
2. Add the Complaint Summary field to a field section on the Public Complaint record page.
3. Select **Auto Complaint Summarization** as the prompt template.
4. Save your changes, and then activate the page.