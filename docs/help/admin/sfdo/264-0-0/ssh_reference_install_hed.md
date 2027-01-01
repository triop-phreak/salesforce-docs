---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4b9ce37ded94843f5fff03e8dea49dda1ac88c77b82dcb4275c6bb888fe61bf
title: Student Success Hub Higher Ed Installation Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_reference_install_hed.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_install_hed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 328f83d2cafbe8ff37925dbed7233e8331e7e4defc046fa609beda7a514d8ed0
description: Understand what's included in the installation plans for higher ed Student Success Hub orgs.
products:
  - Nonprofit
  - Education
release: "264"
---
# Student Success Hub Higher Ed Installation Reference

Understand what's included in the installation plans for higher ed Student Success Hub orgs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

- **[Higher Ed Installation Suggestions and Best Practices](https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_install_hed.htm&release=264.0.0&type=5)**  
    Discover ways to help ensure a smooth installation of Student Success Hub for higher education.
- **[Higher Ed Base Plan](https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_install_hed.htm&release=264.0.0&type=5)**  
    The base plan installs the minimal core packages required to run Student Success Hub: Education Data Architecture, Student Success Hub, and Pathways. It also installs required unpackaged metadata. The base plan is required for all orgs.
- **[Higher Ed Metadata Plans](https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_install_hed.htm&release=264.0.0&type=5)**  
    Higher Ed metadata plans provide sample reports, dashboards, and permission sets that you can customize for your institution. Customizing with sample metadata saves time and reduces errors.

## Higher Ed Installation Suggestions and Best Practices

Discover ways to help ensure a smooth installation of Student Success Hub for higher education.

- We recommend that you execute all of the steps in the installer plans, including optional steps. Completing all steps reduces errors and ensures that you have all of the configurations in place for customizing your org.
- Some recommended steps require the successful completion of earlier recommended steps. If you skip recommended steps and encounter errors, re-run the installer with all recommended steps selected.
- We recommend that you install SSH into a new org that has no customizations. Installing SSH into an existing org can affect your custom metadata.
- Do _not_ deploy optional metadata configurations directly to a live production environment. Instead, deploy to a new sandbox environment, customize configurations for your org, and then migrate to production.

## Higher Ed Base Plan

The base plan installs the minimal core packages required to run Student Success Hub: Education Data Architecture, Student Success Hub, and Pathways. It also installs required unpackaged metadata. The base plan is required for all orgs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note After you install SSH, there's some configuration that you need to do before you get started. To install the additional plans (such as Sample Support Reports and Dashboards or Sample Permission Sets), complete the following tasks. For details, see [Install Student Success Hub for Higher Education](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_install_hed.htm&release=264.0.0&type=5 "Learn how to install Student Success Hub for a higher ed org, including the core managed packages and required unmanaged metadata.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41241e168">Step</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41241e171">Description</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41241e174">Installation</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e168 ">
                <p style="margin-bottom:0;">EDA - Account Record Types</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e171 ">
                <p style="margin-bottom:0;">Deploys Account record types for EDA.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e174 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e168 ">
                <p style="margin-bottom:0;"> EDA - Contact Key Affiliation Fields</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e171 ">
                <p style="margin-bottom:0;">Deploys Contact Key Affiliation fields for
                  EDA.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e174 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e168 ">
                <p style="margin-bottom:0;">Install EDA</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e171 ">
                <p style="margin-bottom:0;">Updates or installs the Education Data
                  Architecture managed package.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e174 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e168 ">
                <p style="margin-bottom:0;"> EDA - Case Behavior Record Types</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e171 ">
                <p style="margin-bottom:0;">Deploys Case Behavior record types for
                  EDA.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e174 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e168 ">
                <p style="margin-bottom:0;"> EDA - Course Connection Record Types</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e171 ">
                <p style="margin-bottom:0;">Deploys Course Connection record types for
                  EDA.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e174 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e168 ">
                <p style="margin-bottom:0;">EDA - Facility Display Name Formula Field</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e171 ">
                <p style="margin-bottom:0;">Deploys the Facility Display Name formula
                  field for EDA.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e174 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e168 ">EDA - Health Check</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e171 ">Validates EDA Settings related to
                Accounts, Affiliation mappings, Reciprocal Relationships, and Course
                Connections.</td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e174 ">Required</td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e168 ">
                <p style="margin-bottom:0;">Install Pathways</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e171 ">
                <p style="margin-bottom:0;">Updates or installs the Pathways managed
                  package.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e174 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e168 ">
                <p style="margin-bottom:0;">Student Success Hub - Prerequisite Record
                  Types</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e171 ">
                <p style="margin-bottom:0;">Deploys required record types for the Event
                  and Case objects.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e174 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e168 ">
                <p style="margin-bottom:0;">Install SSH</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e171 ">
                <p style="margin-bottom:0;">Installs the latest version of the Student
                  Success Hub managed package.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e174 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e168 ">
                <p style="margin-bottom:0;">Student Success Hub - Unpackaged Metadata</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e171 ">
                <p style="margin-bottom:0;">Deploys unpackaged metadata, including record
                  types, custom tabs, and metadata associated with Lightning
                  pages.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e174 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e168 ">
                <p style="margin-bottom:0;"> Student Success Hub - Custom Settings</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e171 ">
                <p style="margin-bottom:0;">Inserts Student Success Hub custom
                  settings.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e174 ">
                <p style="margin-bottom:0;">Optional, recommended</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e168 ">Student Success Hub - Lightning
                App</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e171 ">Deploys the Student Success Hub Lightning
                app.</td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d41241e174 ">Required</td>

            </tr>
          </tbody>
        </table>

## Higher Ed Metadata Plans

Higher Ed metadata plans provide sample reports, dashboards, and permission sets that you can customize for your institution. Customizing with sample metadata saves time and reduces errors.

Install these plans by using the Installation Manager on the SSH Settings page in the Student Success Hub app. For instructions, see [Add Metadata to Your Student Success Hub Org](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_install_metadata.htm&release=264.0.0&type=5 "Use the Installation Manager in the Student Success Hub app to add unmanaged metadata to your org.").

Sample Reports and Dashboards

A sample dashboard and a set of underlying reports for Alerts.

Sample Support Reports and Dashboards

Sample reports and dashboards for staff and managers to assess student needs, trends, and team workloads.

Sample Permission Sets

Permission sets for higher ed support staff and student users.