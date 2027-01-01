---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9dbf1a09acac3b96764a606c9d5a03ff4345893c131afe62107c2b8c27f56d27
title: Deploy a Data Structure for MortarCAPS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_deploy_mortarcaps_data_structure.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_deploy_mortarcaps_data_structure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b18c411662d253f36ffccb0b8c047d38a8e51294ef9465fd21c353555a72825e
description: Add region-specific fields and metadata to your org's objects that align with the MortarCAPS Higher Learning Data Standards.
products:
  - Education
release: "264"
---
# Deploy a Data Structure for MortarCAPS

Add region-specific fields and metadata to your org's objects that align with the MortarCAPS Higher Learning Data Standards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d33592e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33592e71 ">To set up MortarCAPS Compliance and Configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33592e71 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

If you turn on MortarCAPS Compliance and Configuration, you can't turn it off. To see how the data extension affects your org, preview MortarCAPS Compliance and Configuration in a sandbox.

1. From Setup, find and select **Set Up Education Cloud**.
2. Under Set Up Region-Specific Data Extensions, turn on **MortarCAPS Compliance and Configuration**.
    
    Fields that meet the MortarCAPS Higher Learning Data Standards are now available on all affected objects. See [Education Cloud Fields on Standard Objects for MortarCAPS Compliance and Configuration](https://developer.salesforce.com/docs/atlas.en-us.edu_cloud_dev_guide.meta/edu_cloud_dev_guide/edu_cloud_standard_objects_for_mortarcaps_compliance.htm).
3. For each object that your institution uses, add a section that shows MortarCAPS-aligned fields to its page layout. See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).