---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed3549b489985eb2bac5fe565a6c99cca0b745791ec92e393c8286eb3bf02cb6
title: Deploy Discovery Framework Sample Template for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_deploy_discovery_framework_sample_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deploy_discovery_framework_sample_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0f7b7718d03c6e72c31331ea4b72a2375c6d1008b6d84851bc547735cc13a7b
description: Build a loan application process by using the Discovery Framework sample template for Digital Origination for Lending. Customize prebuilt components to capture essential data for both secured and unsecured loan applications. The assessment questions within the template integrate into Omnistudio to provide a guided user experience within your custom sites or apps.
products:
  - Financial Services
release: "264"
---
# Deploy Discovery Framework Sample Template for Digital Origination for Lending

Build a loan application process by using the Discovery Framework sample template for Digital Origination for Lending. Customize prebuilt components to capture essential data for both secured and unsecured loan applications. The assessment questions within the template integrate into Omnistudio to provide a guided user experience within your custom sites or apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40074e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40074e68 ">To deploy a Discovery Framework sample template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40074e68 ">
              <p style="margin-bottom:0;" dir="ltr">Digital Lending permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Deploy the prebuilt templates for Digital Origination for Lending that add assessment questions, sample Omniscripts, Integration Procedures, and Data Mappers to your Salesforce org.

1. From Setup, in the Quick Find box, enter Discovery Framework, and then under Discovery Framework, select **General Settings**.
2. Turn on Import or Export and Sample templates.
3. From Setup, find and select **Discovery Framework Sample Templates**.
4. To see a list of the assessment questions, question sets, and Omnistudio components that are included in the template, next to Digital Lending, click **View Details**.
5. Click **Deploy**.
    
    To check the progress, go to the Deployment Status page in Setup.

After deployment is complete, make sure you activate the Digital Origination for Lending artifacts deployed using the discovery framework sample template before using them in the loan origination process. The intake process creates assessments for primary applicants and captures information in records, such as party profile and application form.