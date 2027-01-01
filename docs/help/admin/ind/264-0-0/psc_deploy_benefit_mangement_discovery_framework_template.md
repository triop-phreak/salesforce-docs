---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c6e99529d8d8a66611669a39169d313b29e6e12e569788634a29ff7996297b3
title: Deploy the Benefit Management Discovery Framework Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_deploy_benefit_mangement_discovery_framework_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_deploy_benefit_mangement_discovery_framework_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba1ee41798f2caaeafe84b41b1c1c9ff11394e65ace2dd9e4820736525208605
description: Deploy version 5 or later of the Discovery Framework sample template for benefit management in Public Sector.
products:
  - Public Sector
release: "264"
---
# Deploy the Benefit Management Discovery Framework Template

Deploy version 5 or later of the Discovery Framework sample template for benefit management in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45602e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45602e63 ">To deploy Discovery Framework sample templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45602e63 ">
              <p>Customize Application system permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Industries Assessment permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Enable Discovery Framework.
    1. From Setup, in the Quick Find box, enter Discovery Framework, and then, under Discovery Framework, select **General Settings**.
    2. Enable Enhanced Questions, Import or Export, and Sample Templates.
2. Deploy the benefit management Discovery Framework template.
    1. From Setup, in the Quick Find box, enter Discovery Framework, and then select **Discovery Framework Sample Templates**.
    2. (Optional) To see a list of the assessment questions, Omniscripts, Omnistudio Data Mappers, and Integration Procedures that are included in the template, for Public Sector Benefit Management, click **View Details**.
    3. For Public Sector Benefit Management, click **Deploy**.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)
        
        Important Deploy version 5 (v5) or later of the sample template.
    4. (Optional) To check the progress, go to the **Deployment Status** page in Setup.