---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e91cfe9ce0204e72d8d0a55b305c467ce364aa2c2291fa3204da2fb75e46440
title: Select a Dataspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/select_dataspace_for_data_cloud_template_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.select_dataspace_for_data_cloud_template_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00922eb323a22c39b3e8c2742fb9ec6e22cf8de3c8eef1d85abdec59c5d5b210
description: Select the dataspace containing the required data model object for setting up your scoring model.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Select a Dataspace

Select the dataspace containing the required data model object for setting up your scoring model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1543e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1543e54 ">To set up a Data Cloud template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1543e54 ">Scoring Framework Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. On the card of the template configuration that you want to use, click ![Quick actions menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/quick_action_menu.png), and select **Edit**.
3. For Select Dataspace, click **Set Up**.
4. Select the dataspace containing the required data model object for setting up your scoring model.
5. To continue to define the template configuration, click **Save & Continue**.
    
    To return to the Scoring Framework Setup page, save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_example.png)

Example

A media company uses Scoring Framework to get predictions about the likelihood of prospects converting into subscribers. The media company’s Salesforce admin selects a data space that includes the relevant data model objects for assessing conversion likelihood. The selected data space makes sure that the scoring model has access to the required data for accurate predictions.