---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7aaf8a057c1f77b3081d545057ba26948f01ffcf465734a3086034c661b47c7e
title: Configure Autosave for Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessments_configure_autosave.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_configure_autosave.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d047a7d2e014e952bc85d2e544e874cf0338e9f1dcd7fa33e8658e09aa71efe1
description: Enable autosave for assessments so that users can administer assessments without worrying about data loss. As users enter assessment responses, the assessment is automatically saved every few seconds.
products:
  - Health
release: "264"
---
# Configure Autosave for Assessments

Enable autosave for assessments so that users can administer assessments without worrying about data loss. As users enter assessment responses, the assessment is automatically saved every few seconds.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d183884e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d183884e66 ">To work with assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d183884e66 ">Industries Assessment and Omnistudio User permisison sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Discovery Framework Settings and select **General Settings**.
2. Turn on **Save Actions**.
3. Open the Omniscript of the assessment you want to enable autosave for.
4. To make changes to the Omniscript, deactivate it.
5. In the setup panel, click **Save Options**.
6. Select **Autosave Assessment Progress** under Save Actions.
7. Activate the Omniscript.