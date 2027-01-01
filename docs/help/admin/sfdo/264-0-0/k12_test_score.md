---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e14bd1440ffa0c6353378fa21b5b803cb90456ca1a521bacd7214ea7daa309be
title: Test Score
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/k12_test_score.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.k12_test_score.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04134faae19e683e070b738cca0347bfdb1dd7bc2691b2bd62d80bf2b079ca12
description: The score on a section of a specific test or a composite score.
products:
  - Education
release: "264"
---
# Test Score

The score on a section of a specific test or a composite score.

- **[Sample Uses for Test Score](https://help.salesforce.com/s/articleView?id=sfdo.k12_test_score.htm&release=264.0.0&type=5)**  
    Relate a Test Score with a Test to track a prospective student's composite (overall) scores on tests like the SAT or GRE. Alternatively, track section-specific scores to assess student readiness for a post-high school education.
- **[Configure Test Score](https://help.salesforce.com/s/articleView?id=sfdo.k12_test_score.htm&release=264.0.0&type=5)**  
    Keep the Test Score object up to date and add custom metadata.
- **[Create a Test Score Record](https://help.salesforce.com/s/articleView?id=sfdo.k12_test_score.htm&release=264.0.0&type=5)**  
    Use these steps to create a test score record in K-12 Architecture Kit.

## Sample Uses for Test Score

Relate a Test Score with a Test to track a prospective student's composite (overall) scores on tests like the SAT or GRE. Alternatively, track section-specific scores to assess student readiness for a post-high school education.

For example, consider individually tracking the math, evidence-based reading, and writing scores of the SAT to determine which subjects students need more help preparing for.

## Configure Test Score

Keep the Test Score object up to date and add custom metadata.

### Keep Up with Test Score Updates

Consider these updates, depending on which version of

K-12 Architecture Kit

you originally installed:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21437e125">If Installed Before Version</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21437e128">Configuration Task</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d21437e125 "><span id="configure_test_score__ph-1-22"><a name="configure_test_score__ph-1-22"><!-- --></a>1.22</span></td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d21437e128 ">
                  <p> For more information, see <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_add_custom_picklist_values.htm" target="_blank">Add Custom Fields and Picklist Values</a>.</p>
                  <ul>
                    <li>
                      <p>Add the following fields to your page layouts, as needed.</p>
                      <ul>
                        <li>
                          <p>Credentialing Identifier</p>
                        </li>

                        <li>
                          <p>Letter Score</p>
                        </li>

                        <li>
                          <p>Status</p>
                        </li>

                      </ul>

                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d21437e125 ">1.8</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d21437e128 ">
                  <p>Create a K-12 All Test Scores list view:</p>
                  <ul>
                    <li>
                      <p>Sharing Settings: All users can see this list view</p>
                    </li>

                    <li>
                      <p>Filter by Owner: All test scores </p>
                    </li>

                    <li>
                      <p>Display order: Test Score Name, Test Type, Subject Area, Score, Percentile.
                        See&nbsp;<a href="https://help.salesforce.com/articleview?id=customviews_lex.htm&amp;type=5" target="_blank">Create or Clone a List View</a>.</p>
                    </li>

                    <li>
                      <p>Add K-12 All Test Scores as a related list on Test. For more information,
                        see&nbsp;<a href="https://help.salesforce.com/s/articleview?id=sfdo.k12_display_cust_obj_post_rel.htm" target="_blank">Display a New Custom Object After a Product
                          Release</a>.</p>
                    </li>

                    <li>
                      <p>Compact Layout with fields in this order: Test Name, Contact, Test Type, Test
                        Date</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d21437e125 ">&nbsp;</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d21437e128 ">
                  <p style="margin-bottom:0;">Add the following quick actions to the Test Score page layout to make them
                    available from Salesforce Mobile and Lightning Experience Actions bar: Edit, New
                    Note, Printable View, Change Owner, Clone, and Delete.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d21437e125 ">&nbsp;</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d21437e128 ">
                  <p>Configure the New Case quick action:</p>
                  <ol>
                    <li>
                      <p>Ensure the correct user profiles have permission to specify a new record type
                        for the Case object.</p>
                    </li>

                    <li>
                      <p>Edit the unmanaged New Case global action to specify an Incident record type
                        for Case.</p>
                    </li>

                    <li>
                      <p>On the Test Score page layout, replace the default New Case quick action with
                        the New Case action provided in this update. If you see two New Case quick
                        actions, use the unmanaged one (<strong>not</strong> k12kit__New Case).</p>
                    </li>

                  </ol>
                </td>

              </tr>
            </tbody>
          </table>

### Add Custom Metadata to Test Score Records

With Custom Metadata Types, you can create your own setup objects whose records are metadata rather than data. You can add a definition of a test score that includes how the test is graded, the scoring range, and the passing value.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/resources-product/images/setup.png), then click **Setup**.
2. In the Quick Find box, search for and select **Custom Metadata Types**.
3. Next to Test Score Definition, click **Manage Records**.
4. Enter the relevant information and click **Save**. Or click **Save & New** to create another Test Score Definition.

## Create a Test Score Record

Use these steps to create a test score record in K-12 Architecture Kit.

1. From the Test record related to this score, click **New** on the Test Scores related list.
2. Enter relevant details about this Test Score.
3. Click **Save**. Or, if you're creating multiple Test Score records, click **Save & New**.