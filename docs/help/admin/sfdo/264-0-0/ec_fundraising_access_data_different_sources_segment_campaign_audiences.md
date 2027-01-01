---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30560b8e14304cc2dde1fc47b95fa5e6692b42e6d2537d493aa100992e789851
title: Access Data from Different Sources and Segment Campaign Audiences in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_access_data_different_sources_segment_campaign_audiences.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_access_data_different_sources_segment_campaign_audiences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6560ec1849a081229ad47be2517cb9039ea73c4ac4e864e67d84899d05ed8ffa
description: Donor and partner data can come from all kinds of sources and can be stored in multiple places. To access data from different sources in your Salesforce org, map objects from Fundraising to Data Cloud by using a data kit.
products:
  - Education Cloud
release: "264"
---
# Access Data from Different Sources and Segment Campaign Audiences in Education

Donor and partner data can come from all kinds of sources and can be stored in multiple places. To access data from different sources in your Salesforce org, map objects from Fundraising to Data Cloud by using a data kit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129697e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d129697e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d129697e36 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129697e85">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129697e88">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129697e85 ">To map objects from Fundraising to Data Cloud:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d129697e88 ">
            <p>Customize Application</p>
            <p>AND</p>
            <p>Modify All Data</p>
            <p>AND</p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
          </td>

        </tr>
      </tbody>
    </table>

1. Complete the Data Cloud Checklist and Considerations to [Get Started Using Data Cloud](https://help.salesforce.com/s/articleview?id=data.c360_a_product_considerations.htm&type=5).
2. Use Data Cloud Setup to configure Data Cloud features for your org.
3. Set up the Salesforce CRM connection between Data Cloud and Salesforce.
4. Install Data Kit for Salesforce.
5. Create and deploy a Salesforce CRM data stream.

After you map objects to Data Cloud, you can use Data Cloud to segment the audience of your campaigns.