---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52676f2855cfa65fce826c055b3f9b1637784f1e0fdeb7a200f47ee8f8c67f4b
title: Deploy a Data Structure for the United Kingdom
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_deploy_uk_data_structure.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_deploy_uk_data_structure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6027a397ae147149d46fc0f3cd16e03fb87a6ee9a8537dc8e53ffe5c309670d6
description: Add region-specific fields and metadata to your org that align with the Higher Education Statistics Agency (HESA) Data Futures specification.
products:
  - Education
release: "264"
---
# Deploy a Data Structure for the United Kingdom

Add region-specific fields and metadata to your org that align with the Higher Education Statistics Agency (HESA) Data Futures specification.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d114370e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114370e71 ">To set up United Kingdom Compliance and Configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114370e71 ">Education Cloud Full Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114370e71 ">To configure flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114370e71 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

If you turn on United Kingdom Compliance and Configuration, you can't turn it off. To see how the data extension affects your org, preview United Kingdom Compliance and Configuration in a sandbox.

1. From Setup, find and select **Set Up Education Cloud**.
2. Under Set Up Region-Specific Data Extensions, turn on **United Kingdom Compliance and Configuration**.
    
    Fields that meet the United Kingdom's HESA standard are now available on all affected objects. See [Education Cloud Fields on Standard Objects for United Kingdom Compliance and Configuration](https://developer.salesforce.com/docs/atlas.en-us.edu_cloud_dev_guide.meta/edu_cloud_dev_guide/edu_cloud_standard_objects_for_uk_compliance.htm).
3. For each object that your institution uses, add a section that shows HESA-aligned fields to its page layout. See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).
4. Create your own active version of the EDU Regional Data Extension: Calculate HESA Student Identifier flow.
    
    This flow populates each learner's HESA Student Identifier automatically when they enroll in a program.
5. [Set up calculated insights](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_for_education_enable_calculated_insights.htm&release=264.0.0&type=5 "To use the calculated insights that come with the Education data kit, create and activate the calculated insights from the installed data kit in Data 360. A calculated insight is a multidimensional metric that you can analyze and use to build segments.") for HESA reporting and intelligence.
    
    These calculated insights create HESA regulatory values derived from your Education Cloud data in Data Cloud.
    
    - HESA Student Language Unified Individual
    - HESA Student Language
    - HESA Academic Term Enrl Learning Program
    - HESA Course Prerequisite