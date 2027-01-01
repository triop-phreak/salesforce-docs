---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d18e7949c8753b82f0a6b5e652fd4e5dae0429b7c9031583486b86552c63ba6
title: Set Up a Data Graph for Einstein Send Time Optimization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_einstein_esto_personalization_data_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_einstein_esto_personalization_data_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 233e1fd7ac880f79f1d77c5bca30a50ee381e855268f7f40cc345f6f22475793
description: To capture, automate, and personalize Einstein Send Time Optimization scores, set up a data graph based on the Unified Individual object.
products:
  - Marketing
release: "264"
---
# Set Up a Data Graph for Einstein Send Time Optimization

To capture, automate, and personalize Einstein Send Time Optimization scores, set up a data graph based on the Unified Individual object.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70708e45">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70708e45 ">To create a data graph or to select a data graph in <span>Marketing Cloud Next</span> setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70708e45 ">
              <p>View Setup and Configuration</p>
              <p>OR</p>
              <p> Salesforce Admin profile</p>
              <p>OR</p>
              <p>Marketing Cloud Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><span>Data Cloud Architect</span> permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Customers using Einstein Send Time Optimization must have flows that use Einstein Send Time Optimization based on Data 360 data graphs that include the Email Send Time Optimization data model object and the Hourly Scores By Week attribute.

Data graphs are only available in Marketing Cloud Next Growth and Advanced editions. Einstein Send Time Optimization in Starter, Pro, and Foundations editions use scores that are based on aggregated data and continue to blend in global model factors.

If Einstein STO was previously enabled in your org, you may need to disable and then re-enable it to get the latest updates to the STO data model. See [Enable AI Features](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_einstein.htm&release=264.0.0&type=5 "Marketing Cloud Next includes features that use generative AI and predictive AI to save time and improve your key performance indicators (KPIs). These features aren't dependent on each other, so you can choose the features that best fit the needs of your business.").

## Use an Existing Data Graph for Einstein Send Time Optimization

Follow these steps if your org doesn’t already have a data graph created. To include personalized Einstein Send Time Optimization scores, start with a data graph that’s based on the Unified Individual object.

1. In Data 360, [create a data graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&language=en_US) and add these customizations.
    
    1. For the primary data model object, select **Unified Individual**.
    2. Add the **Email Send Time Optimization** attribute.
    3. Select the **Hourly Scores By Week** checkbox.
    
    For example, the following join order is required when configuring the data graph.
    
    ```
    Unified Individual → 
        Unified Link Individual → 
            Individual → 
                Contact Point Email → 
                    Email Send Time Optimization
    ```
2. Check the email address field in the Contact Point Email DMO.![Contact Point Email page select Email Address field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_STO_contact_point_email_field.jpg)
3. Save the data graph.

After you build and save the data graph, Einstein Send Time Optimization scores that appear on records and in reports are refreshed weekly.

## Select a Data Graph for Einstein Send Time Optimization

If you’re already using a data graph for personalization, confirm that it includes the Email Send Time Optimization attribute and the Hourly Scores By Week field. If these attributes are missing, [edit the data graph](https://help.salesforce.com/s/articleView?id=data.c360_a_edit_a_data_graph.htm&language=en_US) to include them.

## Use Einstein Send Time Optimization Scores in a Flow

To use the ESTO scores, add the data graph to a flow.

1. Open a flow and save it as a new version.
2. Click **Show Advanced**.
3. Select the send time optimization data graph and click **Save**.