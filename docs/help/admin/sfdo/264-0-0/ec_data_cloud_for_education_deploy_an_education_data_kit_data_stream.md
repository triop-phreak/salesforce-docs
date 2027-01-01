---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dc7c938b69cfae44e8988812cea0803322d01155857bba0b4c50848b217e27f
title: Deploy an Education Data Kit Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_data_cloud_for_education_deploy_an_education_data_kit_data_stream.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_for_education_deploy_an_education_data_kit_data_stream.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33c53efeae2abc3c706482ca92a34ab6b83eb4ed618535595bb7422c528c5f6f
description: Deploy an Education data kit data stream to collect data from Education Cloud and store it in Data 360.
products:
  - Education
release: "264"
---
# Deploy an Education Data Kit Data Stream

Deploy an Education data kit data stream to collect data from Education Cloud and store it in Data 360.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and <span>Data 360</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84782e81">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84782e84">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84782e81 ">To deploy Education data kit:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d84782e84 ">
              <p>Education Cloud Full Access</p>
              <p>and</p>
              <p style="margin-bottom:0;"><span>Data 360</span>
                Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, go to the Data Streams tab.
2. Click **New**.
3. Select **Salesforce CRM**, then click **Next**.
4. Select the Salesforce org where your Education Cloud data resides.
    
    If you have only one org connected to Data 360, it’s selected by default.
5. In the Standard Bundles list, select one of the Education data kit bundles.
6. Click **Next**.
7. Select a data space.
8. Review and select the fields that you want to deploy.
    
    By default, all the fields from a data kit are deployed. However, to prevent deployment errors, you can deselect fields that aren’t in the org or instance. A data kit requires fields with mappings, formula fields, and their source fields to be deployed.
9. Click **Next**.
10. In the Name column, update the name of each data stream as necessary.
11. Click **Deploy**.
    
    The Data Streams tab shows the progress. When the data streams show an Active status, you’re ready to continue.