---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 574bc54119bd460c7b318aa1866c8f2007841a076203ddefe43c96edf2352a3f
title: Checking Configurations for Offers and Specifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_checking_configurations_for_offers_and_specifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_checking_configurations_for_offers_and_specifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c6c03706e4ab04762d7c1480a71bc42784086fc63f42fb7c6145af00acc32f1
description: You can check that your commercial products are correctly configured for the Specification Type value. Use these reports to identify mismatched bundled products or products with no specification type.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Checking Configurations for Offers and Specifications

You can check that your commercial products are correctly configured for the **Specification Type** value. Use these reports to identify mismatched bundled products or products with no specification type.

You can view the reports by running the jobs in the Vlocity CMT Administration tab, as described in the following table. The reports are sent to the email address of the user who runs the job.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d407341e40">
              <p style="margin-bottom:0;">Purpose</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d407341e46">
              <p style="margin-bottom:0;">Job</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d407341e40 ">
              <p style="margin-bottom:0;">Identify products with no <strong class="uicontrol">Specification Type</strong> value.</p>
            </td>

            <td data-label="Job" class="slds-cell-wrap" style="vertical-align:top;" headers="d407341e46 ">
              <p style="margin-bottom:0;">AUDIT PRODUCT SPECIFICATION TYPE</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d407341e40 ">
              <p style="margin-bottom:0;">Identify bundled products with mismatched <strong class="uicontrol">Specification Type</strong> values.</p>
            </td>

            <td data-label="Job" class="slds-cell-wrap" style="vertical-align:top;" headers="d407341e46 ">
              <p style="margin-bottom:0;">AUDIT PRODUCT STRUCTURE</p>
            </td>

          </tr>
        </tbody>
      </table>

For the AUDIT PRODUCT SPECIFICATION TYPE job, the email shows a list of product specifications that do not have a **Specification Type** value. It shows the name, the **Product Code** value, and the ID for each product specification. The email will be similar to the following example.

![Example of email report for the the AUDIT PRODUCT SPECIFICATION TYPE job](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_offer_spec_job_missing_type_email_upc.png)

For the AUDIT PRODUCT STRUCTURE job, the email shows a list of parent and child products that do not have matching **Specification Type** values. To identify the mismatch, compare the Parent Specification Type and Child Specification Type columns. Parent and child products must have the same specification type.

In the following example, the Double Play Medium item is a parent product in a bundle and has a **Specification Type** values of Product. It has a child product called Internet Medium that is set as an Offer.

![Example for the Double Play Medium item](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_offer_spec_job_structure_email_upc.png)

1. From the App Launcher, search for and open Vlocity CMT Administration.
2. In the Admin Console table, click **Report Jobs**.
    
    ![Start buttons for the audit jobs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_offer_spec_jobs_upc.png)
3. Click **Start** for the report you want to run.
    
    You receive an email with the job name in the subject line.
4. To fix identified issues, see [Configuration for Offer Specification Realization](https://help.salesforce.com/s/articleView?id=ind.comms_configuration_for_offer_specification_realization.htm&release=264.0.0&type=5 "Product specifications and offers can be simple (stand-alone) or part of a bundle. Offers can be associated with object types or product specifications.").