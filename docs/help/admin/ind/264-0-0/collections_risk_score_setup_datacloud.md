---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f129286475b8a8ae3d849eef35ec691e1e091d080ff67ebdb0aab67f9802564
title: Get Started with Data 360 for Collections Risk Score Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_risk_score_setup_datacloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_risk_score_setup_datacloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d1fb0a12aa9b7555421a28818ab527447871a6055187f501ab453cb2790b3a0
description: Complete the prerequisites before you install and configure a Tableau Next app that is used to predict risk scores for collections.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Get Started with Data 360 for Collections Risk Score Predictions

Complete the prerequisites before you install and configure a Tableau Next app that is used to predict risk scores for collections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15097e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15097e71 ">To access <samp class="parmname">Data 360</samp> Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15097e71 ">
              <p>System admin profile</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15097e71 ">To create a custom data space:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15097e71 ">Data Cloud Admin</td>

          </tr>
        </tbody>
      </table>

1. [Turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).
    
    Data 360 is automatically provisioned as soon as a Data 360 license is added to your Salesforce org. However, if auto provisioning isn’t available or if you’re working in a Developer Edition or sandbox org, you must manually enable it. Data 360 can be enabled on a new or an existing Salesforce org.
2. [Create a custom data space](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_create.htm&language=en_US) so that all the relevant Data 360 objects related to risk score data can be mapped to it.
    
    Creating a custom data space is optional. If you want to segregate your brand, region, or department data and services, create a custom data space. If you don't create a custom data space, all Data 360 objects are mapped to the default data space.