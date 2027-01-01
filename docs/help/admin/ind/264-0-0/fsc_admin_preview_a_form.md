---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9260cb79252b6703474c7e509e901dbfbd469e75b1b8f07d57edea3bf515d55
title: Preview, Activate, and Deploy a Discovery Framework Omniscript Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_preview_a_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_preview_a_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 415e6f2eb4acfb1fb97a210bd2774d9184613227736ef5c71efc8c2faf7d0c22
description: Preview your Omniscript to make sure that it works as expected. Then activate it and make it available on Lightning pages, in custom Lightning web components, and on Experience Cloud sites.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Preview, Activate, and Deploy a Discovery Framework Omniscript Form

Preview your Omniscript to make sure that it works as expected. Then activate it and make it available on Lightning pages, in custom Lightning web components, and on Experience Cloud sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1069e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1069e63 ">To preview, activate, and deploy a Discovery Framework Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1069e63 "><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View
                permissions information</a>.</td>

          </tr>
        </tbody>
      </table>

1. To preview the form:
    
    1. On the designer header, click **Preview**.
    2. In the Context Id field, enter a record ID.
        
        The record ID helps identify the object to which the assessment record is to be related.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/images/icon_note.png)
        
        Note If you provide an assessment ID as the Context ID, then the responses to the assessment are stored against that assessment ID.
        
        A standalone assessment record that’s not related to any object is created if:
        
        - You don’t provide a context ID.
        - If the record ID that's referenced in the context ID has more than one lookup.
    
    1. Preview the form with test data and on different devices as required.
2. When you’re satifisied that the Omniscript works expected, click **Activate Version**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/images/icon_note.png)
    
    Note For the Save-Responses remote action, in the Omniscript Data JSON, the OmniProcess ID value is required. Before you activate and deploy the form, make sure that you have passed the omniProcessId value in the Save-Responses Remote Action from the Data JSON.

Activating the Omniscript generates a Lightning web component that you can publish on a Lightning page or an Experience Cloud site. The responses to an assessment, depending on the data type, are stored in an appropriate data type column on the Assessment Question Response object. On the assessment record page, click the **Related** tab. View the responses in the Assessment Question Responses related list.

If an error occurs during the deployment process, the Omniscript deactivates.

#### See Also

- [Preview and Test an Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_preview_an_omniscript_8849.htm&type=5&language=en_US)
- [Activate and Launch Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_activate_and_deploy_omniscripts_19760.htm&type=5&language=en_US)