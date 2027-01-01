---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a760a58224336b26c4dbf7e9df69092cab9704a5b1ea8b8aa26cd73defdf8da2
title: Set Up Einstein Attribution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_einstein_attribution_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_attribution_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 788892c1399465fea6f2aecf1028057ce3057a0b64f985c3cdb69ca661f04ede
description: Einstein Attribution relies on Connected Campaigns and Customizable Campaign Influence to work properly. It can take some time to configure and map your connected campaigns, so make sure that’s complete before you enable Einstein Attribution.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Set Up Einstein Attribution

Einstein Attribution relies on Connected Campaigns and Customizable Campaign Influence to work properly. It can take some time to configure and map your connected campaigns, so make sure that’s complete before you enable Einstein Attribution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85736e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85736e72 ">To turn on and expose Einstein features in <span>Account Engagement</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85736e72 "><span>Account Engagement Administrator role</span> with
              Sales Cloud User, Service Cloud User, or CRM User permission set</td>

          </tr>
        </tbody>
      </table>

Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

1. From Marketing Setup, enter Einstein in the Quick Find box, and then select **Einstein Attribution**.
2. Verify that Connected Campaigns is on and that campaigns are syncing.
3. To enable Customizable Campaign Influence and Einstein Attribution, follow the prompts in the Setup Assistant.
    
    These steps create an attribution model called Data-Driven Model. To view the results of this model, look at Salesforce reports or the Multi-Touch Attribution dashboard in B2B Marketing Analytics.
4. To use the Data-Driven Model as the default Campaign Influence model, select **Use this model as the Campaign Influence default**.
    
    ![Enable Einstein Attribution setup step with Use default model text field highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_einstein_setup_default_model.png)
    
    If you already use Customizable Campaign Influence, the fields on your Campaign Influence related lists are updated with most of the Einstein Attribution data. To include the Lead ID field, edit the related list in Page Layouts and select it from the Available Fields.
5. To limit which asset activities are considered over time, select a value in the Campaign Influence Time Frame dropdown.
6. To customize how the model identifies a conversion, select an active opportunity stage in the **Success Milestone** dropdown menu.

After you enable Einstein Attribution, it can take up to 24 hours for results to become available. Results appear in the Customizable Campaign Influence related lists, which are available for campaign and opportunity records. To explore results from Einstein Attribution, set up the Multi-Touch Attribution dashboard in your B2B Marketing Analytics app.

#### See Also

- [Customizable Campaign Influence](https://help.salesforce.com/s/articleView?id=sales.campaigns_influence_customizable.htm&language=en_US)