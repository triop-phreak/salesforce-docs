---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fdaeea1eb6560dc53fce8b1db4b69b3d797b0faa53789db3ca474532a991a9f
title: Student Success Hub K-12 Installation Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_reference_install_k12.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_install_k12.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 045dfca401dcd68432c570cdbf913e9c47563c3007358101c6b514947ff5d122
description: Understand what's included in the installation plans for K-12 Student Success Hub orgs.
products:
  - Nonprofit
  - Education
release: "264"
---
# Student Success Hub K-12 Installation Reference

Understand what's included in the installation plans for K-12 Student Success Hub orgs.

- **[K-12 Installation Suggestions and Best Practices](https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_install_k12.htm&release=264.0.0&type=5)**  
    Discover ways to help ensure a smooth installation of Student Success Hub for K-12.
- **[K-12 Base Plan](https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_install_k12.htm&release=264.0.0&type=5)**  
    The base plan installs the minimal, core packages required to run Student Success Hub: K-12 Architecture Kit, Education Data Architecture (EDA), and Student Success Hub. It also installs unpackaged metadata.
- **[Full Configuration Plan](https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_install_k12.htm&release=264.0.0&type=5)**  
    The full configuration plan deploys optional unmanaged metadata such as record types, page layouts, and profiles and permission sets. We recommend that all customers install the full configuration plan to help get Student Success Hub up and running. Install the full configuration plan after installing the base plan, and then customize the metadata for your school.
- **[Sample Data Plan](https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_install_k12.htm&release=264.0.0&type=5)**  
    The sample data plan deploys optional sample data that you can use to test or demo features. Sample data includes student and counselor personas (Users), district and school Accounts, and roles. Install the sample data plan after installing the base and full configuration plans. We recommend the sample data plan for partners.
- **[K-12 Metadata Plans](https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_install_k12.htm&release=264.0.0&type=5)**  
    Install these plans by using the Installation Manager on the SSH Settings page in the Student Success Hub app.

## K-12 Installation Suggestions and Best Practices

Discover ways to help ensure a smooth installation of Student Success Hub for K-12.

- We recommend that you execute all of the steps in the installer plans, including optional steps. Completing all steps reduces errors and ensures that you have all of the configurations in place for customizing your org.
- Some recommended steps require the successful completion of earlier recommended steps. If you skip recommended steps and encounter errors, re-run the installer with all recommended steps selected.
- We recommend that you install SSH into a new org that has no customizations. Installing SSH into an existing org can affect your custom metadata.
- Do **_not_** deploy optional metadata configurations directly to a live production environment. Instead, deploy to a new sandbox environment, customize configurations for your org, and then migrate to production.

## K-12 Base Plan

The base plan installs the minimal, core packages required to run Student Success Hub: K-12 Architecture Kit, Education Data Architecture (EDA), and Student Success Hub. It also installs unpackaged metadata.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14167e171">Step</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14167e174">Description</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14167e177">Installation</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">EDA - Account Record Types</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Deploys Account record types for EDA.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">EDA - Contact Key Affiliation Fields</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Deploys Contact Key Affiliation fields for
                  EDA.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">Install EDA</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Updates or installs the Education Data
                  Architecture managed package.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">EDA - Case Behavior Record Types</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Deploys Case Behavior record types for
                  EDA.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;"> EDA - Course Connection Record Types</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Deploys Course Connection record types for
                  EDA.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;"> EDA - Facility Display Name Formula Field</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Deploys the Facility Display Name formula
                  field for EDA.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">EDA - Health Check</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">Validates EDA Settings related to
                Accounts, Affiliation mappings, Reciprocal Relationships, and Course
                Connections.</td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">Required</td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;"> Student Success Hub - Prerequisite Record
                  Types</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Deploys required record types for the Event
                  and Case objects.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">Install SSH</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Installs the latest version of the Student
                  Success Hub managed package.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">Student Success Hub - Unpackaged Metadata</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Deploys unpackaged metadata, including record
                  types, custom tabs, and metadata associated with Lightning
                  pages.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">Student Success Hub - Custom Settings</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Inserts Student Success Hub custom
                  settings.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Optional, recommended</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">K-12 Architecture Kit - Add Application Type
                  Picklist Values</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Deploys picklist values for the Application
                  Type field on the K-12 Architecture Kit Application object.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">K-12 Architecture Kit - Add Behavior Response
                  Type Picklist Values</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Deploys picklist values for the Type field on
                  the K-12 Architecture Kit Behavior Response object.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">K-12 Architecture Kit - Add Case Category Type
                  Picklist Values</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Deploys picklist values for the K-12
                  Architecture Kit custom Category field on the Case object.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">K-12 Architecture Kit - Add Case Location Type
                  Picklist Values</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Deploys picklist values for the K-12
                  Architecture Kit custom Location field on the Case object.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">K-12 Architecture Kit - Add Behavior
                  Involvement Role Picklist Values</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Deploys picklist values for the Role field on
                  the K-12 Architecture Kit Behavior Involvement object.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">K-12 Architecture Kit - Add Relationship
                Type Picklist Values</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">Deploys picklist values for the Type field
                on the K-12 Architecture Kit Relationship object.</td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">Required</td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">K-12 Architecture Kit - Add Contact Gender
                Picklist and RecordType Values</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">Deploys picklist values for the K-12
                Architecture Kit custom Gender field and custom record types for the
                Contact object.</td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">Required</td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">K-12 Architecture Kit - Prerequisite Record
                  Types</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Deploys required record types for the Account,
                  Case, Contact, Behavior Involvement, and Behavior Response
                  objects.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">Install K-12 Architecture Kit</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Installs the latest version of the K-12
                  Architecture Kit managed package.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">K-12 Architecture Kit - Metadata and
                  Configuration</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Deploys unpackaged metadata for K-12
                  Architecture Kit including record types, Reports and Dashboards,
                  metadata associated with Lightning pages, object customizations,
                  object translations, and translation settings.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">K-12 Architecture Kit - Course Connections</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Enables Course Connections in K-12
                  Architecture Kit.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e171 ">
                <p style="margin-bottom:0;">Deploy K-12 Architecture Kit App Tile</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e174 ">
                <p style="margin-bottom:0;">Deploys the K-12 Architecture Kit Lightning
                  app.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e177 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
          </tbody>
        </table>

