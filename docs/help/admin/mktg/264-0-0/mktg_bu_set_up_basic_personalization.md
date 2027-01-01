---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 183d4a9d75cb3c1ecc775d5b3f8484483eb0bcdb490e7cc1fbe7b2a618d2ac9e
title: Set Up Basic Personalization for Business Units
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_bu_set_up_basic_personalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_set_up_basic_personalization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f71ce5bae060a6767483b9a75f8454a44e3083c8300b00bffda382d91e88e79
description: To select attributes for content personalization and flow decisions, create a data graph that’s based on the Unified Individual object. As you build the data graph, select all the data points that you anticipate by using in personalization and automations, such as targeting rules for dynamic content or cross object merge fields.
products:
  - Marketing
release: "264"
---
# Set Up Basic Personalization for Business Units

To select attributes for content personalization and flow decisions, create a data graph that’s based on the Unified Individual object. As you build the data graph, select all the data points that you anticipate by using in personalization and automations, such as targeting rules for dynamic content or cross object merge fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d89944e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89944e69 ">To set up personalization: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89944e69 ">
              <p>Marketing Cloud Admin </p>
              <p>AND</p>
              <p style="margin-bottom:0;"><span>Data Cloud Architect</span>
                permission sets</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, create a data graph with these customizations.
    1. Select the data space for your business unit data.
    2. For the primary data model object (DMO), select **Unified Individual**.
    3. Next to Unified Individual object, click the plus icon to expand the related objects.
    4. Add these required fields. Click the plus icon to expand an object, and, in the right panel, select fields for each related object.
        
        Required Data Graph Fields  
        | Related Objects | Required Field |
        | --- | --- |
        | Unified Individual > Unified Link Individual > Individual | Individual ID |
        | Unified Individual > Unified Link Individual > Individual > Contact Point Email | Email Address |
        | Unified Individual > Unified Link Individual > Individual > Contact Point Phone | Telephone Number |
    5. Select any additional objects and fields to use for personalization, such as Account > Account Name.
2. From Setup, in the Quick Find box, enter Business Units and select it.
3. From the Business Units list page, select a business unit.
4. In the Optimization and Personalization section, click **Personalization Setup**.
5. Select the data graph that you created.
    
    In the Marketing app, without Salesforce Personalization, you can use only one data graph at a time.
6. Repeat steps 1–5 for each business unit as needed.

Now, the objects and fields from your data graph are available to use in merge fields and flow decisions.

If you edit your data graph or switch to a different data graph in setup, the updated data graph applies only to future content and campaigns. You can't reuse personalization points created for one data graph with a different data graph.