---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0842496b76a39986784384601270840f5df063d591d5eb9ed1ab7bb0c7e24292
title: Update an Existing Assessment for Patients to Complete on an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_assessment_create_or_update_for_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_assessment_create_or_update_for_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32f337442df849724da69e2acf70d31b115464831b85b4941d6d0c4f569bb81a
description: A Discovery Framework assessment created before Summer ‘23 is missing a remote action that is needed for it to work on an Experience Cloud site. Edit the existing Omniscripts you want to use on an Experience Cloud site to include a remote action and key value pair to set the usage type.
products:
  - Health
release: "264"
---
# Update an Existing Assessment for Patients to Complete on an Experience Cloud Site

A Discovery Framework assessment created before Summer ‘23 is missing a remote action that is needed for it to work on an Experience Cloud site. Edit the existing Omniscripts you want to use on an Experience Cloud site to include a remote action and key value pair to set the usage type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Health Cloud for Life Sciences</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32430e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32430e60 ">To create a Discovery Framework Omniscript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32430e60 ">
              <p>Omnistudio User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create, Read, Edit, and Delete access to Assessment Question</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **OmniScripts**.
2. Click the name of the Omniscript to open it in the OmniStudio Designer.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If the Omniscript is active, deactivate it to edit it.
3. In the Omniscript’s **Setup**, find the **Seed Data JSON** section and click **\+ Add New Key/Value Pair**.
4. Enter usageType for Key, and enter HcUsageType for Value.
    
    Omniscripts for the Discovery Framework can specify a usage type that turns on features for a particular industry. The usage type that turns on Health Cloud features is HcUsageType.
5. On the designer header, click **Preview** to test the form.
6. On the designer header, click **Activate Version** when you’re ready to deploy the form.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Activating the Omniscript generates a Lightning Web Component that you can publish on a Lightning page or Experience Cloud site. The Assessments component adds the ability to view all Omniscripts with Discovery Framework in a single place.

Test that the assessment is working after you configure the send assessment email flow. Send the flow to a test account, access it through the emailed link on the Experience Cloud site, complete the questions, and submit.

#### See Also

- [_Salesforce Help_: Remote Action](https://help.salesforce.com/s/articleView?id=xcloud.os_remote_action.htm&type=5&language=en_US)
- [_Salesforce Help_: Activating OmniScripts](https://help.salesforce.com/s/articleView?id=xcloud.os_activating_omniscripts.htm&type=5&language=en_US)