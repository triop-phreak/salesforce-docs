---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c29ca51b7f707a64617becbaff7fcd635a93d6a500cc5a45e7c03dc7cf0c2e26
title: Set Up Basic Discovery Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_fact_finding_setup_basic_discovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_fact_finding_setup_basic_discovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9e63fcdfcd9d668e305b3ff54725fac3e9a922af75d8cce104de76d92230921
description: Use the pre-built templates for client discovery to add sample Omniscript and assessment questions to Salesforce.
products:
  - Financial Services
release: "264"
---
# Set Up Basic Discovery Framework

Use the pre-built templates for client discovery to add sample Omniscript and assessment questions to Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d226011e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226011e63 ">To enable Discovery Framework:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226011e63 ">
              <p>Omnistudio Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read and Edit permission on
                Discovery Framework objects</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you enable the general settings, complete these prerequisites:

- - [Prepare to Install the Omnistudio Package](https://help.salesforce.com/s/articleView?id=xcloud.os_prepare_to_install_the_omnistudio_package.htm&language=en_US)
    - [Install or Upgrade the Omnistudio Package](https://help.salesforce.com/s/articleView?id=xcloud.os_install_or_upgrade_the_omnistudio_package.htm&language=en_US)

1. From Setup, in the Quick Find box, enter Discovery Framework, and then click **General Settings**.
2. Turn on Discovery Framework, Enhanced Questions, Import or Export, and Sample Templates.
    
    | Setting | Details |
    | --- | --- |
    | Discovery Framework | Capture and share rich customer-related information in an efficient and compliant manner. |
    | Enhanced Questions | Create questions and question versions at the same time. When Enhanced Questions is disabled, users must create question and question versions separately. |
    | Import or Export | Use metadata APIs to import or export assessment questions, assessment question sets, assessment question versions, and discovery framework-related Omniscripts. |
    | Sample Templates | Customize sample assessment questions, Omniscripts, integration procedures, or data mappers. |

#### See Also

- [Omnistudio Permission Sets](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_permission_sets_licenses.htm&type=5&language=en_US)
- [Work with Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_work_with_discovery_framework.htm&type=5&language=en_US)
- [Discovery Framework and Assessments](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_and_configure_discovery_framework.htm&type=5&language=en_US)