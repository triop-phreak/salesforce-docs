---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce199777ab4388d1ada9ac121bfd482f3f07a6b9dcd967bc2c0d95fe6cde13e8
title: Import/Export Checklist in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_import_export_checklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_import_export_checklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b7c414f98041e367cad6dc62c4d5b1317c2c566924b15405f2e4f05616d2820
description: Plan, build, and maintain B2C Commerce import and export feeds through design, development on each instance type, and deployment.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import/Export Checklist in B2C Commerce

Plan, build, and maintain B2C Commerce import and export feeds through design, development on each instance type, and deployment.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Design Tasks for Import/Export Feeds

Complete these tasks in the design phase of your B2C Commerce project.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d121181e49">Task</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d121181e49 ">
              <p>Determine the number of import feeds that you want to create. </p>
              <ul>
                <li>Consider how often to update each type of object. For example, update price books more frequently than catalog data.</li>

                <li>Consider whether the objects depend on other objects. For example, update campaigns and promotions together, because
                  each campaign is a collection of promotions and requires them.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d121181e49 ">
              <p style="margin-bottom:0;">Determine the number of export feeds that you want to create.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d121181e49 ">
              <p>For each import feed, determine:</p>
              <ul>
                <li>The systems that export the import file</li>


                <li>The instances to import it into</li>


                <li>The import frequency</li>


                <li>The names of the files to import and their location</li>


                <li>The B2C Commerce or custom schema used for the import file</li>


                <li>The required import mode</li>


                <li>The security requirements, such as whether to use HTTPS or encryption to transfer the file</li>


                <li>The people with permission to move import files into the Impex/src folder or to run the job</li>


                <li>The person to contact if the feed doesn't complete</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d121181e49 ">
              <p>For each export feed, determine:</p>
              <ul>
                <li>The instances to export it from</li>

                <li>The schedule for export</li>

                <li>The names of the files to export and their location</li>

                <li>The schema or file structure used for the export file</li>

                <li>The security requirements, such as whether to use HTTPS or encryption to transfer the file</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d121181e49 ">
              <p style="margin-bottom:0;">Use the information that you've gathered to create a main feed diagram for
                your import feeds.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Development Tasks for Sandbox Instances

Complete these tasks on B2C Commerce sandbox instances in the site development phase of the project. Before you start development, check the B2C Commerce code repositories for code to help you advance your project. See [Salesforce Commerce Cloud GitHub Repositories and Access](https://developer.salesforce.com/docs/commerce/commerce-api/guide/b2c-github-repo-access.html).

| Task |
| --- |
| Create a feed-mapping file that maps fields in your existing systems to the fields in the B2C Commerce import schema. |
| Configure your backend system to produce the XML files required by the feed schema. Create a job on your backend system that automatically produces the import file. |
| Apply any transformations needed to enrich the data or reorganize the file. We recommend that you apply the transformations outside B2C Commerce. |
| Create users with appropriate privileges to import objects and run jobs. |
| Manually import files as needed by using Business Manager. |
| Create a template sandbox, configure it, and perform Site Import/Export to populate your other sandbox instances. |
| Create a cartridge for your import/export code, such as custom job steps, and add the cartridge to the site or organization path. |
| Create jobs that use import job steps for automated import feeds. See [Automate Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_automating_import_export.htm&release=264.0.0&type=5 "Automate recurring imports and exports in B2C Commerce with jobs that run import and export job steps on a schedule."). |
| Configure jobs to alert an admin if they don't complete in a specified amount of time. See [Set Failure Handling and Notifications for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_set_job_failure_handling.htm&release=264.0.0&type=5 "A B2C Commerce job runs steps that execute various tasks. Choose what the job does when it fails, and who receives an email notification of the failure."). |
| Record the average time that each job takes to run. Then make a job schedule. |

## Development Tasks for the Staging Instance

Complete these tasks on the B2C Commerce staging instance.

| Task |
| --- |
| Use Site Import/Export to transfer job schedules from a sandbox instance or create jobs for the instance. |
| Create users with appropriate privileges to import objects and run jobs. |
| Plan how to clean up import/export log files and archived site exports regularly. B2C Commerce doesn't remove them automatically. Create a custom job step that removes old files and run it in a scheduled job. See [Create Custom Job Steps](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-custom-job-steps.html). |
| If you're using SSL, create the public key infrastructure for your staging instance. |
| If a third party places files in the Impex/src folder but can't use WebDAV, configure the third party to use HTTP Post. |

## Development Tasks for the Production Instance

Complete these tasks on the B2C Commerce production instance.

| Task |
| --- |
| Use Site Import/Export to transfer job schedules from a sandbox instance or create jobs. |
| Create users with appropriate privileges to import objects and run jobs. |
| Use code replication to move your custom file transfer and import/export code from the staging instance to the production instance. |
| Create a scheduled job that exports your site regularly. |
| Create a scheduled job that archives your site export files regularly. |
| Create a scheduled job that cleans up import/export log files and archived site exports regularly. If you created the custom job step for staging, use code replication to add it to the instance. |
| If you're using SSL, create the public key infrastructure for your production instance. |

## Development Tasks for the Development Instance

Complete these tasks on the B2C Commerce development instance.

| Task |
| --- |
| Use Site Import/Export to transfer job schedules from the staging instance, or create jobs for the instance. |
| Create users with appropriate privileges to import objects and run jobs. |
| Use code replication to move your custom file transfer and import/export code from the staging instance to the development instance. See [Code Replication Processes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_code_replication_processes.htm&release=264.0.0&type=5 "Each code replication process transfers a code version, activates a transferred code version, transfers and activates a code version, or reverts the active code version on the most recent target instance."). |

## Import/Export Deployment and Maintenance

Deploy B2C Commerce import/export code the same way as ordinary code. If you don't manage deployment programmatically, also archive files and clean up the archives. If you run an import from Business Manager, Business Manager removes the log file automatically when you delete the import record. If you run the import programmatically, B2C Commerce doesn't clean up the log file, so clean up the log files yourself.

To troubleshoot a problem with your production site, export the site metadata and import it into a sandbox.

#### See Also

- [Overview of the Import/Export Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_overview_of_the_import_export_process.htm&release=264.0.0&type=5 "Follow a set of basic steps to import data into and export data from a B2C Commerce instance.")
- [Import/Export Methods in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_export_methods.htm&release=264.0.0&type=5 "B2C Commerce offers several ways to add data to or extract data from your instance database.")
- [Business Manager Import and Export Privileges in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_business_manager_import_export_privileges.htm&release=264.0.0&type=5 "Give B2C Commerce users the Business Manager permissions that they need for Site Import/Export, the Import/Export modules, WebDAV access, and import/export jobs.")