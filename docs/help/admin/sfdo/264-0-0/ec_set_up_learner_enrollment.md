---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86efc294a304127404bdef1d12866f78c85661b4ee320d2d07e24bd70785bd84
title: Set Up Learner Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_learner_enrollment.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_learner_enrollment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2e230b82f774100f5145301d25a8bedc3dcfa86f332b9086482db2329df7b33
description: Set up the individual application record page and configure the necessary permissions to enroll learners.
products:
  - Education
release: "264"
---
# Set Up Learner Enrollment

Set up the individual application record page and configure the necessary permissions to enroll learners.

### Required Editions

Academic Operations is enabled in your org. See [Set Up the Academic Operations App](https://help.salesforce.com/s/articleview?id=sfdo.ec_set_up_the_academic_operations_app.htm).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22746e83">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22746e83 ">To set up learner enrollment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22746e83 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

1. If the Enroll Admitted Student action isn’t available on the individual application record page, then:
    1. From the App Launcher, find and select **Individual Applications**.
    2. Click on any individual application to view its record page.
    3. Click **Setup**, and then click **Edit Page**.
    4. Select the highlights panel, and then click **Add Action**.
    5. Select **Enroll Admitted Student**, and then click **Done**.
    6. Save your changes and activate the page. See [Lightning App Builder](https://help.salesforce.com/s/articleview?id=platform.lightning_app_builder_overview.htm).
2. Provide users the necessary permissions to run flows:
    1. From Setup, in the Quick Find box, enter Permission Sets and select it.
    2. Click **Clone** next to Education Cloud Full Access.
    3. Enter a label and an API name for the permission set.
    4. Save your changes.
    5. Click on your permission set.
    6. Click **App Permissions**.
    7. Click **Edit**, select **Run Flows**, and then save your changes.
    8. Assign the new permission set to your staff users. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleview?id=platform.perm_sets_manage_assignments.htm).

SEE ALSO:

- [Learner Enrollment](https://help.salesforce.com/s/articleView?id=sfdo.ec_learner_enrollment.htm&release=264.0.0&type=5 "Use the Enroll Admitted Student action on the individual application record page in Education Cloud to enroll an admitted student into a learning program. Automate the enrollment process with Salesforce flows to enroll multiple students.")