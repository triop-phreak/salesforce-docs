---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 257cfb961d75abdeaa92d3d73ddf7282f20aba1b5c2c4fd5568f9011ef8c7829
title: Run a Validate-Only Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/next_gen_devops_center_run_validate_only.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_run_validate_only.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8937d17af55c45e10f17126b8004589b71b814e4e6865405121bad62b8629668
description: Run a validate-only deployment to check whether a promotion succeeds without saving metadata to the target org or finalizing the merge into the target stage branch. If the validation succeeds and remains eligible, complete promotion within 10 days to deploy the validated changes without rerunning Apex tests.
products:
  - Salesforce Platform
release: "264"
---
# Run a Validate-Only Deployment

Run a validate-only deployment to check whether a promotion succeeds without saving metadata to the target org or finalizing the merge into the target stage branch. If the validation succeeds and remains eligible, complete promotion within 10 days to deploy the validated changes without rerunning Apex tests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34051e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34051e92 ">To run a validate-only deployment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34051e92 ">Lifecycle Center Deployment Manager</td>

          </tr>
        </tbody>
      </table>

You can complete the promotion from a validation only if:

- The deployment checks and selected tests pass.
- The changes meet code coverage requirements.
- The validation remains current.

Review the considerations before you start. See [Validate-Only Deployment](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_validate_only.htm&release=264.0.0&type=5 "Run a validate-only deployment to find deployment errors, Apex test failures, and code coverage issues without changing the target org or merging branches. If the validation succeeds and remains eligible, complete the promotion within 10 days without rerunning Apex tests..").

1. Go to the Pipelines tab and select your pipeline.
2. On a pipeline stage, click **Promote Stage**.
3. In the Promotion Options window, select **Validate only**.
4. Select the changes to validate.
5. Select a test option.
    
    To promote the changes later without rerunning tests, select a non-default test option. The tests must pass, and your changes must meet the code coverage requirements.
6. Click **Promote**.
    
    Lifecycle Center checks the deployment without saving changes to the target org or finalizing the branch merge. The validation result appears in Activity History. If the validation fails, review the activity details, correct the issues, and run another validation.

To complete the promotion without rerunning Apex tests, click **Complete Promotion** in your pipeline stage within 10 days. This option is available only while the validation remains eligible and the changes selected for the promotion match the validated changes. If the option is unavailable, run another validation or use a standard promotion.

#### See Also

- [Validate-Only Deployment](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_validate_only.htm&release=264.0.0&type=5 "Run a validate-only deployment to find deployment errors, Apex test failures, and code coverage issues without changing the target org or merging branches. If the validation succeeds and remains eligible, complete the promotion within 10 days without rerunning Apex tests..")
- [Promotion Options](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_promotion_options.htm&release=264.0.0&type=5 "Select the promotion type, which changes to apply, and which Apex tests to run when you promote a stage or selected work items.")