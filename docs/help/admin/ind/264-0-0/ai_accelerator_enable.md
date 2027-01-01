---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daffd01587875928637c19e6c458c4dbc3db4744d6333798dd0b1b633ab14b91
title: Enable AI Accelerator and Your Use Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ai_accelerator_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ai_accelerator_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b25a1df71564c29577ced6e9deec54fc331c9057818cb38e2825fd957e47ad6f
description: Enable AI Accelerator and the use case’s setting to create and configure use cases.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable AI Accelerator and Your Use Case

Enable AI Accelerator and the use case’s setting to create and configure use cases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1899e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1899e57 ">To enable AI Accelerator and the use case setting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1899e57 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_note.png)

Note Before enabling AI Accelerator, make sure that you enable the CRM Analytics setting of the product that the use case is related to.

1. Enable AI Accelerator:
    1. From Setup, in the Quick Find box, enter Industries Einstein, and then select **AI Accelerator**.
    2. Turn on AI Accelerator.
2. Go to the Setup page of the use case and enable the use case’s setting.
    
    Enabling the use case’s setting creates a use case row in the AI Accelerator Setup page. You can customize the default configuration of your use case.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_example.png)

Example

A mobile service provider uses (OOTB) CRM templates to predict the likelihood of a customer switching to another service provider. The network provider’s Salesforce admin enables CRM for Comms, AI Accelerator, and Real-Time Churn Prediction in that sequence.

#### See Also

- [_Components Available in Managed Packages:_ AIUsecaseDefinition](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/packaging_packageable_components.htm#mdc_ai_usecase_definition)