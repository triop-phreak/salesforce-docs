---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9acf7d6495c45f07664bf83cdca93abe25b03eaab9a328de880d7fc58698158
title: Create an Alumni Sharing Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_ap_create_an_alumni_sharing_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_ap_create_an_alumni_sharing_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 817d16ef9b60ee52874504eb8182e6761afb9bbb5aa4360fa43d1225864a4fab
description: Create a sharing set for alumni users.
products:
  - Service Cloud
release: "264"
---
# Create an Alumni Sharing Set

Create a sharing set for alumni users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42370e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42370e55 ">To create or update sharing sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42370e55 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Settings**.
2. Under Sharing Sets, click **New**.
3. Enter a label for the sharing set, such as Alumni Sharing. Press Tab to automatically fill the Sharing Set Name field.
4. For Available Profiles, add your alumni profile to the Selected Profiles column.
5. For Objects, add **Account** and **Person Academic Credential** to the Selected Objects column.
6. Under Configure Access, for Account, click **Set Up**.
7. Select these mapping values.
    1. For User, select **Contact.Account**.
    2. For Target Account, select **Id**.
    3. For Access Level, select **Read/Write**.
8. Click **Update**.
9. Under Configure Access, for Person Academic Credential, click **Set Up**.
10. Select these mapping values:
    1. For User, select **Contact**.
    2. For Target Person Academic Credential, select **LearnerContact**.
    3. For Access Level, select **Read Only**.
11. Click **Update**.
12. Save your changes.

#### See Also

- [Create a Sharing Set for Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=platform.networks_setting_light_users.htm&language=en_US)