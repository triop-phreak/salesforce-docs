---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d72b1757e3a220829df7e1193c48cb4ed6709d969652b48903722cba27432be
title: Install and Configure DevOps Testing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_testing_install_and_configure_devops_testing.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_testing_install_and_configure_devops_testing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a089ccb6369b98196c58208c4b09859fd6abdf1f1a6da7fc7c771e0e681aadab
description: Complete these one-time installation and setup tasks before you move on to the more specific tasks in the rest of this guide.
products:
  - Salesforce Platform
release: "264"
---
# Install and Configure DevOps Testing

Complete these one-time installation and setup tasks before you move on to the more specific tasks in the rest of this guide.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Professional</strong> (API access required), <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11555e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11555e77 ">To install and configure DevOps Testing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11555e77 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

1. Install the latest version of DevOps Center.
    
    See [Install and Configure DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup.htm&type=5&language=en_US).
2. Install the managed package from AppExchange.
    
    See [Install the DevOps Testing Managed Package](https://help.salesforce.com/s/articleView?id=platform.devops_testing_install_the_devops_testing_managed_package.htm&release=264.0.0&type=5 "The managed package listing is available on AppExchange.").
3. Assign permission sets to manage user access to DevOps Testing components such as test providers, test suites, and quality gate rules.
    
    See [Assign Permission Sets to Users Working in DevOps Testing](https://help.salesforce.com/s/articleView?id=platform.devops_testing_assign_permission_sets_to_users_working_in_devops_testing.htm&release=264.0.0&type=5 "DevOps Testing includes two permission sets based on user roles and responsibilities. The permission sets include individual user permissions and object permissions.").
4. If you're using Salesforce Code Analyzer v5 as your test provider, complete the optional steps.
    
    See [Optional Setup Tasks to Integrate Code Analyzer v5 as Test Provider](https://help.salesforce.com/s/articleView?id=platform.devops_testing_optional_setup_tasks_to_integrate_code_analyzer_v5_as_test_provider.htm&release=264.0.0&type=5 "Make sure that your code adheres to best practices, and identify issues early in the development process with Salesforce Code Analyzer v5. To add Code Analyzer v5 as a test provider, follow these steps.").

- **[Install the DevOps Testing Managed Package](https://help.salesforce.com/s/articleView?id=platform.devops_testing_install_the_devops_testing_managed_package.htm&release=264.0.0&type=5)**  
    The managed package listing is available on AppExchange.
- **[Assign Permission Sets to Users Working in DevOps Testing](https://help.salesforce.com/s/articleView?id=platform.devops_testing_assign_permission_sets_to_users_working_in_devops_testing.htm&release=264.0.0&type=5)**  
    DevOps Testing includes two permission sets based on user roles and responsibilities. The permission sets include individual user permissions and object permissions.
- **[Optional Setup Tasks to Integrate Code Analyzer v5 as Test Provider](https://help.salesforce.com/s/articleView?id=platform.devops_testing_optional_setup_tasks_to_integrate_code_analyzer_v5_as_test_provider.htm&release=264.0.0&type=5)**  
    Make sure that your code adheres to best practices, and identify issues early in the development process with Salesforce Code Analyzer v5. To add Code Analyzer v5 as a test provider, follow these steps.