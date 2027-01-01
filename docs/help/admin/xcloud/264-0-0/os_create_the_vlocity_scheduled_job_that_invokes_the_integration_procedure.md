---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6325659e53191f3666856f59c4e48f8cf73af8258d55df8bd969f2efcb53e815
title: Create the Vlocity Scheduled Job that Invokes the Integration Procedure (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_vlocity_scheduled_job_that_invokes_the_integration_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_vlocity_scheduled_job_that_invokes_the_integration_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f76abd4d99be3ca2455d90a6aceef05ce975fe736cd4aca023f8fa10ae7e7dd
description: For the managed package runtime, the third step in creating the Batch Action example is to create the Vlocity Scheduled Job that invokes the Integration Procedure.
products:
  - Omnistudio
release: "264"
---
# Create the Vlocity Scheduled Job that Invokes the Integration Procedure (Managed Package)

For the managed package runtime, the third step in creating the Batch Action example is to create the Vlocity Scheduled Job that invokes the Integration Procedure.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Vlocity Scheduled Jobs tab and click **New**.
    
    If you can't find this tab, see [Create a Custom Object Tab](https://help.salesforce.com/articleView?id=creating_custom_object_tabs.htm&amp;type=5&language=en_US) in the Salesforce help.
2. Specify the following settings:
    
    If you don't see these fields, see the [Customize Record Details with Page Layouts](https://trailhead.salesforce.com/en/content/learn/modules/lex_customization/lex_customization_page_layouts) Trailhead module.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176458e81">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176458e87">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e81 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e87 ">
                  <p style="margin-bottom:0;">Run DR Load</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e81 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e87 ">
                  <p style="margin-bottom:0;">(checked)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e81 ">
                  <p style="margin-bottom:0;">Batch Size</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e87 ">
                  <p style="margin-bottom:0;">2</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e81 ">
                  <p style="margin-bottom:0;">Data Source Type</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e87 ">
                  <p style="margin-bottom:0;">List Input</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e81 ">
                  <p style="margin-bottom:0;">Frequency</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e87 ">
                  <p>Hourly</p>
                  <p style="margin-bottom:0;">(A Frequency value isn't required if you invoke a Scheduled Job using a Batch Action, but it is required if you run the job by itself.)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e81 ">
                  <p style="margin-bottom:0;">Job Queue</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e87 ">
                  <p style="margin-bottom:0;">Low</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e81 ">
                  <p style="margin-bottom:0;">Process Name</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e87 ">
                  <p style="margin-bottom:0;">Documentation_CreateContactsForAccount</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e81 ">
                  <p style="margin-bottom:0;">Process Type</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e87 ">
                  <p style="margin-bottom:0;">Integration Procedure</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e81 ">
                  <p style="margin-bottom:0;">Email Address List</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e87 ">
                  <p style="margin-bottom:0;">(your email)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e81 ">
                  <p style="margin-bottom:0;">Send Email On</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d176458e87 ">
                  <p style="margin-bottom:0;">Finish</p>
                </td>

              </tr>
            </tbody>
          </table>
3. Click **Save**.

What’s next: [Create the Integration Procedure that Invokes the Vlocity Scheduled Job (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_that_invokes_the_vlocity_scheduled_job.htm&release=264.0.0&type=5 "For the managed package runtime, the fourth step in creating the Batch Action example is to create the Integration Procedure that invokes the Vlocity Scheduled Job.").