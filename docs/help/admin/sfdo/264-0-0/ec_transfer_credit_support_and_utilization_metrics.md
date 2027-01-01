---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de5ca296794401192eea1c424ebe926a8d4c2652f95507a362f2dacabe965713
title: Set Up Transfer Credit Support and Utilization Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_transfer_credit_support_and_utilization_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_transfer_credit_support_and_utilization_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6d78ab59bbe261d12785d355f72ec052f6152e1ef1227cd9b311319b125727a
description: Create the support process and configure the utilization metrics that summarize inbound credits and their impact on requirement completion.
products:
  - Education
release: "264"
---
# Set Up Transfer Credit Support and Utilization Metrics

Create the support process and configure the utilization metrics that summarize inbound credits and their impact on requirement completion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82854e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82854e75 ">To set up your org for transfer credits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82854e75 ">Education Cloud Full Access permission set</td>

          </tr>
        </tbody>
      </table>

1. Create a support process. See [Create a Support Program in Education Cloud](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_edc_create_support_program.htm&language=en_US).
2. Create a new version, customize, and use the EDUTransferCreditsUtilizationMetrics omniscript to display transfer credit metric summaries. By default, you can view the inbound credit utilization rate and the calculated requirement completion impact. See Create and Activate Versions of Omnistudio Components on [Set Up Your Application Stages](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_application_stages.htm&language=en_US).