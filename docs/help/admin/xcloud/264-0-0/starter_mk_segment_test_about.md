---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71f6e1cfa364e311ff7d27508f6010c320522f897e915e80c08d2ebdf32a6a87
title: Test Segments in Small Business Suites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/starter_mk_segment_test_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.starter_mk_segment_test_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59a425b3ac8399238b284adc5cb8869421be295dcd5673f0c0bee47d59b75638
description: Review email personalization and email delivery in the real world with test segments. A test segment contains your or your colleagues’ contact information so that you can review personalized, draft emails in your own inboxes. ​
products:
  - Cross Cloud
release: "264"
---
# Test Segments in Small Business Suites

Review email personalization and email delivery in the real world with test segments. A test segment contains your or your colleagues’ contact information so that you can review personalized, draft emails in your own inboxes. ​

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Free</strong>, <strong>Starter</strong>, and <strong>Pro Suite</strong> Editions.</td></tr></tbody></table>

## Things to Know About Test Segments

As you get acquainted with the marketing features in Salesforce Small Business Suites, consider creating a test segment to practice with. Here are a few things to keep in mind.

- Test email sends count toward email sending limits.
- A completed campaign isn’t reusable. When you’re satisfied with your tests, create a campaign and select the right email and segment.
- To remove test segment data from a report, open the Segment filter on the Performance dashboard and deselect any test segments.

## Building a Test Segment

To build a test segment, first create some leads or contacts who have something in common. For best results, use these guidelines.

- Create at least two test leads or contacts.
- Give each test record an OptIn value in the Consent Status field.
- Use different email addresses for each test contact. If you use the same address for multiple contacts, the email goes to the contact whose record was most recently updated.
- Make sure that you can access the test email addresses’ inboxes.
- For each test record, include at least one attribute that’s shared with all the others, such as Account Name equals ABC Testing, Co.

## Create a Test Segment

After you create some test records with your own contact information, create a segment for testing purposes.

1. From the Marketing app, select **Segments**, and then click **New**.
2. Give your segment a name, such as Test Segment, and save.
3. From the Related Attributes list, click **Account Contact**.
4. Find the Account Name field and drag it into the canvas.
5. From the operator dropdown, select **Is Equal To**, and enter ABC Testing Co. or whichever common account name you entered for your test records.
6. Verify that the population indicates the number of test records you expect, and save the segment.

## Segment References for Salesforce Small Business Suites Marketing

When you create a segment in Salesforce Small Business Suites, it helps to understand the data behind the filters. Details about available fields are in the Data Model Object reference guide.

To build a segment, choose from the available fields on a primary object or any of its related objects. To find out which standard fields are available, review the reference documentation in the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Data Model Objects">
            <caption>Data Model Objects</caption>
            <colgroup>
              <col style="width:40%">
              <col style="width:60%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13985e236">Object Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13985e239">Related Objects</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e236 ">
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_account_contact_dmo.htm" target="_blank">Account
                    Contact</a>
                </td>

                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e239 ">
                  <ul>
                    <li>Account</li>

                    <li>Case</li>

                    <li>Lead</li>

                    <li>Unified Individual</li>

                    <li>Unified Individual Contact Point Address</li>

                    <li>Unified Individual Contact Point Email</li>

                    <li>Unified Individual Contact Point Phone</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e236 ">
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_case.htm" target="_blank">Case</a>
                </td>

                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e239 ">
                  <ul>
                    <li>Account</li>

                    <li>Contact</li>

                    <li>Case ID</li>

                    <li>Parent Case</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e236 ">
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_email_engagement_dmo.htm" target="_blank">Email
                    Engagement</a>
                </td>

                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e239 ">
                  <ul>
                    <li>Bulk Email Message</li>

                    <li>Flow Element Run</li>

                    <li>Unified Individual</li>

                    <li>Unified Individual Contact Point Address</li>

                    <li>Unified Individual Contact Point Email</li>

                    <li>Unified Individual Contact Point Phone</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e236 ">
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_flow_dmo.htm" target="_blank">Flow</a>
                </td>

                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e239 ">
                  <ul>
                    <li>Campaign</li>

                    <li>Flow Version</li>

                    <li>Unified Individual</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e236 ">
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_flow_element_dmo.htm" target="_blank">Flow Element</a>
                </td>

                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e239 ">
                  <ul>
                    <li>Bulk Email Message</li>

                    <li>Flow Element Run</li>

                    <li>Flow Version</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e236 ">
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_flow_element_run_dmo.htm" target="_blank">Flow Element Run</a>
                </td>

                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e239 ">
                  <ul>
                    <li>Email Engagement</li>

                    <li>Flow Element</li>

                    <li>Flow Run</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e236 ">
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_flow_run_dmo.htm" target="_blank">Flow Run</a>
                </td>

                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e239 ">
                  <ul>
                    <li>Flow Element Run</li>

                    <li>Flow Version</li>

                    <li>Unified Individual</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e236 ">
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_flow_version_dmo.htm" target="_blank">Flow Version</a>
                </td>

                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e239 ">
                  <ul>
                    <li>Flow</li>

                    <li>Flow Element</li>

                    <li>Flow Run</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e236 ">
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_lead_dmo.htm" target="_blank">Lead</a>
                </td>

                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e239 ">
                  <ul>
                    <li>Account Contact</li>

                    <li>Opportunity</li>

                    <li>Unified Indv Contact Point Email</li>

                    <li>Unified Indv Contact Point Phone</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e236 ">
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_message_engagement_dmo.htm" target="_blank">Message
                    Engagement</a>
                </td>

                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e239 ">
                  <ul>
                    <li>Unified Individual</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e236 ">
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_opportunity_dmo.htm" target="_blank">Opportunity</a>
                </td>

                <td data-label="Related Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d13985e239 ">
                  <ul>
                    <li>Lead</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>