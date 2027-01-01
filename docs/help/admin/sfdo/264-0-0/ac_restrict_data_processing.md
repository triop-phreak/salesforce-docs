---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7feede87583540ac273c86cef14dd0c32945fce3a41c823d16a0e08d202ddbb4
title: Restrict Data Processing for Admissions Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ac_restrict_data_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ac_restrict_data_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a952237491e777bae80422833a9152b0d262cfe6e16faf21dc7e8a85f81fcb1
description: Learn how to restrict or limit data access and processing in Admissions Connect.
products:
  - Education
release: "264"
---
# Restrict Data Processing for Admissions Connect

Learn how to restrict or limit data access and processing in Admissions Connect.

- **[Restrict Data Processing](https://help.salesforce.com/s/articleView?id=sfdo.ac_restrict_data_processing.htm&release=264.0.0&type=5)**  
    To comply with certain data protection and privacy regulations, you may be required to restrict certain of your constituents' data within Salesforce, including for Admissions Connect.

## Restrict Data Processing

To comply with certain data protection and privacy regulations, you may be required to restrict certain of your constituents' data within Salesforce, including for Admissions Connect.

We offer the following examples of common requests and considerations to help you plan how best to honor constituent requests around restrictions of data processing. These are only suggestions for your review, and not guaranteed steps for ensuring compliance with any legal rule.

Keep in mind that addressing constituent requests, including those provided for under the GDPR, can be challenging. A one-size-fits-all strategy may not always work, and you may need to adjust your approach when balancing organizational needs and legal obligations. For example, if exporting personal data to satisfy a GDPR data portability request may violate someone else’s rights, you might consider narrowing the fields in scope rather than exporting all data. If deleting personal data to satisfy a GDPR erasure request may conflict with other requirements around record preservation, you might consider anonymizing certain fields rather than wholesale deletion.

As always, there are pros and cons to each approach, including legal and business impacts and risks, and you are responsible for your own compliance obligations in your use of the Salesforce Services and Salesforce.org applications. You should work with your advisors, including legal counsel, to determine whether you are covered under a legal requirement, and come up with a compliance plan that’s best for your organization.

Salesforce resources:

- [Restriction of Processing: Restrict How to Process Personal Data](https://help.salesforce.com/articleview?id=restriction_of_processing.htm&type=5)
- [Export Backup Data](https://help.salesforce.com/articleview?id=admin_exportdata.htm&type=5)
- [Export results of SOQL query from workbench](https://help.salesforce.com/articleview?id=000205697&type=1)
- [Export Data with Data Loader](https://developer.salesforce.com/docs/atlas.en-us.208.0.dataloader.meta/dataloader/exporting_data.htm)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_important.png)

Important Remember to review both Salesforce Platform documentation AND Salesforce.org product-specific documentation. In addition to the information in this table, review:

- [Restrict Data Processing for Sales Cloud](https://help.salesforce.com/articleview?id=restriction_of_processing_sales.htm&type=5)
- [Restrict Data Processing for Salesforce Platform](https://help.salesforce.com/articleview?id=restriction_of_processing_platform.htm&type=5)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:28.57142857142857%">
            <col style="width:28.57142857142857%">
            <col style="width:42.857142857142854%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20816e144">Common Constituent Request</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20816e147">Actions to Consider</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20816e150">Things to Consider</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d20816e144 ">An applicant or constituent has reported
                that the personal data you have on file for her is inaccurate.
                Because of those errors, she wants you to stop processing her data
                until you’ve verified the data’s accuracy.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d20816e147 ">
                <a href="https://help.salesforce.com/articleview?id=exporting_data.htm" target="_blank">Export Data</a>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d20816e150 ">
                <p>Export the person’s data to retain it. Then,
                  delete the data from Salesforce.</p>
                <p>Work with the person to verify the data’s
                  accuracy. Then, get her approval to resume processing her
                  data.</p>
                <p style="margin-bottom:0;">Alternatively, if your org uses the Individual
                  object, use HasOptedOutProcessing via the SOAP API to flag the
                  person’s data.</p>
              </td>

            </tr>
          </tbody>
        </table>