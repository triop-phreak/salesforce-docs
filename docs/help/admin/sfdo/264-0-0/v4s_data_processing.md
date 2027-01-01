---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e46cbe7a9cd1536f40e704bc376b968b96b377c10b5d51013045141d684b810
title: Restrict Data Processing for Volunteers for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_data_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_data_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15eb8cc2f810321eccffe33446c87370e59e57b58550b3b9035e58c9f22f2950
description: Learn how to restrict or limit data access and processing in Volunteers for Salesforce.
products:
  - Nonprofit
release: "264"
---
# Restrict Data Processing for Volunteers for Salesforce

Learn how to restrict or limit data access and processing in Volunteers for Salesforce.

- **[Restrict Data Processing](https://help.salesforce.com/s/articleView?id=sfdo.v4s_data_processing.htm&release=264.0.0&type=5)**  
    To comply with certain data protection and privacy regulations, you may be required to restrict certain of your constituents' data within Salesforce, including for Volunteers for Salesforce.

## Restrict Data Processing

To comply with certain data protection and privacy regulations, you may be required to restrict certain of your constituents' data within Salesforce, including for Volunteers for Salesforce.

We offer the following examples of common requests and considerations to help you plan how best to honor constituent requests around restrictions of data processing. These are only suggestions for your review, and not guaranteed steps for ensuring compliance with any legal rule.

Keep in mind that addressing constituent requests, including those provided for under the GDPR, can be challenging. A one-size-fits-all strategy may not always work, and you may need to adjust your approach when balancing organizational needs and legal obligations. For example, if exporting personal data to satisfy a GDPR data portability request may violate someone else’s rights, you might consider narrowing the fields in scope rather than exporting all data. If deleting personal data to satisfy a GDPR erasure request may conflict with other requirements around record preservation, you might consider anonymizing certain fields rather than wholesale deletion.

As always, there are pros and cons to each approach, including legal and business impacts and risks, and you are responsible for your own compliance obligations in your use of the Salesforce Services and Salesforce.org applications. You should work with your advisors, including legal counsel, to determine whether you are covered under a legal requirement, and come up with a compliance plan that’s best for your organization.

Salesforce resources:

- [Restriction of Processing: Restrict How to Process Personal Data](https://help.salesforce.com/articleview?id=restriction_of_processing.htm&type=5)
- [Export Backup Data](https://help.salesforce.com/articleview?id=admin_exportdata.htm&type=5)
- [Export results of SOQL query from workbench](https://help.salesforce.com/articleview?id=000205697&type=1)
- [Export Data with Data Loader](https://developer.salesforce.com/docs/atlas.en-us.208.0.dataloader.meta/dataloader/exporting_data.htm)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/images/icon_important.png)

Important Remember to review both Salesforce Platform documentation AND Salesforce.org product-specific documentation. In addition to the information in this table, review:

- [Restrict Data Processing for Sales Cloud](https://help.salesforce.com/articleview?id=restriction_of_processing_sales.htm&type=5)
- [Restrict Data Processing for Salesforce Platform](https://help.salesforce.com/articleview?id=restriction_of_processing_platform.htm&type=5)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:40%">
            <col style="width:20%">
            <col style="width:40%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6726e147">Common Constituent Request</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6726e150">Actions to Consider</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6726e153">Things to Consider</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d6726e147 ">
                <p>A constituent reported that the personal
                  data you have on file for her is inaccurate. </p>
                <p style="margin-bottom:0;">Because of those errors, she wants you to stop processing her
                  data until you’ve verified the data’s accuracy.</p>
              </td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d6726e150 ">
                <a href="https://help.salesforce.com/articleview?id=exporting_data.htm&amp;type=5&amp;language=en_us" target="_blank">Export Data</a>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d6726e153 ">
                <p>Export the constituent’s data to retain
                  it. Then, delete her data from Salesforce. </p>
                <p style="margin-bottom:0;">Work with your constituent to verify the data’s accuracy. Then,
                  get her approval to resume processing her data.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d6726e147 ">A constituent has stopped volunteering
                with your organization. You no longer need the data but the
                volunteer has asked that you keep his data because he’s involved in
                a legal proceeding that might require the data, but requested you
                stop all processing of the data.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d6726e150 ">
                <a href="https://help.salesforce.com/articleview?id=exporting_data.htm&amp;type=5&amp;language=en_us" target="_blank">Export Data</a>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d6726e153 ">
                <p>Export the volunteer’s data to retain it.
                  Then, delete his data from Salesforce. </p>
                <p style="margin-bottom:0;"><strong>NOTE</strong>: In order to preserve
                  Volunteer Hours metrics, consider assigning Volunteer Hours to
                  an anonymous or placeholder Contact record. </p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Common Constituent Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d6726e147 ">A constituent has requested that you keep
                his data on file but does not want you to profile him or analyze the
                data in any way.</td>

              <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d6726e150 ">
                <a href="https://help.salesforce.com/articleview?id=exporting_data.htm&amp;type=5&amp;language=en_us" target="_blank">Export Data</a>
              </td>

              <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d6726e153 ">Export the constituent’s data to retain
                it. Then, delete his data from Salesforce.</td>

            </tr>
          </tbody>
        </table>