## Full Configuration Plan

The full configuration plan deploys optional unmanaged metadata such as record types, page layouts, and profiles and permission sets. We recommend that all customers install the full configuration plan to help get Student Success Hub up and running. Install the full configuration plan after installing the base plan, and then customize the metadata for your school.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14167e683">Step</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14167e686">Description</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14167e689">Installation</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e683 ">
                <p style="margin-bottom:0;">Student Success Hub - Unpackaged Metadata</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e686 ">
                <p style="margin-bottom:0;">Deploys unpackaged K-12 metadata including
                  Reports and Dashboards, Flows, page layouts, object
                  customizations, the Attendance path on the Alert object, quick
                  actions, user roles, and metadata associated with Lightning
                  pages.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e689 ">
                <p style="margin-bottom:0;">Optional, recommended</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e683 ">
                <p style="margin-bottom:0;">Student Success Hub - Sample Sharing Rules</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e686 ">
                <p style="margin-bottom:0;">Deploys sample sharing rules for the Alert,
                  Success Plan, and Success Plan Template objects.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e689 ">
                <p style="margin-bottom:0;">Optional, recommended</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e683 ">
                <p style="margin-bottom:0;">Student Success Hub - Lightning App and
                  Support Staff Profile</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e686 ">
                <p style="margin-bottom:0;">Deploys the Student Success Hub Lightning app
                  and the K-12 support staff profile.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e689 ">
                <p style="margin-bottom:0;">Optional, recommended</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e683 ">
                <p style="margin-bottom:0;">Student Success Hub - Support Staff Permission
                  Set</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e686 ">
                <p style="margin-bottom:0;">Deploys a permission set for the support staff
                  profile.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e689 ">
                <p style="margin-bottom:0;">Optional, recommended</p>
              </td>

            </tr>
          </tbody>
        </table>

## Sample Data Plan

The sample data plan deploys optional sample data that you can use to test or demo features. Sample data includes student and counselor personas (Users), district and school Accounts, and roles. Install the sample data plan after installing the base and full configuration plans. We recommend the sample data plan for partners.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14167e819">Step</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14167e822">Description</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14167e825">Installation</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e819 ">
                <p style="margin-bottom:0;">Student Success Hub - Sample Data</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e822 ">
                <p style="margin-bottom:0;">Deploys unpackaged K-12 sample data to the
                  org, including Account data, Alerts, Cases, Contacts, Success
                  Plan Templates, and Users.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e825 ">
                <p style="margin-bottom:0;">Required</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e819 ">Student Success Hub - Sample Student
                Photo</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e822 ">Uploads a photo for the Student Success
                Hub student persona.</td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e825 ">Optional, recommended</td>

            </tr>
            <tr class="">
              <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e819 ">
                <p style="margin-bottom:0;">Student Success Hub - Sample Counselor
                  Photo</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e822 ">
                <p style="margin-bottom:0;">Uploads a photo for the Student Success Hub
                  counselor persona.</p>
              </td>

              <td data-label="Installation" class="slds-cell-wrap" style="vertical-align:top;" headers="d14167e825 ">
                <p style="margin-bottom:0;">Optional, recommended</p>
              </td>

            </tr>
          </tbody>
        </table>

## K-12 Metadata Plans

Install these plans by using the Installation Manager on the SSH Settings page in the Student Success Hub app.

For instructions, see [Add Metadata to Your Student Success Hub Org](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_install_metadata.htm&release=264.0.0&type=5 "Use the Installation Manager in the Student Success Hub app to add unmanaged metadata to your org.").

Sample Reports and Dashboards

A sample dashboard and a set of underlying reports for Alerts.

Sample Support Reports and Dashboards

Sample reports and dashboards for staff and managers to assess student needs, trends, and team workloads.

Sample Permission Set

A permission set for K-12 support staff.