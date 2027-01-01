---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02792d9323ff4d4ca424cb225ef622dc71f0a29e5f3ff242791dd1fc687e9491
title: Test Score
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_test_score.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_test_score.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52f10ad74081881e3ad2cfffda25579af59df74013c0fdb79c62e68aea526e30
description: The score on a section of a specific test or a composite score.
products:
  - Education
release: "264"
---
# Test Score

The score on a section of a specific test or a composite score.

- **[Sample Uses for Test Score](https://help.salesforce.com/s/articleView?id=sfdo.eda_test_score.htm&release=264.0.0&type=5)**  
    Relate a Test Score with a Test to track a prospective student's composite (overall) scores on tests like the SAT or GRE. Alternatively, track section-specific scores to assess student readiness for a post-high school education.
- **[Configure Test Score](https://help.salesforce.com/s/articleView?id=sfdo.eda_test_score.htm&release=264.0.0&type=5)**  
    Keep the Test Score object up to date and add custom metadata.
- **[Create a Test Score Record](https://help.salesforce.com/s/articleView?id=sfdo.eda_test_score.htm&release=264.0.0&type=5)**  
    Use these steps to create a test score record in Education Data Architecture.

## Sample Uses for Test Score

Relate a Test Score with a Test to track a prospective student's composite (overall) scores on tests like the SAT or GRE. Alternatively, track section-specific scores to assess student readiness for a post-high school education.

For example, consider individually tracking the math, evidence-based reading, and writing scores of the SAT to determine which subjects students need more help preparing for.

## Configure Test Score

Keep the Test Score object up to date and add custom metadata.

### Keep Up with Test Score Updates

Consider these updates, depending on which version of

Education Data Architecture

you originally installed:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18417e125">If Installed Before Version</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18417e128">Configuration Task</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d18417e125 "><span id="configure_test_score__ph-1-118"><a name="configure_test_score__ph-1-118"><!-- --></a>1.118</span></td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18417e128 ">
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



            </tbody>
          </table>

### Add Custom Metadata to Test Score Records

With Custom Metadata Types, you can create your own setup objects whose records are metadata rather than data. You can add a definition of a test score that includes how the test is graded, the scoring range, and the passing value.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/setup.png), then click **Setup**.
2. In the Quick Find box, search for and select **Custom Metadata Types**.
3. Next to Test Score Definition, click **Manage Records**.
4. Enter the relevant information and click **Save**. Or click **Save & New** to create another Test Score Definition.

## Create a Test Score Record

Use these steps to create a test score record in Education Data Architecture.

1. From the Test record related to this score, click **New** on the Test Scores related list.
2. Enter relevant details about this Test Score.
3. Click **Save**. Or, if you're creating multiple Test Score records, click **Save & New**.