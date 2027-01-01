---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38b40440731028ff87f5f28ff5cb5f7936391e9d06c6b12aa68c0049dab5c4f9
title: Set Up Unified Search Experience for Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessments_set_up_unified_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_set_up_unified_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c42b2a0fa7dcb9c41736050c51fce110f0997209aad1194f0bef35a556974a1
description: To enable users to find both Discovery Framework-based internal assessments and external assessments from a single search bar, set up Unified Search Experience. Users can find Unified Search Experience in the Assessment Finder tab of the Assessment component.
products:
  - Health
release: "264"
---
# Set Up Unified Search Experience for Assessments

To enable users to find both Discovery Framework-based internal assessments and external assessments from a single search bar, set up Unified Search Experience. Users can find Unified Search Experience in the Assessment Finder tab of the Assessment component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24747e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24747e66 ">To modify pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24747e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Discovery Framework and then select **General Settings**.
2. Turn on **Unified Search Experience for Assessments**.
3. Open the record page where you've added the Assessments component in Lightning App Builder.
4. Under the Unified Search Fields section, click **Add Field**.
5. Select the fields that you want to display in the unified search results. You can select from OmniProcess, External Assessment Definition, or fields common to both objects.
6. Click **Done**.
7. Save and activate the page.
8. If you have MCG assessments enabled, sync the MCG data from an external source to complete the setup for Unified Search Experience.
    1. From Setup, in the Quick Find box, enter Integrated Care Management and then select **Integrated Care Management Settings**.
    2. Turn on **Sync MCG Assessment Data**.
    3. Under Integration Definition Name, click **Edit** and select the integration definition to sync the MCG data. The selected integration definition pulls the MCG assessment data from the external MCG system to be displayed in the unified search results.
    4. Save your changes.
    5. Under Permission Set, click **Edit** and select the permission set to use to sync the MCG data.
    6. Save your changes.
    7. To run a manual sync, click **Run Sync Now**. Always run a manual sync after setting up the integration definition and permission set for the first time.