---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f849279c4aefae82f9ec72998d9d4a7b6b8daf91205471e9246d186a410106bb
title: Configure Flexcards and Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_configure_flexcards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_configure_flexcards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6595cf80c69852764edf64e393d502958ce55a6469938238656066d656862e4e
description: Streamline the roster file submission process and reduce errors by configuring Flexcards and Omniscripts to include a roster file template and upload instructions on the Experience Cloud site.
products:
  - Health
release: "264"
---
# Configure Flexcards and Omniscripts

Streamline the roster file submission process and reduce errors by configuring Flexcards and Omniscripts to include a roster file template and upload instructions on the Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with the
                Health Cloud for Experience Cloud Sites, Health Cloud Provider Network Management, Customer
                Community or Customer Community Plus and Genie Data Platform Starter add-on licenses</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d242426e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242426e68 ">To configure Flexcards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242426e68 ">Omnistudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Omnistudio Settings and select it.
2. Turn on Deploy Custom Lightning Web Components in Standard Runtime.
3. Find and prepare a roster file template:
    1. From the App Launcher, find and select **Files**.
    2. Click **Upload Files** and upload the file that you want to use as a roster file template.
    3. Click the dropdown next to the file, select **Public Link**, and deselect the password option.
    4. Click **Create Link**, and then copy the link.
4. Update and activate the Flexcards:
    1. From the App Launcher, find and select **Omnistudio Flexcards**.
    2. From the Flexcards list, open and clone the HealthCloudPNMLearnMoreFlyout Flexcard, and make sure that Is Child Card is selected.
    3. Select the **Download Provider Roster File Template** element and click **Properties**.
    4. Click **Actions** and update the URL with the public link that you created.
    5. Activate the Flexcard.
    6. From the Flexcards list, open and clone the HealthCloudPNMDocumentTypeInstructionFlyout Flexcard.
    7. Select the **Learn More** element and click **Properties**.
    8. In the Actions section, select the clones HealthCloudPNMLearnMoreFlyout Flexcard as the flyout.
    9. Activate the Flexcard
5. Update and activate the RosterFileUpload Omniscript:
    1. From App Launcher, go to Omniscripts, open HealthCloudPNM/RosterFileUpload, and then create another version.
    2. On the Upload Documents step, replace the LearnMore component with the cloned HealthCloudPNMDocumentTypeInstructionFlyout Flexcard name as the Lightening web component.
    3. Activate the Omniscript.