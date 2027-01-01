---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7ea320a733ec33f92630b869a2c882590ba2335fa72796175ad097709e371b1
title: Prepare Cloud and Virtualization Targets for Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_discovery_prepare_cloud_virtualization_targets.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_prepare_cloud_virtualization_targets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d27dfe48bbc323488a4452c6f941255f4e327028b4e9c869aef06c68b6bfe4c6
description: Build a current inventory of cloud and virtual infrastructure by preparing provider accounts and VMware vCenter for discovery. Grant read-only access to the resources in scope, verify the required HTTPS connectivity, and capture the authentication details that you use to create discovery credentials and targets.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Prepare Cloud and Virtualization Targets for Discovery

Build a current inventory of cloud and virtual infrastructure by preparing provider accounts and VMware vCenter for discovery. Grant read-only access to the resources in scope, verify the required HTTPS connectivity, and capture the authentication details that you use to create discovery credentials and targets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service that have Discovery enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33734e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33734e74 ">To manage Discovery:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33734e74 ">IT Service Asset Discovery</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33734e74 ">To prepare a cloud or virtualization target:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33734e74 ">Access to create credentials and assign read-only access in the target
              environment</td>

          </tr>
        </tbody>
      </table>

Review the fields and supported resources for the target category that you plan to use. For more information about target categories and probe types, see [Configuration Fields for Target Categories and Probe Types](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_target_fields.htm&release=264.0.0&type=5 "Understand the configuration fields that define each agentless discovery target type. Identify which fields appear dynamically for different target category and probe types in the Configure Scan Target Details page so that you can configure discovery targets accurately.").

Prepare the Discovery Application host before you configure a VMware vCenter target. For more information about Discovery Application host requirements, see [Prepare the Discovery Application Host for Agentless Scans](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_prepare_app_host.htm&release=264.0.0&type=5 "Run reliable agentless scans and keep asset data in CMDB current by preparing a Windows host for the Discovery Application. Provide outbound access to Salesforce, protocol-specific access to target systems, and a service account with local administrator access. Verify connectivity so the application can run scan jobs and return results for processing.").

Salesforce connects directly to AWS and Azure provider APIs over HTTPS during cloud discovery. The Discovery Application host connects to VMware vCenter Server over HTTPS during vCenter discovery. Cloud API scans collect platform-level resource data. To collect operating system details from cloud virtual machines, prepare the machines for an agentless or agent-based host scan.

1. Identify the accounts, subscriptions, or vCenter inventory that you want to include in discovery.
2. Prepare AWS for discovery.
    1. Create or identify a dedicated AWS Identity and Access Management (IAM) user.
        
        AWS discovery currently supports an IAM user access key ID and secret access key for authentication. IAM roles and assume-role authentication aren't supported.
    2. Assign the required read-only permissions to the IAM user.
        
        Create an inline policy that contains these permissions:
        
        ```
        {
          "Version": "2012-10-17",
          "Statement": [
            {
              "Effect": "Allow",
              "Action": [
                "ec2:DescribeRegions",
                "ec2:DescribeInstances",
                "ec2:DescribeVpcs",
                "ec2:DescribeSubnets",
                "ec2:DescribeSecurityGroups",
                "ec2:DescribeNetworkInterfaces",
                "ec2:DescribeTags",
                "ec2:DescribeVolumes",
                "ec2:DescribeImages",
                "ec2:DescribeImageAttribute",
                "ec2:DescribeSnapshots",
                "ec2:DescribeRouteTables",
                "ec2:DescribeInternetGateways",
                "ec2:DescribeNetworkAcls",
                "ec2:DescribeNatGateways",
                "elasticloadbalancing:DescribeLoadBalancers",
                "elasticloadbalancing:DescribeTargetGroups",
                "elasticloadbalancing:DescribeListeners",
                "elasticloadbalancing:DescribeRules",
                "elasticloadbalancing:DescribeTargetHealth",
                "elasticloadbalancing:DescribeTags",
                "autoscaling:DescribeLaunchConfigurations",
                "autoscaling:DescribeAutoScalingGroups",
                "autoscaling:DescribePolicies",
                "rds:DescribeDBInstances",
                "rds:DescribeDBClusters",
                "rds:ListTagsForResource",
                "s3:ListAllMyBuckets",
                "s3:GetBucketAcl",
                "dynamodb:ListTables",
                "dynamodb:DescribeTable",
                "dynamodb:ListTagsOfResource",
                "ecr:DescribeRepositories",
                "ecr:DescribeImages",
                "ecr:DescribeImageScanFindings",
                "iam:GetUser"
              ],
              "Resource": "*"
            }
          ]
        }
        ```
        
        These read-only discovery actions don't support resource-level scoping, so the policy uses `"Resource": "*"`. This scope doesn't grant write access.
    3. If the IAM user has a permissions boundary, verify that it permits the required discovery actions.
        
        Use one of these options according to your organization's security policy:
        
        - Update the boundary to permit the specific read-only actions in the discovery policy. This option follows the principle of least privilege.
        - Use the AWS-managed `ReadOnlyAccess` policy as the permissions boundary if your organization permits a broader read-only grant.
    4. Create an access key for the IAM user, and record the access key ID and secret access key for the discovery credential.
        
        Store and rotate the access key according to your organization's credential-handling policy.
3. Prepare Azure for discovery.
    
    For Microsoft procedures, see [Register an application with the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app) and [Assign Azure roles using the Azure portal](https://learn.microsoft.com/en-us/azure/role-based-access-control/role-assignments-portal).
    
    1. Register an application in Microsoft Entra ID.
    2. Add a client secret to the application.
    3. Assign the built-in Reader role to the application's service principal at the subscription or management-group scope that contains the resources to discover.
        
        The Reader role provides read-only access to the Azure resources included in Azure cloud discovery.
    4. Record the application ID as the client ID, the directory ID as the tenant ID, and the client secret value for the discovery credential.
4. Prepare VMware vCenter for discovery.
    1. Create or identify VMware vSphere credentials with read-only access to the vCenter inventory.
    2. Allow HTTPS traffic over TCP port 443 from the Discovery Application host to VMware vCenter Server.
5. Verify the prepared access for each target environment.
    
    - For AWS and Azure, verify that the credentials authenticate with the provider API and can list a representative resource in the intended scope.
    - For VMware vCenter, verify that the Discovery Application host reaches VMware vCenter Server over TCP port 443 and that the credentials can access the vCenter inventory.
6. Store the authentication details according to your organization's credential-handling policy.

The cloud accounts and VMware vCenter environment are ready for discovery scans of the resources that you include in each target.

Create the discovery credentials for the prepared environments. For more information about discovery credentials, see [Create Discovery Credentials for Secure Scanning](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_create_cred.htm&release=264.0.0&type=5 "Use discovery credentials to securely connect to systems and collect data during agentless scans. Credentials authenticate access to devices, applications, and cloud environments without manual sign-in. Create and manage credentials for supported types such as Windows, SSH, SNMP, or AWS to ensure accurate and authorized discovery results.").

Create a discovery target for each prepared environment. For more information about discovery targets, see [Create a Discovery Target](https://help.salesforce.com/s/articleView?id=service.it_srvcs_discovery_create_target.htm&release=264.0.0&type=5 "Create a discovery target to define where and how agentless discovery scans IT environments. Targets define the systems, IP ranges, and environments included in agentless discovery. Each target also specifies probe types that determine how those systems are scanned. When a target runs, it creates a scan job that collects discovery data and updates asset information in Configuration Management Database (CMDB).").