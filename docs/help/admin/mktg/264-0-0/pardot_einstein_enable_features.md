---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f997e9fe6100d04b6cf2a6964904a38805a266180d4faf3bcac6a4fb0541082
title: Enable Einstein Campaign Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_einstein_enable_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_enable_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de72ee4a48806661737f82a937b790046cdbce80f24f5b354cb1ac3c635e6533
description: To make Einstein Campaign Insights visible in Salesforce, first enable the feature in Marketing Setup.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Enable Einstein Campaign Insights

To make Einstein Campaign Insights visible in Salesforce, first enable the feature in Marketing Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, or <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36881e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36881e72 ">To turn on and expose Einstein for <span>Account Engagement</span> features in a Salesforce
              org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36881e72 "><span>Account Engagement Administrator role</span> with
              Sales Cloud User, Service Cloud User, or CRM User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36881e72 ">To view Einstein for <span>Account Engagement</span> features on Salesforce Lightning
              pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36881e72 ">Sales Cloud User, Service Cloud User, or CRM User permission set</td>

          </tr>
        </tbody>
      </table>

1. From Marketing Setup, in the Quick Find box, enter Einstein, and then select **Einstein Campaign Insights**.
2. On the setup page, turn on the feature.
3. Decide where to place Einstein features, and update your layouts in the Lightning App Builder.

#### See Also

- [Set Up Einstein Attribution](https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_attribution_setup.htm&release=264.0.0&type=5 "Einstein Attribution relies on Connected Campaigns and Customizable Campaign Influence to work properly. It can take some time to configure and map your connected campaigns, so make sure that’s complete before you enable Einstein Attribution.")