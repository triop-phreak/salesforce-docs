---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 342b04713a3a28d40515e7a6fec33d4dedd75edea16913440ff4159adbe9c798
title: Run a Validate-Only Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/run_validate_only_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.run_validate_only_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fae9d2bddd03c3d83425309266ebf8fd3854240c85dab43c4911eda7f08b3032
description: Validate-only deployment checks metadata changes against a target org before you deploy them. After a successful validation, you have 10 days to deploy the changes without revalidating.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Run a Validate-Only Deployment

Validate-only deployment checks metadata changes against a target org before you deploy them. After a successful validation, you have 10 days to deploy the changes without revalidating.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d212870e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212870e78 ">To perform this task</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212870e78 ">Permission needed</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212870e78 ">Deploy metadata and configuration data</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212870e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Run a Validate-Only Deployment](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_validate_only.htm&language=en_US)

## Review Before You Begin

Validate-only deployments support metadata, not configuration data.

A validate-only deployment can take about as long as a standard deployment that runs the same Apex tests. Validate early so that you have time to investigate and fix failures.

## Validate the Deployment

1. From DX Inspector, open the **Change Management** tab.
2. Select the components that you want to validate.
3. Click **Deploy Options...**.
4. Select an existing environment, or connect to a new environment.
5. (Optional) If your target org isn’t listed, connect to a new org and authenticate.
6. Click **Next**.
7. Select a deployment type.
8. Select **Validate only**.
9. Select one of these test options.
    
    - **Default**: No tests run in sandboxes or scratch orgs. In production, all local tests run if your changes include Apex classes or triggers, excluding installed packages.
    - **Run local tests**: Run all local tests, excluding those from installed packages.
    - **Run all tests**: Run all tests in your org, including those from installed packages.
    - **Run specified tests**: Run only specific test classes. Enter class names in a comma-separated list without spaces. For example: `TestDeleteData,TestDataFactory.createTestRecords`
    
    To deploy the validated changes without rerunning Apex tests, select a non-default test option. The tests must pass, and the changes must meet Apex code coverage requirements.
    
    ![Validate-Only Deploy window showing test options, the source and target orgs, and the metadata to validate](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/dx_inspector_validate_only_deploy.png)
10. Review the deployment summary and click **Validate**.
    
    DX Inspector validates the changes without deploying them to the target org. If the validation fails, review the details in Activity History.

After a successful validation, deploy the validated changes from the Change Management tab within 10 days without revalidating them. Starting a new validation replaces the previous validation. Running a standard deployment makes complete deployment unavailable for previously validated changes.