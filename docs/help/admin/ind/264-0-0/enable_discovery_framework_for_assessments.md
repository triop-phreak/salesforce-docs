---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8295e5af1cf6b96f818f4d169b293dc03e3ed76d50684eda4d2d419a12aaec89
title: Get Your Org Ready to Use Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/enable_discovery_framework_for_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.enable_discovery_framework_for_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5159145ace7dc31d5d2ee048e1e6893606f06a8f70873049e734fd9cb60cad8
description: To enable Assessments, you must enable Discovery Framework and update sharing settings.
products:
  - Health
release: "264"
---
# Get Your Org Ready to Use Assessments

To enable Assessments, you must enable Discovery Framework and update sharing settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199597e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199597e66 ">To use Assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199597e66 ">Assessment Envelope</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199597e66 ">To change Sharing Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199597e66 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

Omnistudio and Discovery Framework are included with Health Cloud.

1. Enable Discovery Framework.
    1. From Setup, in the Quick Find box, enter Discovery Framework, and then select **General Settings**.
    2. Turn on **Discovery Framework**.
2. If you want to enable saving progress on current assessment sessions, turn on **Save Actions for Internal Assessments**.
3. Update Sharing Settings.
    1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
    2. In the Organization-Wide Defaults section, click **Edit**.
    3. Update the **Default Internal Access** for these objects:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199597e192">Object</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199597e195">Default Internal Access Setting</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d199597e192 ">
                      <p style="margin-bottom:0;">Assessment Question</p>
                    </td>

                    <td data-label="Default Internal Access Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d199597e195 ">
                      <p style="margin-bottom:0;">Public Read Only</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d199597e192 ">
                      <p style="margin-bottom:0;">Assessment Question Set</p>
                    </td>

                    <td data-label="Default Internal Access Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d199597e195 ">
                      <p style="margin-bottom:0;">Public Read Only</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d199597e192 ">
                      <p style="margin-bottom:0;">Assessment Question Response</p>
                    </td>

                    <td data-label="Default Internal Access Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d199597e195 ">
                      <p style="margin-bottom:0;">Controlled by Parent</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d199597e192 ">
                      <p style="margin-bottom:0;">Omni Process</p>
                    </td>

                    <td data-label="Default Internal Access Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d199597e195 ">
                      <p style="margin-bottom:0;">Public Read Only</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d199597e192 ">Omni Process Question Version</td>

                    <td data-label="Default Internal Access Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d199597e195 ">Public Read Only</td>

                  </tr>
                </tbody>
              </table>
    4. **Save** your work.

#### See Also

- [_Salesforce Help_: Manage Every Aspect of Questionnaire-Driven Information Collection](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_and_configure_discovery_framework.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Your Internal Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&type=5&language=en_US)