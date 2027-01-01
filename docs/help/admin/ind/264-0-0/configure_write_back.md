---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ffc296d1283d5f7b1db2ef82ae8e783edb8817894d3c6775ccee0b64360364a
title: Store Predictions in Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_write_back.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_write_back.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b917b440e9739f3eade99db3b038946d135ff347665e5045542253b961632e49
description: View your generated predictions contextually by storing them in records. To write back a prediction, select a preconfigured output connector and then select an object and field to store the prediction. You can write back predictions only if you’ve trained and deployed the model for a template configuration.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Store Predictions in Records

View your generated predictions contextually by storing them in records. To write back a prediction, select a preconfigured output connector and then select an object and field to store the prediction. You can write back predictions only if you’ve trained and deployed the model for a template configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7062e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7062e54 ">To set up a CRM Analytics template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7062e54 ">Scoring Framework Admin</td>

          </tr>
        </tbody>
      </table>

Before you configure write back of predictions, configure an output connection in Analytics Studio to write the prediction.

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. On the card of the template configuration that you want to use, click ![Quick actions menu button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/ai_accelerator_scoring_framework/images/quick_action_menu.png), and select **Edit**.
3. For Configure Write Back of Predictions, click **Set Up**.
4. Select the output connection to write the prediction.
5. Select the object and field that you want to store the prediction in.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_note.png)
    
    Note For information about Output Connector Limits, see [CRM Analytics Limits](https://help.salesforce.com/s/articleView?id=analytics.bi_limits.htm&type=5&language=en_US). You can purchase more licenses to increase the base limits. For information about the licenses, see [Data Pipelines Limits](https://help.salesforce.com/s/articleView?id=xcloud.sdp_limits.htm&type=5&language=en_US).
6. If the writeback object isn’t the object selected for training and scoring, specify join keys from the writeback object and the object used for training and scoring.
    
    The join keys define the relationship between the two objects.
7. To continue defining the template configuration, click **Save & Continue**.
    
    You can also save your changes and return to the Scoring Framework Setup page.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-ai_accelerator_scoring_framework-264-0-0-production-enus/a43dc7e1-e5bb-4342-af91-56810f70c4d4/images/icon_example.png)

Example An insurance company uses Scoring Framework to get predictions about customers who aren’t likely to renew their insurance policy. In Salesforce, the customer details are stored in Account records. The insurance company’s Salesforce admin creates a custom field on the Account object to store the predicted non-renewal likelihood score. The admin then selects Account and its custom field as the object and field to store the predictions in. So, financial analysts can take the right steps by viewing this prediction score within the context of the customers’ details.

#### See Also

- [Salesforce Output Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_salesforce.htm&type=5&language=en_US)